// Reviewed canvas motion from the revised Stitch export, with lifecycle cleanup.
// Only the visible breakpoint runs; hidden tabs and reduced-motion settings pause it.
export function startStitchAmbient(root: HTMLElement, mobile: boolean) {
 const canvas=root.querySelector<HTMLCanvasElement>("canvas[data-telemetry-background]")
 const spotlight=root.querySelector<HTMLElement>('[id$="bg-cursor-spotlight"]')
 const dots=root.querySelector<HTMLElement>('[id$="bg-parallax-dots"]')
 const ctx=canvas?.getContext("2d")
 if(!canvas || !ctx) return () => {}
 const motion=matchMedia("(prefers-reduced-motion: reduce)")
 const pointer={x:-9999,y:-9999,smoothX:-9999,smoothY:-9999,active:false,lastRipple:0}
 type Node={x:number;y:number;vx:number;vy:number;baseVx:number;baseVy:number;phase:number;r:number;emerald:boolean}
 type Ripple={x:number;y:number;r:number;maxR:number;alpha:number}
 type Packet={ax:number;ay:number;bx:number;by:number;t:number;speed:number}
 let nodes:Node[]=[],ripples:Ripple[]=[],packets:Packet[]=[]
 let width=0,height=0,tick=0,frame=0,lastFrame=0,touchTimer:ReturnType<typeof setTimeout>|undefined
 const maxDist=mobile?140:195
 const nodeCount=mobile?44:74
 function resize() {
  if(!canvas || !ctx)return
  width=innerWidth;height=innerHeight
  const dpr=Math.min(devicePixelRatio||1,2)
  canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr)
  canvas.style.width=width+"px";canvas.style.height=height+"px"
  ctx.setTransform(dpr,0,0,dpr,0,0)
  nodes=Array.from({length:nodeCount},(_,i)=>{
   const vx=(Math.random()-.5)*.95,vy=(Math.random()-.5)*.95
   return {x:Math.random()*width,y:Math.random()*height,vx,vy,baseVx:vx,baseVy:vy,phase:Math.random()*Math.PI*2,r:Math.random()*1.8+1.3,emerald:i%3===0}
  })
  packets=[];ripples=[]
 }
 function ripple(x:number,y:number,maxR:number) {
  if(motion.matches)return
  ripples.push({x,y,r:8,maxR,alpha:.48})
  if(ripples.length>12)ripples.shift()
 }
 function move(x:number,y:number) {
  if(motion.matches)return
  pointer.x=x;pointer.y=y;pointer.active=true
  if(Date.now()-pointer.lastRipple>200){pointer.lastRipple=Date.now();ripple(x,y,mobile?120:125)}
 }
 function leave() {pointer.active=false;if(spotlight)spotlight.style.opacity="0"}
 function line(x1:number,y1:number,x2:number,y2:number,color:string,lineWidth=1) {
  if(!ctx)return
  ctx.strokeStyle=color;ctx.lineWidth=lineWidth;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()
 }
 function draw(time:number) {
  if(!ctx)return
  if(document.hidden)return
  // Keep the export's 60Hz pacing consistent on faster displays.
  if(!motion.matches && time-lastFrame<1000/60-1){frame=requestAnimationFrame(draw);return}
  lastFrame=time
  ctx.clearRect(0,0,width,height)
  if(!motion.matches)tick++
  if(pointer.active && !motion.matches) {
   if(pointer.smoothX< -1000){pointer.smoothX=pointer.x;pointer.smoothY=pointer.y}
   else{pointer.smoothX+=(pointer.x-pointer.smoothX)*.18;pointer.smoothY+=(pointer.y-pointer.smoothY)*.18}
   if(spotlight){spotlight.style.opacity="1";spotlight.style.background="radial-gradient("+(mobile?360:520)+"px circle at "+pointer.smoothX.toFixed(1)+"px "+pointer.smoothY.toFixed(1)+"px, rgba(16,185,129,.15), rgba(24,24,27,.055) 45%, transparent 76%)"}
   if(dots)dots.style.transform="translate3d("+((pointer.smoothX/width-.5)*(mobile?24:32)).toFixed(1)+"px,"+((pointer.smoothY/height-.5)*(mobile?24:32)).toFixed(1)+"px,0)"
  }
  for(let w=0;w<3;w++){
   const baseY=height*(.24+w*.27),amp=(mobile?22:26)+w*(mobile?8:10),freq=(mobile?.0042:.0032)+w*(mobile?.001:.0008),speed=tick*(.018+w*.006)
   ctx.beginPath()
   for(let x=0;x<=width;x+=mobile?16:24){
    const distance=Math.hypot(x-pointer.smoothX,baseY-pointer.smoothY),range=mobile?220:260
    const pull=pointer.active&&distance<range?(1-distance/range)*(pointer.smoothY<baseY?(mobile?24:28):-(mobile?24:28)):0
    const y=baseY+Math.sin(x*freq+speed)*amp+Math.cos(x*freq*.5-speed*.7)*amp*.45+pull
    if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)
   }
   ctx.strokeStyle=w===1?"rgba(16,185,129,"+(mobile?.14:.13)+")":"rgba(24,24,27,"+(mobile?.07:.065)+")"
   ctx.lineWidth=1.25;ctx.stroke()
  }
  for(let i=0;i<nodes.length;i++){
   const a=nodes[i]
   if(!motion.matches){
    const dx=a.x-pointer.smoothX,dy=a.y-pointer.smoothY,distance=Math.hypot(dx,dy),range=mobile?180:200
    if(pointer.active&&distance<range&&distance>1){const f=(1-distance/range)*.65;a.vx+=dx/distance*f-dy/distance*f*.35;a.vy+=dy/distance*f+dx/distance*f*.35}
    a.vx+=(a.baseVx-a.vx)*.03;a.vy+=(a.baseVy-a.vy)*.03
    a.x+=a.vx+Math.sin(tick*.015+a.phase)*.22;a.y+=a.vy+Math.cos(tick*.015+a.phase)*.22
    if(a.x< -20)a.x=width+20;if(a.x>width+20)a.x=-20;if(a.y< -20)a.y=height+20;if(a.y>height+20)a.y=-20
   }
   for(let j=i+1;j<nodes.length;j++){
    const b=nodes[j],distance=Math.hypot(a.x-b.x,a.y-b.y)
    if(distance<maxDist){
     const alpha=(1-distance/maxDist)*.18
     line(a.x,a.y,b.x,b.y,(a.emerald||b.emerald)?"rgba(16,185,129,"+(alpha*1.5)+")":"rgba(24,24,27,"+alpha+")")
     if(!motion.matches&&(a.emerald||b.emerald)&&packets.length<(mobile?20:24)&&Math.random()<.0035)packets.push({ax:a.x,ay:a.y,bx:b.x,by:b.y,t:0,speed:.024+Math.random()*.028})
    }
   }
   const distance=Math.hypot(a.x-pointer.smoothX,a.y-pointer.smoothY),range=mobile?200:240
   if(pointer.active&&distance<range)line(a.x,a.y,pointer.smoothX,pointer.smoothY,"rgba(16,185,129,"+((1-distance/range)*.4)+")",1.25)
   ctx.fillStyle=a.emerald?"rgba(16,185,129,.6)":"rgba(24,24,27,.34)";ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.fill()
  }
  packets=packets.filter(p=>{p.t+=p.speed;if(p.t>=1)return false;ctx.fillStyle="rgba(16,185,129,.9)";ctx.beginPath();ctx.arc(p.ax+(p.bx-p.ax)*p.t,p.ay+(p.by-p.ay)*p.t,2.4,0,Math.PI*2);ctx.fill();return true})
  ripples=ripples.filter(r=>{r.r+=3.2;r.alpha*=.945;if(r.r>=r.maxR||r.alpha<=.01)return false;ctx.strokeStyle="rgba(16,185,129,"+r.alpha+")";ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(r.x,r.y,r.r,0,Math.PI*2);ctx.stroke();return true})
  if(!motion.matches)frame=requestAnimationFrame(draw)
 }
 function restart(){cancelAnimationFrame(frame);lastFrame=0;leave();resize();if(!document.hidden)draw(performance.now())}
 function mouseMove(e:MouseEvent){move(e.clientX,e.clientY)}
 function mouseDown(e:MouseEvent){ripple(e.clientX,e.clientY,mobile?190:210)}
 function touchMove(e:TouchEvent){if(e.touches[0])move(e.touches[0].clientX,e.touches[0].clientY)}
 function touchStart(e:TouchEvent){clearTimeout(touchTimer);touchMove(e);if(e.touches[0])ripple(e.touches[0].clientX,e.touches[0].clientY,180)}
 function touchEnd(){touchTimer=setTimeout(leave,600)}
 window.addEventListener("resize",restart)
 document.addEventListener("visibilitychange",restart)
 motion.addEventListener("change",restart)
 document.addEventListener("mousemove",mouseMove,{passive:true})
 document.addEventListener("mousedown",mouseDown,{passive:true})
 document.addEventListener("mouseleave",leave)
 if(mobile){document.addEventListener("touchstart",touchStart,{passive:true});document.addEventListener("touchmove",touchMove,{passive:true});document.addEventListener("touchend",touchEnd,{passive:true})}
 restart()
 return ()=>{
  cancelAnimationFrame(frame);clearTimeout(touchTimer)
  window.removeEventListener("resize",restart);document.removeEventListener("visibilitychange",restart);motion.removeEventListener("change",restart)
  document.removeEventListener("mousemove",mouseMove);document.removeEventListener("mousedown",mouseDown);document.removeEventListener("mouseleave",leave)
  document.removeEventListener("touchstart",touchStart);document.removeEventListener("touchmove",touchMove);document.removeEventListener("touchend",touchEnd)
  leave()
 }
}
