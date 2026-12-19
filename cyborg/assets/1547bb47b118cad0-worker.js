// One classic worker per model so the two video pipelines run concurrently.
// The embedded MediaPipe JS dynamically loads its classic WASM glue via importScripts.
let model, pose
// Keep raw confidence between pose frames. Averaging the final, clipped
// alpha would turn small errors along hair and sleeves into on/off flashes.
let matteHistory=null,guideContext,guideUnavailable=false
function guidePixels(frame,w,h){
  if(guideUnavailable||typeof OffscreenCanvas==='undefined')return null
  try{
    if(!guideContext||guideContext.canvas.width!==w||guideContext.canvas.height!==h){
      guideContext=new OffscreenCanvas(w,h).getContext('2d',{willReadFrequently:true})
    }
    if(!guideContext)return null
    guideContext.drawImage(frame,0,0,w,h)
    return guideContext.getImageData(0,0,w,h).data
  }catch{
    // A blocked canvas read should only disable the optional color guide.
    guideUnavailable=true
    return null
  }
}
function stabilizeMask(values,w,h,t,strength,rgb){
  const mask=new Uint8ClampedArray(values.length*4)
  if(!strength){
    matteHistory=null
    for(let i=0;i<values.length;i++)mask[4*i+3]=(values[i]-.26)*580
    return mask
  }
  const old=matteHistory
  const reuse=old&&old.w===w&&old.h===h&&t>old.t&&t-old.t<300
  const stable=reuse?old.stable:new Float32Array(values.length)
  const previous=reuse&&old.rgb
  const gain=reuse?1-Math.exp(-(t-old.t)/(230*strength)):1
  const radius=Math.max(1,Math.round(w/240)),stride=radius*w
  const ramp=.44+.12*strength
  // Use neighbors of similar color to refine the silhouette. In particular,
  // a bright background shouldn't pull the mask inward across dark hair.
  function similarity(a,b){
    if(!rgb)return 1
    const delta=Math.abs(rgb[a]-rgb[b])+Math.abs(rgb[a+1]-rgb[b+1])+Math.abs(rgb[a+2]-rgb[b+2])
    return 1/(1+delta*delta/2304)
  }
  for(let y=0,i=0;y<h;y++){
    for(let x=0;x<w;x++,i++){
      const k=i*4
      let p=values[i],flat=false
      if(x>=radius&&x<w-radius&&y>=radius&&y<h-radius){
        const a=values[i-radius],b=values[i+radius],c=values[i-stride],d=values[i+stride]
        flat=(p<.02&&a+b+c+d<.08)||(p>.98&&a+b+c+d>3.92)
        if(!flat){
          const l=similarity(k,k-4*radius),r=similarity(k,k+4*radius)
          const u=similarity(k,k-4*stride),v=similarity(k,k+4*stride)
          const refined=(p*1.5+a*l+b*r+c*u+d*v)/(1.5+l+r+u+v)
          p+=(refined-p)*strength
        }
      }
      if(reuse){
        const delta=p-stable[i],change=Math.abs(delta)
        // Fast color changes indicate a moving edge. A decisive change
        // across the neighborhood also releases history in low contrast.
        let motion=previous&&rgb?
          (Math.abs(rgb[k]-previous[k])+Math.abs(rgb[k+1]-previous[k+1])+Math.abs(rgb[k+2]-previous[k+2])-30)/84:
          (change-.18)*1.6
        motion=Math.min(1,Math.max(0,motion,flat?change*1.5:(change-.52)*1.45))
        const response=gain+(1-gain)*motion*motion*(3-2*motion)
        p=change<.022*strength&&motion<.1?stable[i]:stable[i]+delta*response
      }
      stable[i]=p
      mask[k+3]=255*(.5+(p-.48)/ramp)
    }
  }
  matteHistory={stable,rgb,w,h,t}
  return mask
}
self.onmessage=async({data:d})=>{
  try {
    if (d.files) {
      const blob=(b,type='text/javascript')=>URL.createObjectURL(new Blob([b],{type}))
      const {PoseLandmarker,HandLandmarker}=await import(blob(d.files.module))
      const files={wasmLoaderPath:blob(d.files.loader),wasmBinaryPath:blob(d.files.wasm,'application/wasm')}
      pose=d.kind==='pose'
      const options={baseOptions:{modelAssetBuffer:new Uint8Array(d.model)},runningMode:'VIDEO'}
      model=pose?await PoseLandmarker.createFromOptions(files,{
        ...options,outputSegmentationMasks:true,minPoseDetectionConfidence:.45,
        minPosePresenceConfidence:.45,minTrackingConfidence:.45
      }):await HandLandmarker.createFromOptions(files,{
        ...options,numHands:2,minHandDetectionConfidence:.38,minHandPresenceConfidence:.4,minTrackingConfidence:.42
      })
      postMessage({ready:true})
      return
    }
    if(!pose){
      const result=model.detectForVideo(d.frame,d.t)
      postMessage({points:result.landmarks,t:d.t})
      return
    }
    model.detectForVideo(d.frame,d.t,result=>{
      const points=result.landmarks
      const msg={points,t:d.t}
      let transfer=[]
      if(pose && result.segmentationMasks?.length){
        const m=result.segmentationMasks[0], values=m.getAsFloat32Array()
        const rgb=d.edgeStability?guidePixels(d.frame,m.width,m.height):null
        const mask=stabilizeMask(values,m.width,m.height,d.t,d.edgeStability,rgb)
        msg.mask=mask
        msg.w=m.width
        msg.h=m.height
        transfer.push(mask.buffer)
      }else matteHistory=null
      postMessage(msg,transfer)
    })
  }catch(e){postMessage({failure:String(e?.message||e)})}
  finally{d.frame?.close()}
}
