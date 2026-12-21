import * as THREE from 'three'
import * as shader from './surface.js'
import { gallery } from './gallery.js'

const data = await fetch('./data/folds.json').then(r => r.json())
const percent = x => (100*x).toFixed(2)+'%'
let speed=40, road=0, pull=0, eye=-.22, turn=0, page=0
let from, to, folds, invited=false, drag=null, restored=false
const canvas = document.querySelector('canvas')
const byId = id => document.getElementById(id)
const renderer = new THREE.WebGLRenderer({canvas,antialias:true})
const camera = new THREE.PerspectiveCamera()
const stage = new THREE.Scene()
const hall = new THREE.Group(), coast = new THREE.Group()
stage.add(hall,coast)
const reflection = new THREE.WebGLRenderTarget(1,1)
const waterY = -1.60
const noise = new Uint8Array(512*512)
let seed=427
for (let i=0; i<noise.length; i++) {
  seed = (Math.imul(seed,1664525) + 1013904223) >>> 0
  noise[i] = seed >>> 24
}
const rand = new THREE.DataTexture(noise,512,512,THREE.RedFormat)
rand.magFilter = THREE.LinearFilter
rand.minFilter = THREE.LinearMipmapLinearFilter
rand.wrapS = rand.wrapT = THREE.RepeatWrapping
rand.generateMipmaps = rand.needsUpdate = true
const setWindows=gallery(hall,rand)
const values = options => Object.fromEntries(Object.entries(options).map(([k,value])=>[k,{value}]))
const uniforms = values({resolution:new THREE.Vector2(), focal:0, rand, opening:1, sill:0, mirror:0, waterY,
  eye:0, pull:0, reflection:reflection.texture, cut:-2, width:0,
  ray1:new THREE.Vector2(), ray18:new THREE.Vector2()})
function material(frag, extra={}) {
  return new THREE.ShaderMaterial({vertexShader:shader.vertex,fragmentShader:frag,
    uniforms:{...uniforms, ...values(extra)}, side:THREE.DoubleSide})
}

// A strip joins profiles in metres. Each vertex carries the rise from Miles to Hours.
function strip(mat, nx, ny, position, count=1) {
  const xyz=[], rise=[], uv=[], ids=[]
  for(let part=0;part<count;part++) {
    for(let j=0;j<=ny;j++) for(let i=0;i<=nx;i++) {
      const u=i/nx, v=j/ny
      const [x,y,z,dy=0]=position(u,v,part)
      const index=xyz.length/3
      xyz.push(x,y,-z)
      rise.push(dy)
      uv.push(u,v)
      if(i && j) ids.push(index-nx-2,index-1,index,index-nx-2,index,index-nx-1)
    }
  }
  const geo=new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3))
  geo.setAttribute('rise',new THREE.Float32BufferAttribute(rise,1))
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2))
  geo.setIndex(ids)
  const mesh=new THREE.Mesh(geo,mat)
  mesh.frustumCulled=false
  return mesh
}
function bank(...args){ coast.add(strip(...args)) }
const mix=THREE.MathUtils.lerp
const clamp=x=>Math.min(1,Math.max(0,x))
function between(keys,x) {
  const i=keys.findIndex(([s])=>s>=x)
  if(i===0) return keys[0][1]
  if(i<0) return keys.at(-1)[1]
  const [a,m]=keys[i-1], [b,n]=keys[i]
  return mix(m,n,(x-a)/(b-a))
}
bank(material(shader.sky),1,1,(u,v)=>[(u-.5)*2200,(v-.5)*1200,448])
const sun=new THREE.Mesh(new THREE.CircleGeometry(11.2,160),new THREE.MeshBasicMaterial({color:0xfff9df}))
sun.position.z=-320
const sill=strip(material(shader.horizon),1,1,(u,v)=>[(u-.5)*640,-(1-v)*230,319])
coast.add(sun,sill)

// The two arrises are at 2.6 and 12 metres. Only the camera moves between them.
function edge(x){
  const a=Math.max(0,.12-x), b=Math.max(0,x-.31)
  return .27-(x-.12)*7/19+15.68*a*a-2.06*b*b+3.75*b**3
}
function shellFront(u,t){
  const x=mix(-.2,.81,u)
  const d=1-t
  const z=2.6-1.15*Math.sin(1.45*d)
  return [(x-.5-.16*d)*1.6*z,(.4-edge(x)+.31*d+.54*d*d)*z,z]
}
bank(material(shader.vault,{section:0}),256,72,shellFront)
bank(material(shader.vault,{section:1}),160,22,(u,t)=>{
  const x=mix(-.2,.81,u)
  const z=2.6+9.4*t
  const y=.4-edge(x) + .05*Math.sin(3.1*t)+.027*t
  return [(x-.5)*1.6*z,y*z,z]
})
bank(material(shader.vault,{section:2}),192,20,(u,t)=>{
  const x=mix(-.22,.68,u)
  const z=12+2.4*t
  const lip=.245-(x-.21)*.37+5.1*Math.max(.18-x,0)**2-1.63*Math.max(0,x-.24)**2
  return [(x-.5)*1.6*z,(.4-lip+.22*t)*z,z]
})

const tips = [[1,.105],[2,.155],[3,.194],[12,.320],[13,.345],[14,.360],[19,.401],[26,.427],[120,.5-.065/1.6]]
function xAt(i,side) {
  return side<0 ? (between(tips,i+1)-.5)*1.6 : .065+.50*(119-i)/119
}
const stones=material(shader.years)
const years = new THREE.Group()
coast.add(years)
function group(){
  folds=data[speed][road]
  const [M,H,B,T]=folds.reduce((s,f)=>s.map((v,i)=>v+f[i]),[0,0,0,0])
  from=B/M
  to=T/H
  // The sill projects one viewport height per unit share, with half at 40vh.
  byId('mStop').style.top=(90-100*from)+'%'
  byId('hStop').style.top=(90-100*to)+'%'
  console.assert(folds.length===120 && percent(from)===(speed===40?'43.48%':'33.05%') &&
    percent(to)===(speed===40?'60.96%':'50.90%'))
  byId('years').textContent=Math.floor(H/8760)+' years and part of another'
  byId('total').textContent=Math.round(H).toLocaleString('en-US')+' vehicle-hours'
  setWindows(data[40][road])
  for(const stone of years.children) stone.geometry.dispose()
  years.clear()
  for(const side of [-1,1]) years.add(strip(stones,6,18,(u,v,i)=>{
    const [m,h,b,t]=folds[i]
    const z=12+2.4*(i+(1-u)*h/8760)
    const width=i ? Math.abs(xAt(i-1,side)-xAt(i,side)) : .47
    const [m0,h0,b0,t0] = folds[Math.max(0,i-1)]
    const x=xAt(i,side)+side*(width*(1-u)+(.58*v*v-.024*v)*(1+1.5/(i+1)))
    const turn=i===12 ? (1-u)**15 : (1-u)**2
    const base=mix(b/m,b0/m0,turn), end=mix(t/h,t0/h0,turn)
    const y=.36*(base-.5)-v*.55
    return [x*z,y*z,z,.36*(end-base)*z]
  },folds.length))
}

// The outer stone sweeps round the broken edge, leaving the inner tips exposed.
const lift={value:0}
const outer=material(shader.wing)
outer.uniforms.pull=lift
bank(outer,192,42,(u,v)=>{
  const z=3.35+18.5*u**3
  const x=.067+.583*(1-u) + .47*v*v-.11*v+1.05*(1-u)**16
  const y=-.074+.568*(1-u)**1.38+.61*(1-u)**5-1.56*v
  return [x*z,y*z,z,.36*z*(1-u**6)]
})
bank(outer,144,36,(u,v)=>{
  const z=3.45+13*u*u
  const x=-.459-.65*(1-u)**1.35-.42*v*v+.058*v
  const y=-.129+.984*(1-u)**2.4-1.08*v
  return [x*z,y*z,z,.36*z*(1-u**5)]
})

const pool=strip(material(shader.water),1,1,(u,v)=>[(u-.5)*60,waterY,22*v])
const ledge=strip(material(shader.ledge),96,120,(u,v)=>{
  const z=6.95-4.25*v*v
  const w=1.52*Math.sqrt(1-Math.max(0,(z-4.95)/2)**2)+.89*Math.max(0,4.57-z)**3
  return [(u-.5)*2*w,waterY+.044-(2*u-1)**72*.046,z]
})
const blade=strip(material(shader.metal),1,1,(u,v)=>[(u-.5)*.4,waterY+.044+.7*v,4.8])
stage.add(pool,ledge,blade)

function aperture(share,ray){
  const d=THREE.MathUtils.clamp((share-.5)/.035,-1,1)
  const area=(Math.acos(d)-d*Math.sqrt(1-d*d))/Math.PI
  if(ray) ray.set(area,2.28+1.08*(1+d)/2)
  return area
}
function draw(){
  const {x:w,y:h}=uniforms.resolution.value, f=uniforms.focal.value
  const share=mix(from,to,pull)
  uniforms.pull.value=pull
  lift.value=share-from
  uniforms.eye.value=eye
  uniforms.sill.value=share-.5
  sill.position.y=319*(share-.5)
  uniforms.opening.value=aperture(share)
  for(const i of [0,17]){
    const [m,h,b,t]=folds[i]
    aperture(mix(b/m,t/h,pull),i?uniforms.ray18.value:uniforms.ray1.value)
  }

  // Step under the lip, then cross over the blade and look back.
  const angle=Math.PI*THREE.MathUtils.smoothstep(turn,.18,.82)
  const bow=Math.sin(Math.PI*turn)
  const radius=mix(4.8,6.07,turn)
  const distance=mix(radius,.66,bow**2)
  const x=distance*Math.sin(angle)+eye, z=distance*Math.cos(angle)-4.8
  const pitch=Math.atan2(1.32,distance)-Math.atan2(1.32,radius)*(1-bow)
  const recenter=uniforms.ray1.value.x? -1:1
  const pan=.62+recenter*Math.max(0,.795*f/w-.38)
  hall.visible=turn>=.5
  coast.visible=!hall.visible
  for(const mirror of [1,0]){
    uniforms.mirror.value=mirror
    pool.visible=!mirror
    camera.position.set(x,mirror?2*waterY:0,z)
    camera.rotation.set(mirror?pitch:-pitch,angle,0,'YXZ')
    camera.projectionMatrix.makePerspective(-.025*w/f,.025*w/f,.025*h/f,-.025*h/f,.05,500)
    camera.projectionMatrix.elements[8]=-2*f*eye/(4.8*w)+pan*page
    camera.projectionMatrix.elements[9]=(mirror?1:-1)*.2*(1-bow)
    renderer.setRenderTarget(mirror?reflection:null)
    renderer.render(stage,camera)
  }
}
function resize(){
  const w=innerWidth,h=innerHeight
  renderer.setSize(w,h)
  reflection.setSize(w,h)
  uniforms.resolution.value.set(w,h)
  uniforms.focal.value=Math.min(h,1.12*w)
  draw()
}
addEventListener('resize',resize)

const ui=byId('instrument')
const miles=byId('miles'), hours=byId('hours')
const restore=byId('restore')
const roads=[...document.querySelectorAll('#roads button')]
const strips=[...document.querySelectorAll('.strip')]
const back=byId('back'), next=byId('next')
const cue=byId('cue')
function show(){
  draw()
  if(!invited) return
  const cut=uniforms.cut.value>=0
  const full=folds.filter(([,h,,t])=>t/h<=.465).length
  byId('water').hidden=!!turn
  byId('behind').hidden=!turn || !!page
  byId('record').hidden=!page
  byId('yearline').hidden=!cut
  byId('arrow').style.display=drag || pull===1?'none':''
  byId('mStop').textContent=pull===0?percent(from)+' of miles':'Miles'
  byId('hStop').textContent=pull===1?percent(to)+' of hours':'Hours'
  byId('speed').textContent='Below '+speed+' mph'
  restore.hidden=speed===40 && !restored
  restore.textContent=speed===36?'Restore 40 mph':'Try 36 mph'
  miles.setAttribute('aria-pressed',pull===0)
  hours.setAttribute('aria-pressed',pull===1)
  byId('mShare').textContent=cut?percent(from):''
  byId('hShare').textContent=cut?percent(to):''
  strips.forEach((strip,i)=>{
    const [m,h]=data.strips[i]
    const min=60*h/m
    strip.querySelector('b').style.width=(6.6*mix(1,min,pull))+'vh'
    strip.querySelector('em').textContent=Math.round(m/h)+' mph'
    const duration=Math.round(min)+(i?' minutes':' minute')
    strip.querySelector('span').textContent=pull===1?duration:pull===0?'1 mile':'1 mile → '+duration
  })
  canvas.style.cursor=turn?'default':'ns-resize'
  roads.forEach((b,i)=>b.setAttribute('aria-pressed',road===i))
  byId('count').textContent=full+' of '+folds.length+' windows full'
  byId('regional').textContent=percent(to)+' of hours below '+speed+' mph'
  byId('open').style.top=(40+100*(1.556-uniforms.cut.value)/6.07)+'%'
  cue.textContent=drag?'':page?'Here’s what I checked on Kennedy Boulevard.':
    turn?(!uniforms.ray1.value.x && !uniforms.ray18.value.x?'How many windows are still full?':'Can you put out both lights?'):
    pull===1?(speed===40?'Most miles are on the faster side. Most time is on the slower side.':'Which side still takes most of the time?'):
    pull===0 && speed===40?'Pull the light up to count hours.':
    uniforms.sill.value>=0?'Keep pulling up to reach Hours.':'Watch the halfway mark.'
  byId('action').textContent=page?'Water':turn?'':pull!==1?'Hours':restored?'Turn around':restore.textContent
}
let animation=0, wake
function invite(){
  clearTimeout(wake)
  cancelAnimationFrame(animation)
  eye=0
  invited=true
  ui.inert=false
  ui.classList.add('ready')
  show()
}
function animate(ms,frame,finish){
  cancelAnimationFrame(animation)
  const start=performance.now()
  function step(now){
    const t=clamp((now-start)/ms)
    frame(t*t*(3-2*t))
    if(t<1) animation=requestAnimationFrame(step)
    else {
      animation=0
      finish?.()
    }
  }
  animation=requestAnimationFrame(step)
}
function approach(delay=5000){
  invited=false
  ui.inert=true
  ui.classList.remove('ready')
  eye=-.22
  draw()
  animate(2400,t=>{eye=-.22*(1-t);draw()},()=>{
    // The mirror and the screen need different shaders on the first turn.
    renderer.compile(hall,camera,stage)
    renderer.setRenderTarget(reflection)
    renderer.compile(hall,camera,stage)
    renderer.setRenderTarget(null)
  })
  wake=setTimeout(invite,delay)
}
function commit(start,duration){
  if(!pull) restored=false
  if(pull!==start && uniforms.cut.value<0){
    uniforms.cut.value=.205+.305*pull
    uniforms.width.value=.052+.046*clamp(duration/3000)
  }
  show()
}
function measure(value,duration=0){
  if(drag || turn) return
  const start=pull
  pull=value
  commit(start,duration)
}
function threshold(value,afterTrial=false){
  restored=afterTrial
  speed=value
  group()
  show()
}
function changeSpeed(){
  threshold(speed===36?40:36,speed===36)
}
function travel(toTurn,toPage){
  const oldTurn=turn,oldPage=page
  eye=0
  ui.inert=true
  ui.classList.remove('ready')
  animate(toTurn===turn?540:2350,t=>{
    turn=mix(oldTurn,toTurn,t)
    page=mix(oldPage,toPage,t)
    draw()
  },invite)
}
function advance(){
  if(drag || ui.inert) return
  if(page) travel(0,0)
  else if(turn) travel(1,1)
  else if(pull!==1) measure(1)
  else if(!restored) changeSpeed()
  else travel(1,0)
}
function retreat(){
  if(drag || ui.inert) return
  if(page) travel(1,0)
  else if(turn) travel(0,0)
  else if(restored) threshold(36)
  else if(speed===36) threshold(40)
  else if(pull) measure(0)
  else approach()
}
back.onclick=retreat
next.onclick=advance
restore.onclick=changeSpeed
roads.forEach((b,i)=>b.onclick=()=>{
  road=i
  group()
  show()
})
byId('open').onclick=advance
canvas.onpointerdown=e=>{
  if(drag || e.button!==0 || turn || (ui.inert && invited)) return
  canvas.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,start:pull,y:e.clientY,time:e.timeStamp}
  invite()
}
canvas.onpointermove=e=>{
  if(drag?.id!==e.pointerId) return
  pull=clamp(drag.start+(drag.y-e.clientY)/(.30*innerHeight))
  show()
}
canvas.onpointerup=e=>{
  if(drag?.id!==e.pointerId) return
  const {start,time}=drag
  drag=null
  commit(start,e.timeStamp-time)
}
canvas.onpointercancel=e=>{
  if(drag?.id!==e.pointerId) return
  pull=drag.start
  drag=null
  show()
}
for(const [value,button] of [miles,hours].entries()){
  let began
  button.onpointerdown=e=>{began=e.timeStamp}
  button.onclick=e=>measure(value,e.detail && began?e.timeStamp-began:0)
}
addEventListener('keydown',e=>{
  if(!invited) invite()
  if(ui.inert || drag) return
  if(e.key==='ArrowUp'||e.key==='ArrowDown') measure(e.key==='ArrowUp'?1:0)
  if(e.key==='ArrowRight') advance()
  if(e.key==='ArrowLeft'||e.key==='Escape') retreat()
})
group()
resize()
approach(Math.max(0,5000-performance.now()))

