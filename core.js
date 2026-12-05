export const LANES=[-.72,0,.72];
export const BEACHES=[
 {id:'alexandria',ar:'إسكندرية',en:'Alexandria',duration:90,speed:42,gap:1.60,blocks:.68,goal:140,sky:'#68caff',water:'#058bad',deep:'#06528d'},
 {id:'agami',ar:'العجمي',en:'Agami',duration:95,speed:48,gap:1.50,blocks:.78,goal:170,sky:'#6ad8fa',water:'#0cabb4',deep:'#056a9c'},
 {id:'sahel',ar:'الساحل',en:'North Coast',duration:100,speed:54,gap:1.42,blocks:.86,goal:210,sky:'#73d8fd',water:'#13c7c3',deep:'#047ea9'},
 {id:'sokhna',ar:'السخنة',en:'Ain Sokhna',duration:105,speed:60,gap:1.36,blocks:.92,goal:240,sky:'#ffd697',water:'#14a9b4',deep:'#075c8a'},
 {id:'hurghada',ar:'الغردقة',en:'Hurghada',duration:110,speed:66,gap:1.30,blocks:.98,goal:280,sky:'#70c3fc',water:'#06bfd0',deep:'#07539e'},
 {id:'dahab',ar:'دهب',en:'Dahab',duration:120,speed:72,gap:1.25,blocks:1,goal:320,sky:'#c0a1e9',water:'#168da7',deep:'#184b86'}
];
export const STYLES=[{id:'classic',price:0,ar:'طقم البداية',en:'Original ride',color:'#40dbde'},{id:'sunset',price:220,ar:'شمس ومرجان',en:'Sun & coral',color:'#ffb54e'},{id:'starlight',price:480,ar:'نجمة الموج',en:'Wave star',color:'#bc95ff'}];
export function seeded(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};}
export class SurfGame{
 constructor(){this.state='idle';this.events=[];}
 start(stage=0,hero='layla',seed=Date.now()){
  this.stage=Math.max(0,Math.min(5,Math.floor(stage)||0));this.beach=BEACHES[this.stage];this.hero=hero==='layali'?'layali':'layla';this.random=seeded(seed>>>0);this.state='playing';this.events=[];this.elapsed=0;this.distance=0;this.x=0;this.vx=0;this.hp=3;this.inv=0;this.shield=0;this.energy=100;this.boostTime=0;this.jumpT=0;this.jumpDuration=.95;this.jumpCool=0;this.height=0;this.rampJump=false;this.gold=0;this.score=0;this.pickups=0;this.hits=0;this.tricks=0;this.nextRow=75;this.rowIndex=0;this.lastSafe=1;this.rows=[];this.objects=[];this.rushAnnounced=false;this.won=false;this.stars=0;this.rewardApplied=false;this.input={axis:0,target:null};this.generate();this.emit('start');
 }
 emit(type,data={}){this.events.push({type,...data});}drain(){return this.events.splice(0);}
 get progress(){return Math.min(1,this.elapsed/this.beach.duration);}get remaining(){return Math.max(0,this.beach.duration-this.elapsed);}
 get rush(){return Math.max(0,Math.min(1,(this.progress-2/3)*3));}
 get speed(){return this.beach.speed*(1+this.rush*.85)*(this.boostTime>0?1.28:1);}
 get jumpHeight(){return this.height;}
 objectX(o){return o.x+(o.drift?Math.sin(this.elapsed*(1.8+this.stage*.12)+o.phase)*.13:0);}
 jump(ramp=false){if(this.state!=='playing'||(!ramp&&(this.jumpT>0||this.jumpCool>0)))return false;this.jumpT=.001;this.jumpDuration=ramp?1.25:.95;this.rampJump=ramp;this.emit(ramp?'ramp':'jump');return true;}
 boost(){if(this.state!=='playing'||this.energy<60||this.boostTime>0)return false;this.energy-=60;this.boostTime=2.25;this.emit('boost');return true;}
 generate(){while(this.nextRow<this.distance+190){const id=this.rowIndex++,choices=[this.lastSafe-1,this.lastSafe,this.lastSafe+1].filter(x=>x>=0&&x<3);const turns=choices.filter(x=>x!==this.lastSafe),pool=this.random()<.82?turns:choices;const safe=pool[Math.floor(this.random()*pool.length)];this.lastSafe=safe;
   const row={id,z:this.nextRow,safe,safeX:LANES[safe]};this.rows.push(row);
   const blocked=[0,1,2].filter(x=>x!==safe);if(this.random()>.5)blocked.reverse();const count=this.random()<Math.min(1,this.beach.blocks+this.rush*.25)?2:1;
   for(let i=0;i<count;i++){const lane=blocked[i],r=this.random(),kind=r<.27?'buoy':r<.54?'rock':r<.84?'log':'boat';this.objects.push({kind,x:LANES[lane],z:row.z,row:id,w:kind==='boat'?.27:kind==='log'?.27:.2,phase:this.random()*7,drift:this.stage>0&&kind==='buoy',done:false});}
   for(let k=0;k<3;k++)this.objects.push({kind:(id+k)%4===0?'candy':'shell',x:row.safeX,z:row.z-17+k*6,row:id,done:false,w:.18});
   if(id%13===7)this.objects.push({kind:'shield',x:row.safeX,z:row.z+10,row:id,done:false,w:.2});
   if(id%7===3)this.objects.push({kind:'ramp',x:row.safeX,z:row.z+4,row:id,done:false,w:.25});
   if(id%41===35)this.objects.push({kind:'heart',x:row.safeX,z:row.z+13,row:id,done:false,w:.19});
   this.nextRow+=this.beach.speed*this.beach.gap;
  }}
 hurt(){if(this.inv>0)return;if(this.shield>0){this.shield=0;this.inv=.65;this.emit('guard');return;}this.hp--;this.hits++;this.inv=.95;this.emit('hit');if(this.hp<=0)this.finish(false);}
 step(dt){if(this.state!=='playing'||!Number.isFinite(dt)||dt<=0)return;dt=Math.min(.05,dt);this.elapsed+=dt;this.inv=Math.max(0,this.inv-dt);this.shield=Math.max(0,this.shield-dt);this.boostTime=Math.max(0,this.boostTime-dt);this.jumpCool=Math.max(0,this.jumpCool-dt);this.energy=Math.min(100,this.energy+7.5*dt);
  const oldX=this.x,steer=2.35;if(this.input.target!==null){const d=this.input.target-this.x;this.x+=Math.sign(d)*Math.min(Math.abs(d),steer*dt);}else this.x+=Math.max(-1,Math.min(1,this.input.axis))*steer*dt;this.x=Math.max(-1.02,Math.min(1.02,this.x));this.vx=(this.x-oldX)/dt;
  if(this.jumpT>0){this.jumpT+=dt;this.height=Math.sin(Math.min(1,this.jumpT/this.jumpDuration)*Math.PI)*(this.rampJump?1.4:1);if(this.jumpT>=this.jumpDuration){this.jumpT=0;this.height=0;this.jumpCool=.12;this.tricks++;this.score+=this.rampJump?45:15;this.emit('land',{ramp:this.rampJump});}}
  const prev=this.distance;this.distance+=this.speed*dt;
  if(!this.rushAnnounced&&this.progress>=2/3){this.rushAnnounced=true;this.emit('rush');}
  for(const o of this.objects){if(o.done||o.z>this.distance)continue;if(o.z<prev-3){o.done=true;continue;}o.done=true;const near=Math.abs(this.x-this.objectX(o))<(o.w+.13);if(!near)continue;
   if(o.kind==='shell'||o.kind==='candy'){const value=o.kind==='candy'?3:1;this.gold+=value;this.pickups++;this.score+=value*10;this.emit('collect',{value});}
   else if(o.kind==='shield'){this.shield=5;this.emit('shield');}
   else if(o.kind==='heart'){if(this.hp<3)this.hp++;this.emit('heal');}
   else if(o.kind==='ramp'){this.jump(true);}
   else if(o.kind==='log'&&this.height>.35){this.score+=30;this.emit('clear');}
   else{this.hurt();if(this.state==='ended')break;}
  }
  this.objects=this.objects.filter(o=>o.z>this.distance-10);this.rows=this.rows.filter(o=>o.z>this.distance-12);this.generate();if(this.state==='playing'&&this.elapsed>=this.beach.duration)this.finish(true);
 }
 finish(won){if(this.state==='ended')return;this.state='ended';this.won=won;this.stars=won?(this.hp===3&&this.gold>=this.beach.goal?3:this.hp>=2?2:1):0;this.reward=Math.floor(this.gold*(won?1:.5))+(won?40:0);this.score+=won?Math.round(this.hp*100+this.gold):0;this.emit('end',{won,stars:this.stars,reward:this.reward});}
}
export function cleanSave(s){s=s&&typeof s==='object'?s:{};const bounded=(v,max)=>Number.isFinite(Number(v))?Math.max(0,Math.min(max,Math.floor(Number(v)))):0;const owned=['classic',...['sunset','starlight'].filter(k=>s.owned?.includes(k))];return {version:1,lang:s.lang==='en'?'en':'ar',hero:s.hero==='layali'?'layali':'layla',gold:bounded(s.gold,999999),stars:Array.from({length:6},(_,i)=>bounded(s.stars?.[i],3)),scores:Array.from({length:6},(_,i)=>bounded(s.scores?.[i],999999)),owned,styles:{layla:owned.includes(s.styles?.layla)?s.styles.layla:'classic',layali:owned.includes(s.styles?.layali)?s.styles.layali:'classic'},sound:s.sound!==false,motion:s.motion!==false,quality:['auto','low','high'].includes(s.quality)?s.quality:'auto'};}
export function unlocked(save,stage){return stage>=0&&stage<6&&(stage===0||save.stars.slice(0,stage).every(x=>x>0));}
export function buyStyle(save,id){const style=STYLES.find(s=>s.id===id);if(!style||save.owned.includes(id)||save.gold<style.price)return false;save.gold-=style.price;save.owned.push(id);return true;}
export function award(save,g){if(g.state!=='ended'||g.rewardApplied)return false;g.rewardApplied=true;save.gold+=g.reward;if(g.won){save.stars[g.stage]=Math.max(save.stars[g.stage],g.stars);save.scores[g.stage]=Math.max(save.scores[g.stage],g.score);}return true;}
