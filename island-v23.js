(function(){
let bank=[["ข้อใดเป็นการทำโครงงานคณิตศาสตร์","วัดระยะทางหลายเส้นทางแล้วหาทางเดินที่สั้นที่สุด","คัดสูตรจากหนังสือลงสมุด","ท่องจำค่าของพาย","วาดแผนที่โดยไม่กำหนดมาตราส่วน","โครงงานเริ่มจากปัญหา ใช้แนวคิดคณิตศาสตร์และหลักฐานเพื่อหาคำตอบ"],["อยากลดเวลารออาหาร ข้อใดเป็นคำถามที่วัดผลได้","เวลารอเฉลี่ยของร้านแต่ละร้านต่างกันกี่นาทีในช่วงพักเที่ยง","ร้านใดดีที่สุด","ทำไมทุกคนจึงหิว","โรงอาหารควรสวยแค่ไหน","ระบุตัวแปร หน่วย และช่วงเวลาที่จะเปรียบเทียบให้ชัด"],["การเก็บข้อมูลวิธีเดินทางของนักเรียนโดยไม่เปลี่ยนพฤติกรรม เป็นโครงงานลักษณะใด","สำรวจ","ทดลอง","สร้างสิ่งประดิษฐ์","พิสูจน์ทฤษฎี","การสำรวจรวบรวมข้อมูลตามสภาพจริงโดยไม่จัดกระทำตัวแปร"],["ข้อใดเป็นวัตถุประสงค์ของโครงงาน","เพื่อเปรียบเทียบปริมาตรกล่องที่พับจากกระดาษขนาดเดียวกัน","กระดาษ A4 จำนวนห้าแผ่น","บทที่ 3 วิธีดำเนินงาน","คาดว่ากล่องสูงที่สุดจะจุมากที่สุด","วัตถุประสงค์ระบุสิ่งที่ต้องการศึกษา ส่วนข้อความคาดคะเนเป็นสมมติฐาน"],["การระบุว่าเก็บข้อมูลเฉพาะ ม.3 ในเดือนมิถุนายน เป็นส่วนใดของบทที่ 1","ขอบเขตการศึกษา","ผลการศึกษา","บรรณานุกรม","ข้อเสนอแนะ","ขอบเขตกำหนดกลุ่มเป้าหมาย พื้นที่ และเวลาที่ผลการศึกษาครอบคลุม"],["เมื่อใช้สูตรจากหนังสือในบทที่ 2 ควรทำอย่างไร","อธิบายการใช้สูตรและอ้างอิงแหล่งที่มา","ใส่สูตรโดยไม่ระบุแหล่ง","เปลี่ยนตัวแปรแล้วอ้างว่าคิดเอง","ใส่เฉพาะชื่อหนังสือโดยไม่โยงกับงาน","บทที่ 2 เชื่อมโยงความรู้เดิมกับวิธีแก้ปัญหาและให้เครดิตเจ้าของผลงาน"],["ทดลองตัดมุมกระดาษเพื่อพับกล่อง หากเปลี่ยนความยาวด้านของมุมที่ตัด สิ่งใดควรคงที่","ขนาดกระดาษก่อนตัด","ปริมาตรที่วัดได้","ความสูงของกล่อง","พื้นที่ฐานหลังพับ","ควบคุมขนาดกระดาษเพื่อให้เปรียบเทียบผลจากการเปลี่ยนขนาดมุมที่ตัดได้"],["ต้องการศึกษาค่าใช้จ่ายของนักเรียนทั้งโรงเรียน ควรเลือกใคร","สุ่มจากทุกระดับชั้นตามสัดส่วน","เฉพาะเพื่อนสนิท","เฉพาะกลุ่มที่ซื้อของมากที่สุด","เฉพาะนักเรียนห้องเดียว","กลุ่มตัวอย่างควรสะท้อนประชากรเป้าหมายและลดอคติในการเลือก"],["ข้อมูลใดควรอยู่ในบทที่ 3 เพื่อให้ผู้อื่นทำซ้ำได้","เครื่องมือ วิธีวัด จำนวนครั้ง และขั้นตอนวิเคราะห์","ชื่อสมาชิกอย่างเดียว","เฉพาะกราฟสรุปผล","คำขอบคุณ","วิธีดำเนินงานต้องละเอียดพอให้ทำซ้ำและตรวจสอบได้"],["วัดเวลารอได้ 4, 5, 5, 6 และ 45 นาที หากต้องการค่ากลางที่ทนต่อค่าสุดโต่งควรใช้ค่าใด","มัธยฐาน 5 นาที","ค่าเฉลี่ย 13 นาที","พิสัย 41 นาที","ค่าสูงสุด 45 นาที","มัธยฐานคือค่าตรงกลางเมื่อเรียงข้อมูล จึงได้รับผลจากค่าสุดโต่งน้อยกว่าค่าเฉลี่ย"],["ต้องการแสดงแนวโน้มปริมาณขยะรายวันตลอดเดือน ควรเลือกอะไร","กราฟเส้นเรียงตามวัน","แผนภูมิวงกลมหนึ่งวงรวมทั้งเดือน","รายชื่อผู้เก็บข้อมูล","ภาพถังขยะวันสุดท้าย","กราฟเส้นแสดงการเปลี่ยนแปลงตามเวลา ควรระบุวันและหน่วยน้ำหนัก"],["สำรวจ 80 คน พบว่า 32 คนเดินมาโรงเรียน คิดเป็นร้อยละเท่าใด","40","32","48","60","นำ 32 หารด้วย 80 แล้วคูณ 100 ได้ร้อยละ 40"],["หากยังไม่ได้เก็บข้อมูล ควรเขียนบทที่ 4 ในโครงร่างอย่างไร","วางรูปแบบตารางและระบุสิ่งที่จะเปรียบเทียบ","แต่งผลให้ตรงสมมติฐาน","นำตัวเลขโรงเรียนอื่นมาเป็นผลของตน","สรุปว่าการทดลองสำเร็จ","โครงร่างแสดงแผนวิเคราะห์ได้โดยยังไม่อ้างผลที่ไม่ได้ทดลอง"],["ผลทดลองไม่ตรงสมมติฐาน ควรทำอย่างไรในบทที่ 5","รายงานตามจริงและอภิปรายสาเหตุพร้อมข้อจำกัด","ตัดข้อมูลที่ไม่ตรงออกทั้งหมด","เปลี่ยนตัวเลขให้ตรงสมมติฐาน","ไม่พูดถึงผลการทดลอง","การอภิปรายผลต้องยึดหลักฐานและอธิบายข้อจำกัดอย่างตรงไปตรงมา"],["เก็บข้อมูลวันเดียวแล้วพบว่าแถวสั้นลง ข้อเสนอแนะใดเหมาะสมที่สุด","เก็บซ้ำหลายวันและเปรียบเทียบช่วงเวลาเดียวกัน","สรุปว่าได้ผลทุกวันตลอดปี","เลิกบันทึกเวลาแล้วใช้ความรู้สึก","ขยายผลทันทีโดยไม่ตรวจสอบ","ข้อเสนอแนะที่ดีแก้ข้อจำกัดของงานเดิมและตรวจสอบได้"]],get=id=>document.getElementById(id),root=get('quest3'),cv=get('qScene'),ctx=cv.getContext('2d'),box=get('qBox'),shade=get('qShade'),zones=['สวนตั้งคำถาม','ค่ายนักวิจัย','ลานสรุปผล'],colors=['#157c68','#674bb5','#b75620'],storeKey='projectQuest3_v1';
let W,H,S,X=0,Z=7,ang=0,step=0,walking=false,goal=null,keys={},last=0,raf,active=false,answers={},zone=0,camX=0,camZ=0;
const cards=bank.map((_,i)=>({x:(i%5-2)*5,z:4-Math.floor(i/5)*8+(i%2)*2,i}));
try{answers=JSON.parse(localStorage.getItem(storeKey)||'{}')||{}}catch(e){}
const count=()=>cards.filter(k=>Number.isInteger(answers[k.i])).length,points=()=>cards.filter(k=>answers[k.i]===1).length;
let advKey='projectQuestAdventure1',fresh=()=>({hp:5,won:[],coin:[],spent:[],falls:0});
let run=fresh(),best=0,notice='',until=0,alerted='',immune=0;
try{const v=JSON.parse(localStorage.getItem(advKey));if(v&&v.run){run=v.run;best=v.best||0}}catch(e){}
const guards=[[-6.45,5,'เขี้ยวทับทิม','#db3955'],[6.45,-3,'ปีกอเมทิสต์','#793add'],[-1.45,-11,'ราชาศิลา','#344775']].map(([a,b,name,color],i)=>({a,b,name,color,x:a,z:b,i,r:3.45}));
const traps=[[-2.5,5],[6.6,5],[0,1],[2.6,-3],[-7.5,-3],[-5,-7],[7.5,-11],[-3,-11]];
const coins=[[-7,6],[-4,3],[3,7],[10,1],[-9,-5],[6,-5],[3,-2],[5,-7],[-6,-10],[2,-13],[0,-9],[9,-13]];
const score=()=>Math.max(0,points()*100+run.won.length*150+run.coin.length*25-run.falls*50);
function record(){best=Math.max(best,score());try{localStorage.setItem(advKey,JSON.stringify({run,best}))}catch(e){get('qHint').textContent='บันทึกแต้มได้เฉพาะช่วงนี้'}hud()}
function flash(s){notice=s;until=performance.now()+1900}
function statusBar(t){
 const msg=fury?(run.seconds>0?'ครูเอิร์ทไล่แล้ว! ตอบถูก +30 วิ • ผิดจบเกม':'บอสเร่งความเร็ว! รีบเข้าบัตรโจทย์'):alerted?'⚠ '+alerted+' ไล่ล่า • ออกจากวงเพื่อหนี':t<until?notice:'หลบหนาม • เก็บเหรียญ +25 • ชนะ +150';
 if(get('qWarn').textContent!==msg)get('qWarn').textContent=msg;
 get('qWarn').classList.toggle('danger',!!alerted||!!fury)
}
function monster(g,t){
 const x=g.x,z=g.z,y=.24+.12*Math.sin(t*.005+g.i);
 oval(x,0,z,.7,.29,'#32204445');
 for(const i of [-1,1]){
 solid(x+i*.67,y+.29,z,.31,.38,.38,g.color);
 cone(x+i*.4,y+.87,z,.24,.6,'#ffcd50');
 }
 solid(x,y,z,1.15,1,.92,g.color,.08);
 solid(x,y+.31,z+.49,.97,.47,.12,'#202042',0);
 for(const i of [-1,1]){
 solid(x+i*.22,y+.42,z+.57,.16,.21,.07,'#ffef97',0);
 cone(x+i*.22,y+.05,z+.51,.1,.24,'#fff4cc')
 }
 if(alerted===g.name){const [u,v]=p(x,y+1.65,z);ctx.fillStyle='#ab123a';ctx.font='bold '+S*.65+'px sans-serif';ctx.textAlign='center';ctx.fillText('!',u,v)}
}
function obstacles(t,add){
 for(const g of guards){
 if(run.won.includes(g.i))continue;
 const [a,b]=p(g.a,.02,g.b);
 ctx.save();ctx.beginPath();ctx.ellipse(a,b,S*g.r,S*g.r*.65,0,0,Math.PI*2);
 ctx.fillStyle=alerted===g.name?'#ee24423b':'#ed22311e';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#c72541';ctx.setLineDash([10,6]);ctx.stroke();ctx.restore();
 add(g.x,g.z,()=>monster(g,t))
 }
 traps.forEach(([x,z],i)=>{if(run.spent.includes(i))return;
 add(x,z,()=>{ground(x,z,1.3,1.2,'#ad3527');ground(x,z,1.12,1,'#422745');
 for(const n of [-1,0,1])cone(x+n*.35,.02,z,.21,.62+.1*Math.sin(t*.005),'#ff7541')})
 });
 coins.forEach(([x,z],i)=>{if(run.coin.includes(i))return;add(x,z,()=>{
 const y=.68+.13*Math.sin(t*.004+i);oval(x,0,z,.38,.16,'#67482744');oval(x,y,z,.33,.39,'#db8115');oval(x,y+.06,z,.29,.33,'#ffdc34');oval(x,y+.08,z,.13,.21,'#fff6a1')
 })})
}
function refuge(g){resetKeys();X=g?g.a:0;Z=g?g.b+3.58:7;immune=performance.now()+1800;alerted='';if(g){g.x=g.a;g.z=g.b}}
function hurt(){
 run.hp--;if(run.hp<=0){run.falls++;run.hp=5;refuge();flash('กลับจุดเริ่มต้น • −50 แต้ม');record();return true}
 record();return false
}
function updateDanger(dt,t){
 alerted='';
 coins.forEach(([x,z],i)=>{if(!run.coin.includes(i)&&Math.hypot(X-x,Z-z)<.65){run.coin.push(i);record();flash('เหรียญทอง +25')}});
 for(let i=0;i<traps.length;i++){const [x,z]=traps[i];if(!run.spent.includes(i)&&Math.abs(X-x)<.69&&Math.abs(Z-z)<.62&&t>immune){run.spent.push(i);if(hurt())return;immune=t+1150;flash('โดนหนาม • พลัง −1')}}
 for(const g of guards){
 if(run.won.includes(g.i))continue;
 const chase=!fury&&Math.hypot(X-g.a,Z-g.b)<=g.r&&t>immune;
 if(chase)alerted=g.name;
 const dx=(chase?X:g.a)-g.x,dz=(chase?Z:g.b)-g.z,dist=Math.hypot(dx,dz),f=Math.min(1,dt*(chase?2.4+.32*g.i:4)/(dist||1));
 g.x+=dx*f;g.z+=dz*f;
 if(chase&&dist<.91){battle(g);return}
 }
}
function battle(g){
 let life=3+g.i,turn=0,charge=false;
 const max=life;
 function stage(log){
 const heavy=turn%3===1;
 modal('<small>ผู้พิทักษ์ • '+zones[g.i]+' • ชนะ +150 แต้ม</small><h2>'+g.name+'</h2><canvas id="arena19" width="600" height="210" style="width:100%;display:block;border-radius:18px;background:linear-gradient(#182449,#625293 74%,#433d6e 75%)"></canvas><div style="display:flex;justify-content:space-between"><b>เรา ♥ '+run.hp+'/5</b><b>ศัตรู ♥ '+life+'/'+max+'</b></div><p role="status">'+log+'</p>');
 const old=[ctx,W,H,S,camX,camZ,X,Z,ang,walking,alerted];
 try{ctx=get('arena19').getContext('2d');W=600;H=210;S=82;camX=0;camZ=0;X=-2;Z=1;ang=1.08;walking=false;alerted='';person();monster({...g,x:2,z:1},last)}
 finally{[ctx,W,H,S,camX,camZ,X,Z,ang,walking,alerted]=old}
 if(life<=0){run.won.push(g.i);record();btn('รับ 150 แต้ม แล้วเดินต่อ',()=>{shade.hidden=true;flash('ชนะผู้พิทักษ์ +150')},'qGo');return}
 const info=document.createElement('b');info.textContent=heavy?'ศัตรูจะโจมตีหนัก 2 หน่วย • แนะนำให้ป้องกัน':'ศัตรูจะโจมตี 1 หน่วย';box.append(info);
 function act(block){
 let damage=block?(heavy?1:0):charge?3:1;
 life=Math.max(0,life-damage);charge=block;turn++;
 if(!life){stage('ชนะแล้ว! เขตนี้ปลอดภัย');return}
 if(!block){run.hp-=heavy?2:1;if(run.hp<=0){run.hp=1;hurt();shade.hidden=true;return}record()}
 stage(block?'ป้องกันสำเร็จ • การโจมตีครั้งต่อไปแรงขึ้น':'โจมตี '+damage+' หน่วย • เสียพลัง '+(heavy?2:1))
 }
 btn(charge?'⚔ โจมตีพิเศษ · 3':'⚔ โจมตี · 1',()=>act(false),'qGo');
 btn('🛡 ป้องกันและชาร์จพลัง'+(heavy?' · สวนกลับ 1':''),()=>act(true));
 btn('ถอยออกนอกเขต',()=>{refuge(g);shade.hidden=true;flash('ปลอดภัย • ศัตรูกลับฐานแล้ว')})
 }
 stage('เลือกโจมตี ป้องกัน หรือถอยหนี')
}

function persist(){try{localStorage.setItem(storeKey,JSON.stringify(answers))}catch(e){get('qHint').textContent='เก็บคะแนนได้เฉพาะช่วงนี้'}}
function hud(){get('qLife').textContent='♥ '+run.hp+'/5  ·  '+score()+' แต้ม  ·  สูงสุด '+best;get('qArea').textContent=(zone+1)+' · '+zones[zone];get('qScore').textContent='บัตร '+count()+'/15  •  ถูก '+points();get('qNext').textContent=count()===15?'ดูผลเกม':'เดินไปบัตรถัดไป'}
function resize(){W=cv.clientWidth;H=cv.clientHeight;const d=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1800000/Math.max(1,W*H)));cv.width=Math.max(1,Math.floor(W*d));cv.height=Math.max(1,Math.floor(H*d));ctx.setTransform(d,0,0,d,0,0);S=Math.min(58,Math.max(25,Math.min(W/15,H/12)))}
const p=(x,y,z)=>[W/2+(x-camX)*S,H*.52+((z-camZ)*.65-y*.76)*S];
function poly(a,color){ctx.fillStyle=color;ctx.beginPath();a.forEach(v=>ctx.lineTo(...v));ctx.closePath();ctx.fill()}
function oval(x,y,z,r,h,c){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(...p(x,y,z),r*S,h*S,0,0,7);ctx.fill()}
function ground(x,z,w,d,c,y=0){poly([p(x-w/2,y,z-d/2),p(x+w/2,y,z-d/2),p(x+w/2,y,z+d/2),p(x-w/2,y,z+d/2)],c)}
function solid(x,y,z,w,h,d,c,r=.36){
 const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+(a*w*Math.cos(r)-b*d*Math.sin(r))/2,z+(a*w*Math.sin(r)+b*d*Math.cos(r))/2]);
 const lo=corners.map(([u,v])=>p(u,y,v)),hi=corners.map(([u,v])=>p(u,y+h,v));
 for(let j=0;j<4;j++){const k=(j+1)%4;if(lo[j][0]>lo[k][0]){let a=[lo[j],lo[k],hi[k],hi[j]];poly(a,c);poly(a,j%2?'#14244749':'#15265218')}}
 poly(hi,c);poly(hi,'#ffffff30')
}
function cone(x,y,z,r,h,c){for(let i=0;i<6;i++){const a=i*Math.PI/6,b=a+Math.PI/6,f=t=>p(x+r*Math.cos(t),y,z+r*Math.sin(t)),tri=[f(a),f(b),p(x,y+h,z)];poly(tri,c);poly(tri,'rgba(0,31,62,'+((5-i)*.044)+')')}}
function tree(x,z,k){oval(x,.02,z,.84,.42,'#18445526');solid(x,0,z,.31,.94,.31,'#ac7253');cone(x,.6,z,.95,1.75,k?'#118579':'#287990');cone(x,1.34,z,.71,1.59,k?'#57be76':'#5cadc5')}
function person(){
 const bob=walking?Math.abs(Math.sin(step))*.09:Math.sin(last*.003)*.025,c=Math.cos(ang),s=Math.sin(ang);
 function part(a,y,b,w,h,d,col){solid(X+a*c+b*s,y+bob,Z-a*s+b*c,w,h,d,col,-ang)}
 oval(X,0,Z,.52,.22,'#14354d42');
 for(const i of [-1,1].sort((a,b)=>(b-a)*s)){
 const swing=walking?i*Math.sin(step)*.28:0,lift=Math.max(0,swing*.5);
 part(i*.145,.12+lift,swing,.235,.5-lift,.25,'#33407e');part(i*.145,.01+lift,swing+.04,.26,.16,.38,'#fff9ec')
 }
 part(0,.53,0,.59,.63,.39,'#ff713d');
 for(const i of [-1,1]){const b=walking?-i*Math.sin(step)*.22:0;part(i*.364,.71,b,.17,.39,.26,'#ff9850');part(i*.364,.56,b,.16,.18,.18,'#ffc294')}
 if(c>0)part(0,.96,.21,.55,.12,.06,'#ffd75f');
 if(c<.5){part(0,.6,-.26,.5,.49,.23,'#254471');part(0,.63,-.38,.36,.2,.06,'#65dbe1')}
 part(0,1.12,0,.64,.55,.56,'#ffca9f');part(0,1.55,0,.7,.23,.6,'#332438');part(0,1.25,-.24,.68,.41,.18,'#332438');
 if(c>0)for(const i of [-1,1])part(i*.14,1.32,.289,.067,.105,.03,'#262442');
 part(0,1.76,0,.74,.13,.65,'#ffd443');part(0,1.71,.34,.71,.084,.28,'#ffb528')
}
function card(k,t){const {x,z,i}=k,done=i in answers,col=colors[Math.floor(i/5)],y=.54+.13*Math.sin(t*.003+i);
 oval(x,0,z,.8,.4,'#18385426');oval(x,.03,z,.68,.355,done?'#4ba88f':col);oval(x,.05,z,.52,.265,done?'#adedd7':'#fff6bd');
 if(done)return;
 solid(x,y,z,1.07,1.38,.16,col,.17);solid(x,y+.08,z+.11,.93,1.23,.05,'#fffced',.17);
 const [a,b]=p(x,y+.7,z+.17);ctx.textAlign='center';ctx.fillStyle=col;ctx.font='bold '+Math.round(S*.52)+'px sans-serif';ctx.fillText(String(i+1),a,b+S*.16);
 poly([p(x-.14,y+1.8,z),p(x+.14,y+1.8,z),p(x,y+1.56,z)],'#ffcb29')
}
function render(t){
 camX=X;camZ=Z;ctx.fillStyle='#61c9d9';ctx.fillRect(0,0,W,H);
 for(let i=0;i<100;i++)oval(i*13%57-28+Math.sin(i+t*.001)*.32,-.6,i*7%59-32,.32,.042,'#b8f6ee');
 ground(0,-3,31,32,'#367b96',-1);ground(0,-3,31,32,'#ffdba1',-.4);ground(0,-3,30,31,'#fff0bd');
 const draw=[],add=(x,z,fn)=>{if(Math.abs(x-X)<W/S/2+4&&Math.abs(z-Z)<H/S+5)draw.push([z,fn])};
 for(let j=0;j<3;j++){
 let z=5-j*8;
 ground(0,z,28,8,['#9edc84','#90d9bb','#ffce85'][j]);
 ground(0,z,26,2,'#fff0c3');
 for(let i=0;i<46;i++){let u=(i*73%137)/5-13.6,v=z+(i*37%77)/10-3.8;if(Math.abs(v-z)>1.25)oval(u,.01,v,.11,.056,'#ffffff66')}
 for(let m=-2;m<=2;m++)ground(m*5,z,1.5,8,'#ffeabe');
 for(const side of [-1,1])for(let i=-3;i<=3;i+=2)add(side*13,z+i,()=>tree(side*13,z+i,i===1||j===0))
 }
 ground(0,10,28,3,'#86cf8a');ground(0,-16,28,2,'#ffbf80');
 for(let i=-12;i<=12;i+=2)for(const z of [-16,10.6])add(i,z,()=>tree(i,z,i%4===0));
 for(let i=-7.5;i<=7.5;i+=5)for(let z of [1,-7])add(i,z,()=>{solid(i,0,z,2.6,1.65,2,'#fff3df',0);solid(i,.04,z+1,.64,1.12,.12,'#45659c',0);for(let s of [-1,1])solid(i+s*.84,.7,z+1,.45,.54,.08,'#7ad7eb',0);cone(i,1.65,z,1.97,1.57,z>0?'#f47756':'#8967d4')});
 obstacles(t,add);cards.forEach(k=>add(k.x,k.z,()=>card(k,t)));if(fury)add(fury.x,fury.z,()=>{if(!fury.simple){try{drawFury(t);return}catch(error){fury.simple=true;console.warn('Boss display fallback',error)}}oval(fury.x,.75,fury.z,.65,.72,'#ae1936');ctx.fillStyle='#fff';ctx.font='bold 16px sans-serif';ctx.textAlign='center';ctx.fillText('บอส',...p(fury.x,.65,fury.z))});add(X,Z,()=>{if(t>immune||Math.sin(t*.02)>0)person()});draw.sort((a,b)=>a[0]-b[0]).forEach(v=>v[1]());
 if(goal){let [a,b]=p(goal.x,0,goal.z);ctx.beginPath();ctx.setLineDash([5,8]);ctx.strokeStyle='#ffffffbe';ctx.lineWidth=4;ctx.moveTo(W/2,H*.52);ctx.lineTo(a,b);ctx.stroke();ctx.setLineDash([])}
}function resetKeys(){keys={};goal=null}
const furyLimit=60,furyAt=15,furyBonus=30;
let fury=null,spawnAt=0,clockSave=-1;
function clockInit(){
 fury=null;clockSave=-1;spawnAt=0;
 if(!Number.isFinite(run.seconds))run.seconds=furyLimit;
 get('qClock').classList.remove('raging');get('qBurst').hidden=true;
 clockView()
}
function clockView(){
 const s=Math.max(0,Math.ceil(run.seconds)),done=count()===15;
 const v=done?'ครบ 15 ใบ':('⏱ '+String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'));
 if(get('qClock').textContent!==v)get('qClock').textContent=v;
 get('qClock').classList.toggle('raging',!done&&s<=furyAt)
}
function clockTick(elapsed,t){
 if(count()===15||run.lost)return;
 run.seconds=Math.max(0,run.seconds-elapsed);
 if(run.seconds<=furyAt&&!fury){
 const dir=X>0?-1:1;
 fury={x:X+dir*4.4,z:Z+(Z>0?-2:2)};
 spawnAt=t;get('qBurst').hidden=false;record()
 }
 if(fury&&t-spawnAt>1550)get('qBurst').hidden=true;
 clockView();
 const sec=Math.ceil(run.seconds);
 if(sec!==clockSave){clockSave=sec;record()}
}
function bossStep(dt,t){
 if(!fury||t-spawnAt<1050)return;
 const dx=X-fury.x,dz=Z-fury.z,len=Math.hypot(dx,dz);
 const move=Math.min(1,dt*(run.seconds>0?3.15:4.95)/(len||1));
 fury.x+=dx*move;fury.z+=dz*move;
 if(len<.87)devour('ครูเอิร์ทพิโรธตามทันแล้ว')
}
function drawFury(t){
 const x=fury.x,z=fury.z,h=.24+.10*Math.sin(t*.013),r=Math.min(1,(t-spawnAt)/900);
 oval(x,0,z,1,.49,'#931b4566');
 for(let i=0;i<12;i++){
 const a=i*Math.PI/6+t*.003;
 oval(x+Math.cos(a)*1.05,h+(i%4)*.45,z+Math.sin(a)*.72,.075,.12,i%2?'#ff5252':'#ffb632')
 }
 if(r<1){ctx.strokeStyle='#ffd889';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(...p(x,.1,z),S*r*3,S*r*1.8,0,0,2*Math.PI);ctx.stroke()}
 for(const side of [-1,1]){
 const stride=side*Math.sin(t*.018)*.33;
 solid(x+side*.22,h,z+stride,.32,.68,.41,'#2a183f',0);
 solid(x+side*.57,h+.8,z-stride,.32,.65,.42,'#911c40',0);
 solid(x+side*.57,h+.65,z-stride,.31,.32,.36,'#fba15d',0)
 }
 solid(x,h+.55,z,.94,1,.72,'#c82142',0);
 solid(x,h+.8,z+.38,.19,.65,.07,'#ffe898',0);
 solid(x,h+1.48,z,1.21,1,.94,'#ffc188',0);
 solid(x,h+2.31,z,1.34,.36,1.02,'#251b36',0);
 for(const side of [-1,1]){
 cone(x+side*.46,h+2.6,z,.22,.5,'#ff9334');
 solid(x+side*.29,h+1.91,z+.49,.55,.37,.12,'#201836',0);
 solid(x+side*.29,h+2.01,z+.57,.31,.13,.05,'#fff05c',0)
 }
 solid(x,h+1.57,z+.51,.62,.25,.1,'#571733',0);
 for(let i=-1;i<=1;i++)cone(x+i*.2,h+1.57,z+.62,.083,.145,'#fffbe6');
 const [a,b]=p(x,h+3.25,z);ctx.fillStyle='#791338';ctx.textAlign='center';ctx.font='bold 15px sans-serif';ctx.fillText('ครูเอิร์ทพิโรธ',a,b);
 const dx=(x-X)*S,dz=(z-Z)*S*.65;
 if(Math.abs(dx)>W*.42||Math.abs(dz)>H*.4){
 const k=Math.min(W*.42/Math.abs(dx||.001),H*.4/Math.abs(dz||.001));ctx.save();ctx.translate(W/2+dx*k,H*.52+dz*k);ctx.rotate(Math.atan2(dz,dx));ctx.fillStyle='#bd1637';ctx.beginPath();ctx.moveTo(13,0);ctx.lineTo(-9,-10);ctx.lineTo(-9,10);ctx.fill();ctx.restore()
 }
}
function newFuryRun(){
 answers={};run=fresh();guards.forEach(g=>{g.x=g.a;g.z=g.b});refuge();clockInit();record();persist();shade.hidden=true;last=performance.now();notice='';until=0
}
function devour(why){
 run.lost=why;record();get('qBurst').hidden=true;fury=null;
 modal('<div class="bite21"><div class="teeth21"></div><strong>งับ!</strong><div class="teeth21"></div></div><h2>เกมโอเวอร์</h2><p>'+why+'</p><p>เก็บบัตร '+count()+'/15 • '+score()+' แต้ม • สูงสุด '+best+'</p>');
 btn('เริ่มรอบใหม่ 60 วินาที',newFuryRun,'qGo');btn('กลับหน้าเกม',window.questExit)
}
function furyAnswer(k){
 if(!fury)return true;
 get('qBurst').hidden=true;
 if(k!==1){devour('ตอบผิดระหว่างถูกไล่ ครูเอิร์ทพิโรธจับได้แล้ว');return false}
 run.seconds+=furyBonus;fury=null;immune=performance.now()+1300;clockView();flash('รอดแล้ว! เวลา +30 วินาที');return true
}
function loop(t){
 if(!active)return;
 if(t-last<1000/45){raf=requestAnimationFrame(loop);return}
 const elapsed=Math.max(0,(t-last)/1000),dt=Math.min(.05,elapsed);last=t;
 if(shade.hidden){
 clockTick(elapsed,t);
 let a=(keys.right||0)-(keys.left||0),b=(keys.down||0)-(keys.up||0);
 if(a||b)goal=null;
 if(goal){a=goal.x-X;b=goal.z-Z;if(Math.hypot(a,b)<.09){goal=goal.after||null;a=b=0}}
 const len=Math.hypot(a,b),v=Math.min(len,dt*5.6)/(len||1);
 walking=len>.01;
 if(walking){
 ang=Math.atan2(a,b);step+=dt*11;
 const valid=(x,z)=>Math.abs(x)<=11.7&&z>=-14&&z<=8.6&&(![1,-7].some(n=>Math.abs(z-n)<1.35)||![-7.5,-2.5,2.5,7.5].some(n=>Math.abs(x-n)<1.6));
 if(valid(X+a*v,Z))X+=a*v;
 if(valid(X,Z+b*v))Z+=b*v
 }
 const j=Z>1?0:Z>-7?1:2;if(zone!==j){zone=j;hud()}
 updateDanger(dt,t);statusBar(t);render(t);
 const k=cards.find(k=>!(k.i in answers)&&Math.hypot(X-k.x,Z-k.z)<.86);if(k&&shade.hidden)quiz(k.i);else if(shade.hidden)bossStep(dt,t)
 }
 raf=requestAnimationFrame(loop)
}
function btn(txt,fn,cls=''){const el=document.createElement('button');el.textContent=txt;el.onclick=fn;el.className=cls;box.append(el);return el}
function modal(i){resetKeys();shade.hidden=false;box.innerHTML=i;box.scrollTop=0}
function quiz(i){
 get('qBurst').hidden=true;
 const escaped=!!fury;
 const q=bank[i],order=[1,2,3,4];for(let n=3;n;n--){const j=Math.floor(Math.random()*(n+1));[order[j],order[n]]=[order[n],order[j]]}
 modal('<small>'+zones[Math.floor(i/5)]+' · บัตร '+(i+1)+'/15</small>'+(escaped?'<p style="color:#98163b">ครูเอิร์ทพิโรธ • ตอบถูก +30 วินาที ตอบผิดจบเกม</p>':'')+'<h2>'+q[0]+'</h2>');
 const opts=order.map((k,n)=>btn('กขคง'[n]+'. '+q[k],()=>{
 if(i in answers||!furyAnswer(k))return;
 answers[i]=k;persist();record();clockView();
 opts.forEach((el,j)=>{el.disabled=true;el.className=order[j]===1?'correct':j===n?'wrong':''});
 const info=document.createElement('p');info.textContent=(k===1?(escaped?'รอดแล้ว! +30 วินาที และ +100 แต้ม • ':'ถูกต้อง! +100 แต้ม • '):'เฉลย '+q[1]+' • ')+q[5];box.append(info);
 const go=btn(count()===15?'ดูผลการสำรวจ':'เก็บบัตรแล้วเดินต่อ',()=>{if(count()===15)summary();else shade.hidden=true},'qGo');go.focus({preventScroll:true});box.scrollTop=box.scrollHeight
 }));opts[0].focus({preventScroll:true})
}
function summary(){
 modal('<small>สำรวจครบทั้ง 3 โซน</small><h2>ตอบถูก '+points()+' / 15 ข้อ</h2><p>แต้มผจญภัย '+score()+' • สูงสุด '+best+' • ชนะ '+run.won.length+'/3 • เหรียญ '+run.coin.length+'/12</p><p>คะแนนฝึกซ้อมบนเครื่องนี้ แยกจากการสอบจริง</p>');
 const submitResult=btn('ส่งผลและดูเกียรติบัตร',async()=>{
 submitResult.disabled=true;submitResult.textContent='กำลังส่งผล…';
 try{const r=await call('islandPlayer',['finish',{...ixAuth,score:score(),answers:cards.map(k=>answers[k.i])}]);active=false;cancelAnimationFrame(raf);resetKeys();shade.hidden=true;root.classList.add('hidden');hideAppPages();ix('isle20').classList.remove('hidden');ixStudent(r)}
 catch(e){submitResult.disabled=false;submitResult.textContent=e.message+' • ลองอีกครั้ง'}
},'qGo');
 btn('สำรวจต่อเพื่อเก็บแต้ม',()=>{shade.hidden=true},'qGo');btn('จบการสำรวจ',window.questExit,'qGo');btn('เริ่มเกมใหม่',newFuryRun);
 bank.forEach((q,i)=>{const d=document.createElement('details');d.innerHTML='<summary>'+(answers[i]===1?'✓ ':'✗ ')+(i+1)+'. '+q[0]+'</summary><p>คุณตอบ '+q[answers[i]]+'</p><b>เฉลย '+q[1]+'</b><p>'+q[5]+'</p>';box.append(d)})
}
get('qNext').onclick=()=>{
 const k=cards.find(k=>!(k.i in answers));if(!k)return summary();
 const lane=Math.round(X/5)*5,mid=Z>1?5:Z>-7?-3:-11;
 goal={x:lane,z:Z,after:{x:lane,z:mid,after:{x:k.x,z:mid,after:k}}}
};
cv.onpointerdown=e=>{const r=cv.getBoundingClientRect();goal={x:X+(e.clientX-r.left-W/2)/S,z:Z+(e.clientY-r.top-H*.52)/(.65*S)}};
get('qPad').querySelectorAll('button').forEach(el=>{const dir=el.dataset.dir;
 el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture(e.pointerId);keys[dir]=1;goal=null};
 el.onlostpointercapture=el.onpointercancel=el.onpointerup=()=>{keys[dir]=0}
});
const dirs={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right'};
for(const evt of ['keydown','keyup'])window.addEventListener(evt,e=>{if(!active||!shade.hidden||!dirs[e.code])return;e.preventDefault();keys[dirs[e.code]]=evt==='keydown'?1:0});
window.addEventListener('blur',resetKeys);window.addEventListener('resize',()=>{if(active)resize()});
window.questExit=()=>{active=false;cancelAnimationFrame(raf);resetKeys();shade.hidden=true;root.classList.add('hidden');ixRefresh()};
window.questOpen=()=>{
if(!ixUser||!ixAuth)return ixGate();
storeKey='quest20_'+ixUser.uid;advKey='adv20_'+ixUser.uid;answers={};run=fresh();best=0;
try{answers=JSON.parse(localStorage.getItem(storeKey)||'{}')||{};const v=JSON.parse(localStorage.getItem(advKey));if(v&&v.run){run=v.run;best=v.best||0}}catch(e){}
refuge();guards.forEach(g=>{g.x=g.a;g.z=g.b});hideAppPages();root.classList.remove('hidden');active=true;resize();clockInit();record();last=performance.now();cancelAnimationFrame(raf);if(run.lost)devour(run.lost);else if(count()===15)summary();loop(last)}
})();
function ixMini(memory){
 const id=++ixRound,body=ix('ixBody'),auth=ixAuth;
 body.innerHTML='<h2>'+(memory?'จับคู่สัญลักษณ์ • หาให้ครบ 6 คู่':'ล่าตัวเลข • 10 รอบ')+'</h2><p id="ixGameInfo"></p><div class="ixTiles" id="ixTiles"></div><p id="ixFeed" role="status"></p><button onclick="ixRound++;ixRefresh()">← กลับ</button>';
 let score=0,n=0,locked=false,prev=null,pairs=0;
 const tiles=ix('ixTiles'),info=ix('ixGameInfo'),feed=ix('ixFeed');
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 function tile(s,fn){const el=document.createElement('button');el.textContent=s;el.onclick=()=>{if(!locked&&id===ixRound)fn(el)};tiles.append(el)}
 async function done(){
 locked=true;info.textContent='จบเกม • '+score+'/10 คะแนน';feed.textContent='กำลังเก็บสถิติ…';
 try{await call('islandPlayer',['mini',{...auth,mini:score}]);feed.textContent='บันทึกสถิติแล้ว'}catch(e){feed.textContent=e.message}
 if(id===ixRound){const b=document.createElement('button');b.textContent='เล่นอีกครั้ง';b.onclick=()=>ixMini(memory);body.append(b)}
 }
 function next(){if(id!==ixRound)return;if(n===10)return done();tiles.replaceChildren();locked=false;
 const a=2+Math.floor(Math.random()*11),b=2+Math.floor(Math.random()*10),v=a*b;
 info.textContent='รอบ '+(++n)+' / 10 • '+a+' × '+b+' = ?';
 shuffle([v,v+a,v-1,v+2]).forEach(x=>tile(x,el=>{locked=true;score+=Number(x===v);el.style.background=x===v?'#15775b':'#a14231';feed.textContent=(x===v?'ถูกต้อง! ':'คำตอบคือ '+v+' • ')+'สะสม '+score+' คะแนน';setTimeout(next,750)}))}
 if(!memory)return next();
 info.textContent='เปิดไพ่ทีละ 2 ใบ • จบใน 9 ครั้งได้ 10 คะแนน';
 shuffle([...('πΣ∞√∫÷'.repeat(2))]).forEach(s=>tile('?',el=>{
 if(prev?.el===el)return;el.textContent=s;if(!prev){prev={el,s};return}
 n++;const other=prev;prev=null;
 if(other.s===s){el.disabled=other.el.disabled=true;pairs++}else{locked=true;setTimeout(()=>{other.el.textContent=el.textContent='?';locked=false},650)}
 info.textContent='จับได้ '+pairs+'/6 คู่ • เปิด '+n+' ครั้ง';if(pairs===6){score=Math.max(1,10-Math.max(0,n-9));done()}
 }))
}