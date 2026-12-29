const W=413,H=734,TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a);
const c=document.getElementById('c'),v=c.getContext('2d');
c.width=W*2;c.height=H*2;v.scale(2,2);
const petals=Array.from({length:20},()=>({x:rnd(0,W),y:rnd(0,H),r:rnd(3,7),s:rnd(14,34),p:rnd(0,TAU)}));
const stars=Array.from({length:90},()=>({x:rnd(0,W),y:rnd(0,H),r:rnd(.4,1.3),p:rnd(0,TAU)}));
const sparks=Array.from({length:28},()=>({x:rnd(90,330),y:rnd(235,430),p:rnd(0,TAU),s:rnd(1,2.2)}));
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let last=0;
function frame(ms){
  const t=ms/1000,dt=Math.min(.05,t-last);last=t;
  v.clearRect(0,0,W,H);
  v.fillStyle='#fff0f5';
  for(const s of stars){v.globalAlpha=.8*Math.pow(Math.abs(Math.sin(t+s.p)),3);v.fillRect(s.x,s.y,s.r,s.r)}
  v.strokeStyle='#ffeeea';v.lineWidth=.8;
  for(const s of sparks){
    const a=Math.pow(Math.max(0,Math.sin(t*s.s+s.p)),8),n=7*a;
    v.globalAlpha=a;v.beginPath();v.moveTo(s.x-n,s.y);v.lineTo(s.x+n,s.y);v.moveTo(s.x,s.y-n);v.lineTo(s.x,s.y+n);v.stroke();
  }
  v.globalAlpha=.8;v.fillStyle='#e8aeb4';
  for(const p of petals){
    p.y+=p.s*dt;p.x+=Math.sin(t+p.p)*12*dt;
    if(p.y>H+10){p.y=-10;p.x=rnd(0,W)}
    v.beginPath();v.ellipse(p.x,p.y,p.r,p.r*(.25+.35*Math.abs(Math.sin(t*1.7+p.p))),t*.8+p.p,0,TAU);v.fill();
  }
  if(!calm)requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
const a=document.getElementById('a'),b=document.getElementById('b');
const play=()=>a.play().then(()=>b.textContent='❚❚').catch(()=>{});
b.onclick=e=>{e.stopPropagation();if(a.paused)play();else{a.pause();b.textContent='♪'}};
document.addEventListener('click',play,{once:true});
