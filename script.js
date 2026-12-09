const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const chapters=[
["سکانس ۱","آغاز در لندن، ۱۷۵۴","دیزموند مایلز در دنیای امروز در حال زندگی در سایه‌هاست. او پس از فرار از شرکت آبسترگو، دوباره به انیمَس وصل می‌شود تا خاطرات یکی از اجدادش را زنده کند؛ خاطراتی که کلید یک معبد باستانی هستند."],
["سکانس ۲","هیثم کنوی و اپرای لندن","هیثم، تمپلاری کارکشته، در لندن در اپرا حضور می‌یابد. او مأموریتی مرموز دارد و ماجرای پدر کانر از همین‌جا ریشه می‌گیرد."],
["سکانس ۳","سفر به مرز آمریکا","هیثم راهی مستعمرات می‌شود. آشنایی او با زنی از قبیله موهاک، به تولد پسری به نام راتونهاکتون می‌انجامد؛ کسی که بعدها کانر نام می‌گیرد."],
["سکانس ۴","کودکی در دهکده کاهنواکه","کانر در میان قبیله‌اش بزرگ می‌شود. او شکار، مبارزه و احترام به طبیعت را می‌آموزد، اما آرامش دهکده به‌زودی از بین می‌رود."],
["سکانس ۵","آتش و فقدان","دهکده در آتش می‌سوزد و مادر کانر جان خود را از دست می‌دهد. این زخم عمیق، او را به مردی سرد و مصمم تبدیل می‌کند."],
["سکانس ۶","دیدار با آکیلس","کانر در بوستون با اساسین پیر، آکیلس دیویس، آشنا می‌شود و آیین، تیغ پنهان و پنهان‌کاری را می‌آموزد."],
["سکانس ۷","بوستون و آغاز آتش جنگ","با اوج‌گرفتن تنش میان مستعمره‌نشینان و بریتانیا، کانر در رویدادهایی مثل مهمانی چای بوستون حاضر می‌شود."],
["سکانس ۸","نبردهای بزرگ","کانر در لکسینگتون، کنکورد و بانکر هیل می‌جنگد و درمی‌یابد که تمپلارها در هر دو طرف جنگ نفوذ دارند."],
["سکانس ۹","دریاها و کشتی آکیلاس","کانر فرماندهی کشتی خود را به‌دست می‌گیرد و در طوفان‌ها با ناوهای دشمن روبه‌رو می‌شود."],
["سکانس ۱۰","شکست و خیانت","فریب‌ها و بازی‌های سیاسی کانر را به دردسر می‌اندازند و او باید با حقیقتی تلخ روبه‌رو شود."],
["سکانس ۱۱","رویارویی با هیثم","کانر سرانجام به حقیقت خانواده‌اش می‌رسد: دشمن او هم‌خون اوست. این تقابل، برخورد دو باور درباره‌ی آزادی و نظم است."],
["سکانس ۱۲","معبد و فداکاری دیزموند","در دنیای امروز، دیزموند به معبد می‌رسد و با انتخابی بزرگ جان خود را فدا می‌کند؛ پایانی که مسیر سری بعدی را باز می‌گذارد."]
];
const N=chapters.length,cyl=$('#cyl'),dots=$('#dots');
function radius(){return Math.round(cyl.offsetWidth/2/Math.tan(Math.PI/N))+30}
function build(){cyl.innerHTML='';const R=radius();
 chapters.forEach((c,i)=>{const p=document.createElement('div');p.className='panel';
  p.style.transform=`rotateY(${i*360/N}deg) translateZ(${R}px)`;
  p.innerHTML=`<small>${c[0]}</small><h4>${c[1]}</h4><p>${c[2]}</p>`;cyl.appendChild(p)})}
build();
chapters.forEach(()=>dots.appendChild(document.createElement('i')));
const ring=$('#ring');for(let i=0;i<8;i++){const e=document.createElement('i');e.style.transform=`rotateY(${i*45}deg) translateZ(${innerWidth<700?110:170}px)`;ring.appendChild(e)}

/* ===== EPIC MUSIC (Web Audio, no files needed) ===== */
const Music=(()=>{
 let ctx,master,verb,on=false,timer,nextT=0,step=0;
 const BPM=84,beat=60/BPM;
 const prog=[[38,50,53,57],[34,46,50,53],[41,53,57,60],[36,48,52,55]]; // Dm Bb F C
 const mf=m=>440*Math.pow(2,(m-69)/12);
 function impulse(sec=4){const r=ctx.sampleRate,l=r*sec,b=ctx.createBuffer(2,l,r);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<l;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/l,2.6)}return b}
 function init(){ctx=new (window.AudioContext||window.webkitAudioContext)();
  master=ctx.createGain();master.gain.value=0;
  const comp=ctx.createDynamicsCompressor();master.connect(comp);comp.connect(ctx.destination);
  verb=ctx.createConvolver();verb.buffer=impulse();const vg=ctx.createGain();vg.gain.value=.55;verb.connect(vg);vg.connect(master)}
 function out(node,wet=.5){const g=ctx.createGain();g.gain.value=1;node.connect(g);g.connect(master);
  const w=ctx.createGain();w.gain.value=wet;node.connect(w);w.connect(verb)}
 function pad(notes,t,dur){notes.forEach((m,i)=>{
  [-9,0,9].forEach(det=>{const o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();
   o.type='sawtooth';o.frequency.value=mf(m+(i>1?12:0));o.detune.value=det;
   f.type='lowpass';f.frequency.setValueAtTime(300,t);f.frequency.linearRampToValueAtTime(1400,t+dur*.6);f.frequency.linearRampToValueAtTime(400,t+dur);
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+dur*.4);g.gain.linearRampToValueAtTime(0,t+dur);
   o.connect(f);f.connect(g);out(g,.6);o.start(t);o.stop(t+dur+.1)})})}
 function brass(m,t,dur){const o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();
  o.type='sawtooth';o.frequency.value=mf(m);f.type='lowpass';f.Q.value=2;
  f.frequency.setValueAtTime(250,t);f.frequency.exponentialRampToValueAtTime(1800,t+.35);f.frequency.exponentialRampToValueAtTime(500,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.2);g.gain.linearRampToValueAtTime(0,t+dur);
  o.connect(f);f.connect(g);out(g,.35);o.start(t);o.stop(t+dur+.1)}
 function choir(m,t,dur){const o=ctx.createOscillator(),v=ctx.createOscillator(),vg=ctx.createGain(),g=ctx.createGain(),f=ctx.createBiquadFilter();
  o.type='triangle';o.frequency.value=mf(m);v.frequency.value=5.2;vg.gain.value=7;v.connect(vg);vg.connect(o.detune);
  f.type='bandpass';f.frequency.value=900;f.Q.value=1.2;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+dur*.3);g.gain.linearRampToValueAtTime(0,t+dur);
  o.connect(f);f.connect(g);out(g,.9);o.start(t);v.start(t);o.stop(t+dur+.1);v.stop(t+dur+.1)}
 function taiko(t,vel=1){const o=ctx.createOscillator(),g=ctx.createGain();
  o.type='sine';o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(38,t+.35);
  g.gain.setValueAtTime(.9*vel,t);g.gain.exponentialRampToValueAtTime(.001,t+.9);o.connect(g);out(g,.4);o.start(t);o.stop(t+1);
  const n=ctx.createBufferSource(),b=ctx.createBuffer(1,ctx.sampleRate*.2,ctx.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);n.buffer=b;
  const nf=ctx.createBiquadFilter();nf.type='lowpass';nf.frequency.value=900;const ng=ctx.createGain();ng.gain.value=.25*vel;
  n.connect(nf);nf.connect(ng);out(ng,.5);n.start(t)}
 function hit(t){const n=ctx.createBufferSource(),b=ctx.createBuffer(1,ctx.sampleRate*.12,ctx.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);n.buffer=b;
  const f=ctx.createBiquadFilter();f.type='highpass';f.frequency.value=5000;const g=ctx.createGain();g.gain.value=.05;n.connect(f);f.connect(g);out(g,.2);n.start(t)}
 function bar(t,b){const ch=prog[b%4],len=beat*4;
  pad(ch,t,len);brass(ch[0],t,len*.95);
  if(b%4>=0)choir(ch[3]+12,t+beat*.5,len*.9);
  if(b>=1){choir(ch[2]+24,t+beat*2,len*.5)}
  taiko(t,1.1);taiko(t+beat*1.5,.6);taiko(t+beat*2,.9);taiko(t+beat*3,.7);taiko(t+beat*3.5,.9);
  for(let i=0;i<8;i++)hit(t+i*beat/2);
  if(b%4===3){for(let i=0;i<4;i++)taiko(t+beat*3+i*beat/4,.45+i*.15)}}
 function sched(){while(nextT<ctx.currentTime+1.5){bar(nextT,step++);nextT+=beat*4}}
 return{get on(){return on},
  start(){if(!ctx)init();ctx.resume();if(on)return;on=true;nextT=ctx.currentTime+.1;step=0;
   master.gain.cancelScheduledValues(ctx.currentTime);master.gain.linearRampToValueAtTime(.8,ctx.currentTime+3);
   sched();timer=setInterval(sched,400)},
  stop(){if(!on)return;on=false;clearInterval(timer);master.gain.cancelScheduledValues(ctx.currentTime);master.gain.linearRampToValueAtTime(0,ctx.currentTime+.8);
   setTimeout(()=>{if(!on&&ctx)ctx.suspend()},900)},
  hit(){if(on)taiko(ctx.currentTime,1.3)}}})();
const mb=$('#music');
function setBtn(){mb.textContent=Music.on?'🔊':'🔇';mb.classList.toggle('on',Music.on)}
mb.onclick=()=>{Music.on?Music.stop():Music.start();setBtn()};

/* ===== Loader ===== */
let p=0;const pct=$('#pct'),bar=$('.bar u'),enter=$('#enter');
const iv=setInterval(()=>{p=Math.min(100,p+Math.random()*9);pct.textContent=Math.floor(p);bar.style.width=p+'%';
 if(p>=100){clearInterval(iv);enter.classList.add('show')}},90);
enter.onclick=()=>{Music.start();setBtn();$('#loader').classList.add('done');intro()};

const fly=$('#flylogo');
function intro(){fly.dataset.intro=1;const t0=performance.now();
 (function f(t){const k=Math.min(1,(t-t0)/2400);
  if(k<1){const s=Math.min(innerWidth,innerHeight)*(1.2-k*.9);fly.style.width=s+'px';fly.style.opacity=Math.sin(k*Math.PI)*.85;
   fly.style.transform=`translate(${(innerWidth-s)/2}px,${(innerHeight-s)/2}px) perspective(900px) rotateY(${k*720}deg) rotateX(${Math.sin(k*6)*30}deg)`;requestAnimationFrame(f)}
  else{fly.dataset.intro=0;fly.style.opacity=0;onScroll()}})(t0)}

const cur=$('#cursor');
addEventListener('mousemove',e=>{cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px'});
$$('a,button,.flip,.stat').forEach(el=>{el.addEventListener('mouseenter',()=>cur.classList.add('big'));el.addEventListener('mouseleave',()=>cur.classList.remove('big'))});

const cv=$('#fx'),cx=cv.getContext('2d');let W,H,fl=[],emb=[];
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;const n=innerWidth<700?90:200;
 fl=Array.from({length:n},()=>({x:(Math.random()-.5)*W*2,y:Math.random()*H,z:Math.random()*900+100,v:Math.random()*2+1}))}
rs();addEventListener('resize',()=>{build();rs()});
let mx=0,my=0;
addEventListener('mousemove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5;
 $$('.layer').forEach(l=>{const d=+l.dataset.depth;l.style.transform=`translate3d(${-mx*d*.5}px,${-my*d*.4}px,${d}px) rotateY(${mx*4}deg) rotateX(${-my*4}deg)`});
 $('#plane').style.transform=`rotateY(${mx*10}deg) rotateX(${-my*8}deg)`});
(function draw(){cx.clearRect(0,0,W,H);const vis=document.body.classList.contains('vision');
 fl.forEach(f=>{f.y+=f.v*(1000/f.z)*1.3;if(f.y>H+10){f.y=-10;f.x=(Math.random()-.5)*W*2}
  const sc=500/f.z,sx=W/2+(f.x-mx*200)*sc,r=Math.max(.5,5*sc);
  cx.fillStyle=vis?`rgba(255,213,74,${Math.min(1,sc)})`:`rgba(255,255,255,${Math.min(.9,sc)})`;
  cx.beginPath();cx.arc(sx,f.y,r,0,7);cx.fill()});
 emb=emb.filter(e=>e.l>0);emb.forEach(e=>{e.x+=e.vx;e.y+=e.vy;e.vy+=.12;e.l--;cx.fillStyle=`rgba(190,20,30,${e.l/60})`;cx.fillRect(e.x,e.y,e.s,e.s)});
 requestAnimationFrame(draw)})();
function burst(x,y,n=50){for(let i=0;i<n;i++)emb.push({x,y,vx:(Math.random()-.5)*14,vy:-Math.random()*10,s:Math.random()*4+1,l:60})}
addEventListener('click',e=>burst(e.clientX,e.clientY,26));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);
 const n=e.target.querySelector('[data-n]');if(n)count(n)}}),{threshold:.15});
$$('.r3d').forEach((el,i)=>{el.style.transitionDelay=(i%4)*.1+'s';io.observe(el)});
function count(el){const t=+el.dataset.n;let c=0;const st=Math.max(1,Math.ceil(t/60));
 const i=setInterval(()=>{c=Math.min(t,c+st);el.textContent=c;if(c>=t)clearInterval(i)},25)}

const story=$('#story');
function onScroll(){
 const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 $('#progress').style.width=(y/h*100)+'%';
 $('#nav').classList.toggle('solid',y>60);
 const r=story.getBoundingClientRect(),tot=story.offsetHeight-innerHeight;
 const k=Math.min(1,Math.max(0,-r.top/tot));
 cyl.style.transform=`translateZ(${-radius()}px) rotateY(${-k*(N-1)*360/N}deg) rotateX(${(.5-k)*-10}deg)`;
 const idx=Math.round(k*(N-1));$$('.dots i').forEach((d,i)=>d.classList.toggle('on',i===idx));
 if(fly.dataset.intro==1)return;
 const hero=$('#hero').offsetHeight,start=hero*.3,end=$('#battle').offsetTop-innerHeight*.2;
 let q=(y-start)/(end-start);
 if(q<=0||q>=1.15){fly.style.opacity=0;return}
 const kk=Math.min(1,q),s0=Math.min(innerWidth,innerHeight)*.9,s1=Math.min(innerWidth*.45,260),s=s0+(s1-s0)*kk;
 const x=(innerWidth-s)/2+Math.sin(kk*Math.PI*3)*innerWidth*.22*(1-kk);
 fly.style.width=s+'px';fly.style.opacity=Math.min(.7,kk*3)*(q>1?1-(q-1)/.15:1);
 fly.style.transform=`translate(${x}px,${(innerHeight-s)/2}px) perspective(900px) rotateY(${kk*1080}deg) rotateX(${Math.sin(kk*9)*25}deg)`}
addEventListener('scroll',onScroll,{passive:true});onScroll();

$$('.stat').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();
 const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 c.style.transition='transform .1s';c.style.transform=`perspective(700px) rotateY(${x*22}deg) rotateX(${-y*22}deg) scale(1.05)`});
 c.addEventListener('mouseleave',()=>{c.style.transition='1s';c.style.transform=''})});
$$('.flip').forEach(f=>f.addEventListener('click',()=>f.classList.toggle('on')));

const eagle=()=>document.body.classList.toggle('vision');
$('#eagle').onclick=eagle;
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(k==='e')eagle();if(k==='m')mb.click()});
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
$('#shake').onclick=e=>{const s=$('#slash');s.classList.remove('go');void s.offsetWidth;s.classList.add('go');
 document.body.classList.add('shake');setTimeout(()=>document.body.classList.remove('shake'),650);Music.hit();
 const r=e.target.getBoundingClientRect();burst(r.left+r.width/2,r.top,120)};
$('#leap').onclick=()=>{scrollTo({top:$('#battle').offsetTop,behavior:'smooth'});Music.hit();burst(innerWidth/2,innerHeight/2,100)};
