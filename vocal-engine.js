"use strict";
function median(a){const v=a.slice().sort((a,b)=>a-b);return v.length?v[Math.floor(v.length/2)]:0}
function mono(events){
 const sorted=events.filter(n=>Number.isFinite(n.p)&&n.end>n.start).map(n=>({...n})).sort((a,b)=>a.start-b.start||b.conf-a.conf);
 const out=[];for(const n of sorted){const last=out[out.length-1];if(last&&n.start<last.end){const overlap=Math.min(n.end,last.end)-n.start;if(overlap>0&&overlap/Math.min(n.end-n.start,last.end-last.start)>.65){if((n.conf||.5)*(n.end-n.start)>(last.conf||.5)*(last.end-last.start)*1.1)out.pop();else continue}else{if(n.start-last.start<.045)continue;last.end=n.start}}out.push(n)}return out.filter(n=>n.end-n.start>=.025)
}
function cleanNotes(events,mode="clean",sensitivity=65){
 const detail=mode==="detail",min=detail?.042:.085+(100-sensitivity)*.0006;
 let a=mono(events).map(n=>({...n,bends:n.bends?.slice()}));
 if(!detail){
  // A–B–A near-semitone excursions and very short passing notes; repeated attacks are protected.
  for(let i=1;i<a.length-1;i++){let l=a[i-1],m=a[i],r=a[i+1];if(l.p===r.p&&Math.abs(m.p-l.p)<=2&&!m.attack&&!r.attack&&m.end-m.start<.22&&m.start-l.end<.065&&r.start-m.end<.065){const end=r.end;const combine=[l,m,r].flatMap(n=>(n.bends?.length?n.bends:[0]).map(v=>v+n.p-l.p));l.end=end;l.bends=combine;a.splice(i,2);i=Math.max(0,i-2)}}
  for(let i=1;i<a.length-1;i++){const l=a[i-1],m=a[i],r=a[i+1];if(m.end-m.start<.11&&!m.attack&&m.start-l.end<.045&&r.start-m.end<.045&&(m.p-l.p)*(r.p-m.p)>0){l.end=m.end;a.splice(i,1);i--}}
 }
 let out=[];for(const n of a){const l=out[out.length-1];if(l&&l.p===n.p&&!n.attack&&n.start-l.end>=-.001&&n.start-l.end<.055){l.end=n.end;l.bends=[...(l.bends||[0]),...(n.bends||[0])];continue}if(n.end-n.start>=min||n.attack&&n.end-n.start>=.045)out.push(n)}
 return out.length?out:a.filter(n=>n.end-n.start>=.035)
}
function estimate(x,rate){
 const low=Math.floor(rate/1250),high=Math.min(Math.floor(rate/65),Math.floor(x.length/2)),len=x.length-high,d=new Float64Array(high+1);let sum=0;
 for(let t=1;t<=high;t++){let e=0;for(let j=0;j<len;j++){const z=x[j]-x[j+t];e+=z*z}sum+=e;d[t]=sum?e*t/sum:1}
 let k=-1;for(let t=low;t<=high;t++)if(d[t]<.18){while(t<high&&d[t+1]<d[t])t++;k=t;break}
 if(k<0){let best=.25;for(let t=low;t<=high;t++)if(d[t]<best){best=d[t];k=t}}
 if(k<0)return null;let lag=k;if(k>1&&k<high){const a=d[k-1],b=d[k],c=d[k+1],den=a-2*b+c;if(Math.abs(den)>1e-10)lag+=Math.max(-.5,Math.min(.5,.5*(a-c)/den))}
 const p=69+12*Math.log2(rate/lag/440);return p>=32&&p<=88?p:null
}
function vocalLocal(samples,sr,mode="clean",sensitivity=65){
 const stride=Math.max(1,Math.round(sr/10000)),rate=sr/stride,x=new Float32Array(Math.floor(samples.length/stride));let peak=0;
 for(let i=0;i<x.length;i++){let z=0;for(let j=0;j<stride;j++)z+=samples[i*stride+j];x[i]=z/stride;peak=Math.max(peak,Math.abs(x[i]))}if(peak<.0001)return [];
 const hop=Math.round(rate*.01),win=Math.round(rate*.045),floor=Math.max(.0005,peak*.018),frames=[];
 for(let i=0;i+win<=x.length;i+=hop){const center=i+Math.floor(win/2),half=Math.floor(hop*.7);let e=0;for(let j=center-half;j<center+half;j++)e+=x[j]**2;const rms=Math.sqrt(e/(2*half));frames.push({t:center/rate,rms,p:rms>=floor?estimate(x.subarray(i,i+win),rate):null})}
 // Independent attack signal: a local dip followed by a substantial rise.
 let lastAttack=-1;for(let i=4;i<frames.length-3;i++){const f=frames[i],before=Math.min(...frames.slice(i-4,i).map(v=>v.rms)),after=Math.max(...frames.slice(i,i+3).map(v=>v.rms));if(f.t-lastAttack>.075&&before<after*(.38+sensitivity*.002)&&after>floor*4&&f.rms>before*1.6&&f.rms>after*.55){f.attack=true;lastAttack=f.t}}
 const sm=frames.map((f,i)=>{if(f.p===null)return null;let near=frames.slice(Math.max(0,i-(mode==="detail"?1:2)),i+(mode==="detail"?2:3)).filter(v=>v.p!==null).map(v=>v.p);return median(near)});
 // Continuous pitch islands; recognize periodic vibrato across adjacent semitone buckets.
 const events=[];let i=0;while(i<frames.length){if(sm[i]===null){i++;continue}let j=i+1;while(j<frames.length&&sm[j]!==null&&!frames[j].attack)j++;
 const vals=sm.slice(i,j),med=median(vals),cross=vals.slice(1).reduce((s,p,k)=>s+((p-med)*(vals[k]-med)<0?1:0),0),spread=Math.max(...vals)-Math.min(...vals);
 if(mode!=="detail"&&vals.length>=24&&spread<=2.8&&cross>=Math.max(3,Math.floor(vals.length*.035))){const p=Math.round(med);events.push({p,start:Math.max(0,frames[i].t-.015),end:Math.min(samples.length/sr,frames[j-1].t+.015),attack:!!frames[i].attack,bends:vals.map(v=>v-p),conf:.8});i=j;continue}
 let k=i;while(k<j){const p=Math.round(sm[k]);let q=k+1;while(q<j&&Math.round(sm[q])===p)q++;const start=Math.max(0,frames[k].t-.005),end=Math.min(samples.length/sr,frames[q-1].t+.005);events.push({p,start,end,attack:k===i&&!!frames[k].attack,bends:sm.slice(k,q).map(v=>v-p),conf:.8});k=q}i=j}
 return cleanNotes(events,mode,sensitivity)
}
function skeleton(notes,bpm){
 let a=cleanNotes(notes,"clean",35).map(n=>({p:n.p,start:n.start,end:n.end,attack:n.attack}));
 const min=Math.min(.17,60/bpm*.25);const strong=a.filter(n=>n.end-n.start>=min||Math.abs(n.start/(60/bpm)-Math.round(n.start/(60/bpm)))<.09);
 return strong.length?strong:a;
}
function expressiveMidi(notes,bpm){
 const u16=n=>[(n>>8)&255,n&255],u32=n=>[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255],str=s=>Array.from(s,c=>c.charCodeAt(0)),vlq=n=>{n=Math.max(0,Math.round(n));const a=[n&127];while((n>>=7)>0)a.unshift((n&127)|128);return a},tick=s=>Math.max(0,Math.round(s*bpm/60*480));
 const events=[],add=(t,order,b)=>events.push({t,order,b}),bend=(t,v,order)=>{const n=Math.max(0,Math.min(16383,Math.round(8192+8192*v/2)));add(t,order,[224,n&127,(n>>7)&127])};
 // RPN 0,0 = ±2 semitone pitch bend sensitivity, then null RPN.
 for(const [i,pair] of [[101,0],[100,0],[6,2],[38,0],[101,127],[100,127]].entries())add(0,-20+i,[176,...pair]);
 for(const n of mono(notes)){const a=tick(n.start),b=Math.max(a+1,tick(n.end)),p=Math.max(0,Math.min(127,Math.round(n.p))),arr=n.bends||[];bend(a,arr[0]||0,2);add(a,3,[144,p,n.v||86]);for(let i=1;i<arr.length;i++){const t=Math.min(b-1,a+Math.round((b-a)*i/arr.length));bend(t,arr[i],4)}add(b,0,[128,p,0]);bend(b,0,1)}
 events.sort((a,b)=>a.t-b.t||a.order-b.order);let body=[0,255,3,10,...str("Expression")],last=0;for(const e of events){body.push(...vlq(e.t-last),...e.b);last=e.t}body.push(0,255,47,0);const tempo=Math.round(60000000/bpm),meta=[0,255,81,3,(tempo>>16)&255,(tempo>>8)&255,tempo&255,0,255,47,0];
 return new Uint8Array([...str("MThd"),...u32(6),...u16(1),...u16(2),...u16(480),...str("MTrk"),...u32(meta.length),...meta,...str("MTrk"),...u32(body.length),...body])
}
self.WonderVocal={mono,cleanNotes,vocalLocal,skeleton,expressiveMidi};
