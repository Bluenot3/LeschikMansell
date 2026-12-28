(()=>{
  const canvas=$('#motes'),ctx=canvas.getContext('2d'),switcher=$('#motion');
  let w=0,h=0,points=[],frame=0,previous=0;
  const beam=document.createElement('canvas');
  beam.width=beam.height=48;
  const light=beam.getContext('2d');
  const glow=light.createRadialGradient(24,24,0,24,24,24);
  for(const [d,c] of [[0,'#fff3bb'],[.12,'#ffd180d9'],[.32,'#ffae594d'],[1,'#ffb76200']])glow.addColorStop(d,c);
  light.fillStyle=glow;light.fillRect(0,0,48,48);
  function resize(){
    const scale=Math.min(1.5,window.devicePixelRatio||1);
    w=canvas.clientWidth;h=canvas.clientHeight;
    canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);ctx.setTransform(scale,0,0,scale,0,0);
    points=Array.from({length:Math.min(56,Math.round(w*.041))},()=>({
      x:Math.random()*w,y:Math.random()*h,z:Math.random()**2,t:Math.random()*7
    }));
  }
  function drift(t){
    frame=requestAnimationFrame(drift);
    if(t-previous<40)return;
    const dt=Math.min(70,t-previous)*.001;
    previous=t;
    ctx.clearRect(0,0,w,h);
    for(const m of points){
      const phase=t*.00057+m.t;
      m.x=(m.x+(3+6*m.z+4*Math.cos(phase))*dt+w)%w;
      m.y=(m.y-(6+8*m.z)*dt+h)%h;
      const radius=2.8+4.9*m.z;
      const fade=Math.max(0,Math.min(1,(.875-m.y/h)*9,(m.y/h-.09)*7));
      ctx.globalAlpha=fade*(.34+.58*m.z)*(.58+.4*Math.sin(phase*2));
      ctx.drawImage(beam,m.x-radius,m.y-radius,radius*2,radius*2);
    }
  }
  function sync(){
    if(frame)cancelAnimationFrame(frame);frame=0;
    const active=motionOn();
    document.documentElement.classList.toggle('still',!active);
    switcher.hidden=reduce.matches;
    switcher.setAttribute('aria-pressed',String(!active));
    switcher.innerHTML=ico(active?'pause':'play')+(active?'Pause motion':'Resume motion');
    ctx.clearRect(0,0,w,h);
    if(active&&!document.hidden&&!dlg.open&&page==='stories'){
      resize();frame=requestAnimationFrame(drift);
    }
  }
  switcher.onclick=()=>{quiet=!quiet;try{localStorage.setItem('leschik:still',quiet?'1':'0')}catch{}if(quiet)stop();sync()};
  reduce.addEventListener('change',sync);
  window.addEventListener('resize',resize,{passive:true});
  window.addEventListener('hashchange',sync);
  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe(dlg,{attributes:true,attributeFilter:['open']});
  // Map light to the untransformed hit target. A moving child would feed its own tilt back into this calculation.
  const clamp=x=>Math.max(0,Math.min(1,x));
  let surface=null,queued=0,pointer=null;
  function clear(){
    if(queued)cancelAnimationFrame(queued);queued=0;
    if(surface)for(const key of ['sx','sy','band','rx','ry','lx','ly','ax','ay'])surface.style.removeProperty('--'+key);
    surface=null;
  }
  function reflect(){
    queued=0;
    if(!surface)return;
    const b=surface.getBoundingClientRect(),x=clamp((pointer.clientX-b.x)/b.width),y=clamp((pointer.clientY-b.y)/b.height);
    const set=(k,v)=>surface.style.setProperty('--'+k,v);
    if(surface.classList.contains('zen')){
      set('sx',x*100+'%');set('sy',y*100+'%');set('band',12+x*58+y*20+'%');
      set('rx',(0.5-y)*30+'deg');set('ry',(x-0.5)*32+'deg');
    }else{
      set('lx',(x*86+7)+'%');set('ly',(y*90+5)+'%');
      set('ax',(0.5-y)*6+'deg');set('ay',(x-0.5)*7+'deg');
    }
  }
  function track(e){
    if(!motionOn())return;
    const el=e.target.closest('.zen,.desk');
    if(surface!==el){clear();surface=el}
    if(!surface||e.pointerType==='touch'&&surface.classList.contains('desk'))return;
    pointer=e;
    if(!queued)queued=requestAnimationFrame(reflect);
  }
  document.addEventListener('pointermove',track,{passive:true});
  document.addEventListener('pointerdown',track,{passive:true});
  document.addEventListener('pointerout',e=>{if(surface&&!surface.contains(e.relatedTarget))clear()},{passive:true});
  document.addEventListener('pointercancel',clear,{passive:true});
  window.addEventListener('blur',clear);
  sync();
})();
