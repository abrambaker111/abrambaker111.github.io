const el=id=>document.getElementById(id);
const positions=[
['Miami Dolphins & Hard Rock Stadium','2026 – Present','Information Technology Specialist','I support parking operations at Dolphins games, the Formula 1 Miami Grand Prix and the 2026 FIFA World Cup. I troubleshoot Zebra handhelds, payment terminals and network access while staff process arriving vehicles.'],
['RoyOMartin','2025 – 2026 · Contract','Enterprise IT support','I supported 500+ users during a Windows 11 migration, imaged workstations and transferred user data. I also managed Active Directory accounts and permissions and used ManageEngine and DameWare for remote support.'],
['BIT Happens LLC','2025 – 2026','IT Help Desk Technician','I traced network issues from workstations to switches, installed wireless access points and tested structured cabling. I also supported Windows, macOS and Linux users on site and through the help desk.'],
['DOBETTER Universe','2020 – Present','Founder','I built and manage the online store for an independent apparel brand. I handle product development, vendor relationships and fulfillment, and develop tools to streamline day-to-day work.']];
el('positions').innerHTML=positions.map(([org,date,role,body])=>'<div class="row"><div><h3>'+org+'</h3><small>'+date+'</small></div><div><b>'+role+'</b><p>'+body+'</p></div></div>').join('');
let phase=0,seen,dupes;
const stages=[[[1,2,3,4],'The first four trades arrive in order.','Simulate outage'],[[7,8],'The feed reconnects at trade 7. Trades 5 and 6 are missing.','Replay overlap'],[[4,5,7],'The replay fills trade 5. Trades 4 and 7 are duplicates. Trade 6 is still missing.','Recover trade 6'],[[6],'All eight expected IDs are present. This sample can now be marked complete.','Run again']];
function render(n){phase=n;if(n===0){seen=new Set;dupes=0}
const [batch,message,label]=stages[n];for(const id of batch)if(seen.has(id))dupes++;else seen.add(id);
el('stream').innerHTML=Array.from({length:8},(_,i)=>'<i class="'+(seen.has(i+1)?'':i>=Math.max(...seen)?'future':'gap')+'">'+(seen.has(i+1)?i+1:i>=Math.max(...seen)?'·':'?')+'</i>').join('');
el('status').innerHTML='<b>'+seen.size+' unique trades · '+dupes+' duplicates ignored</b>'+message;el('step').textContent=label;}
el('step').onclick=()=>render((phase+1)%4);el('reset').onclick=()=>render(0);render(0);
// A trefoil tube sampled in its moving normal frame, rendered as a depth-sorted point cloud.
const c=el('mesh'),ctx=c.getContext('2d'),{sin,cos,PI,hypot}=Math;
function curve(t){return [(2+.76*cos(3*t))*cos(2*t),(2+.76*cos(3*t))*sin(2*t),1.19*sin(3*t)]}
function draw(){const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,2),s=Math.min(w,h)*.135;
c.width=w*d;c.height=h*d;ctx.scale(d,d);ctx.translate(w*.52,h*.505);
ctx.strokeStyle='#36576666';ctx.lineWidth=.8;
for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){const a=x*s,b=y*s;ctx.beginPath();ctx.moveTo(a-3,b);ctx.lineTo(a+3,b);ctx.moveTo(a,b-3);ctx.lineTo(a,b+3);ctx.stroke()}
let points=[];const N=w<480?360:550;
for(let j=0;j<N;j++){const t=j*2*PI/N,[x,y,z]=curve(t),q=curve(t+.001),a=q[0]-x,b=q[1]-y,f=q[2]-z,l=hypot(a,b),m=hypot(a,b,f);
for(let k=0;k<82;k++){let u=k*2*PI/82+t*1.4,r=.72+.12*sin(3*t+.3),v=cos(u)*r,g=sin(u)*r,X=x-b/l*v-a*f/(l*m)*g,Y=y+a/l*v-b*f/(l*m)*g,Z=z+l/m*g;
let A=X*cos(.31)-Y*sin(.31),B=Y*cos(.31)+X*sin(.31),D=Z*cos(.45)+B*sin(.45),C=B*cos(.45)-Z*sin(.45);points.push([A,C,D,k])}}
points.sort((a,b)=>a[2]-b[2]);for(let [x,y,z,k] of points){const t=Math.min(1,Math.max(0,.43-.13*x-.12*y+.08*z)),b=Math.min(1,.61+z*.19),alpha=(k%5===0?1:.82)*b;ctx.fillStyle='rgba('+Math.round(64+16*t)+','+Math.round(106+149*t)+','+Math.round(255-48*t)+','+alpha+')';const R=Math.max(.65,s*.013)*(1.04+z*.13);ctx.beginPath();ctx.arc(x*s,y*s,R,0,2*PI);ctx.fill()}}
new ResizeObserver(draw).observe(c);

const stagesInfo=[
['Keep the connection observable','The Python collector receives market events over an encrypted WebSocket. Heartbeats and sequence diagnostics help surface interruptions. A fresh connection can resume delivery even while older records are missing.','source    DEMO\nproduct   SAMPLE-USD\ntrade_id  7'],
['Give each record a stable identity','I normalize trade messages into a consistent record before storage. Trade IDs are scoped to their source and product so a reused number in another market can represent a different trade.','key = (source, product, trade_id)\n\nDEMO / SAMPLE-USD / 7'],
['Make replay safe','SQLite enforces the composite key. If an overlapping replay delivers trade 7 again, it does not create an extra row. In the demo, replaying 4, 5 and 7 adds only trade 5.','incoming    4, 5, 7\ninserted    5\nduplicates  4, 7'],
['Verify coverage separately','The development version retains an open outage record across restarts. In this simplified example, trade 6 still needs to arrive. Until the expected records are accounted for, a downstream analysis should treat the interval as incomplete.','expected    1 through 8\nreceived    1–5, 7, 8\nmissing     6\ncoverage    incomplete']];
const buttons=document.querySelectorAll('#nodes button');
function inspect(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));['stageName','stageText','stageExample'].forEach((id,k)=>el(id).textContent=stagesInfo[i][k])}
buttons.forEach((b,i)=>b.onclick=()=>inspect(i));inspect(0);
