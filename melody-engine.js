"use strict";
function pitchFrame(x,rate,floor){
 let mean=0,e=0;for(const v of x)mean+=v;mean/=x.length;for(const v of x)e+=(v-mean)**2;if(Math.sqrt(e/x.length)<floor)return null;
 const lo=Math.floor(rate/1100),hi=Math.min(Math.floor(rate/60),Math.floor(x.length/2)),n=x.length-hi,d=new Float64Array(hi+1);let sum=0;
 for(let t=1;t<=hi;t++){let z=0;for(let j=0;j<n;j++){const a=x[j]-x[j+t];z+=a*a}sum+=z;d[t]=sum?z*t/sum:1}
 let k=-1;for(let t=lo;t<=hi;t++)if(d[t]<.16){while(t<hi&&d[t+1]<d[t])t++;k=t;break}
 if(k<0){let best=.26;for(let t=lo;t<=hi;t++)if(d[t]<best){best=d[t];k=t}}
 if(k<0)return null;let lag=k;if(k>1&&k<hi){let a=d[k-1],b=d[k],c=d[k+1],den=a-2*b+c;if(Math.abs(den)>1e-10)lag+=Math.max(-.5,Math.min(.5,.5*(a-c)/den))}
 const p=69+12*Math.log2(rate/lag/440);return p>=34&&p<=85?Math.round(p):null;
}
function extract(samples,sr){
 const stride=Math.max(1,Math.round(sr/10000)),rate=sr/stride,x=new Float32Array(Math.floor(samples.length/stride));let peak=0;
 for(let i=0;i<x.length;i++){let s=0;for(let j=0;j<stride;j++)s+=samples[i*stride+j];x[i]=s/stride;peak=Math.max(peak,Math.abs(x[i]))}
 if(peak<.0001)return [];
 const floor=Math.max(.0007,peak*.025),hop=Math.round(rate*.015),win=Math.round(rate*.065),frames=[];
 for(let i=0;i+win<=x.length;i+=hop)frames.push(pitchFrame(x.subarray(i,i+win),rate,floor));
 const smooth=frames.map((v,i)=>{if(v===null)return null;const near=frames.slice(Math.max(0,i-2),i+3).filter(a=>a!==null).sort((a,b)=>a-b);return near.length>=3?near[Math.floor(near.length/2)]:v});
 const out=[];let start=0,prev=null;for(let i=0;i<=smooth.length;i++){let p=smooth[i]??null;if(p!==prev){if(prev!==null&&(i-start)*hop/rate>=.075){const a=Math.max(0,start*hop/rate+win/rate/2),b=Math.min(samples.length/sr,i*hop/rate+win/rate/2);let last=out[out.length-1];if(last&&last.p===prev&&a-last.end<.045)last.end=b;else out.push({p:prev,start:a,end:b})}start=i;prev=p}}
 return out;
}
function keyRank(notes){
 const mod=n=>(n%12+12)%12,profiles=[[6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88],[6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17]],hist=Array(12).fill(0);notes.forEach(n=>hist[mod(n.p)]+=Math.max(0,n.end-n.start));const sum=hist.reduce((a,b)=>a+b,0)||1,out=[];
 for(let minor=0;minor<2;minor++)for(let root=0;root<12;root++){let score=hist.reduce((s,v,i)=>s+v*profiles[minor][mod(i-root)],0)/sum;if(notes.length&&mod(notes[notes.length-1].p-root)===0)score+=.22;out.push({root,minor,score})}return out.sort((a,b)=>b.score-a.score);
}
function quantize(notes,bpm,grid){
 const step=60/bpm*grid;
 return notes.map(n=>{let start=grid?Math.round(n.start/step)*step:n.start,end=grid?Math.round(n.end/step)*step:n.end;return {p:n.p,start,end:Math.max(start+(grid?step:.04),end)}}).sort((a,b)=>a.start-b.start).map((n,i,a)=>({...n,end:i+1<a.length&&a[i+1].start>n.start?Math.min(n.end,a[i+1].start):n.end}));
}
function harmony(notes,key,mood,bpm,beats,variant=0){
 const mod=n=>(n%12+12)%12,scale=key.minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11],names=['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'],cand=[];
 for(let i=0;i<7;i++){const r=key.root+scale[i],at=j=>scale[(i+j)%7]+12*Math.floor((i+j)/7)-scale[i],tri=[0,at(2),at(4)],q=tri[2]===6?'dim':tri[1]===3?'m':'',opts=[{a:tri,s:q,c:'tri'}];
 if(q!=='dim'){const seventh=at(6);if(seventh===10||seventh===11)opts.push({a:[...tri,seventh],s:q==='m'?(seventh===11?'m(maj7)':'m7'):(seventh===11?'maj7':'7'),c:'7'});
 if(at(1)===2){opts.push({a:[...tri,14],s:q+'add9',c:'9'});if((q==='m'&&seventh===10)||(!q&&seventh===11))opts.push({a:[...tri,seventh,14],s:q==='m'?'m9':'maj9',c:'9'});opts.push({a:[0,2,7],s:'sus2',c:'sus'})}
 if(at(3)===5)opts.push({a:[0,5,7],s:'sus4',c:'sus'})}
 for(const o of opts)cand.push({root:mod(r),degree:i,name:names[mod(r)]+o.s,pcs:o.a.map(n=>mod(r+n)),color:o.c,minor:q==='m',dim:q==='dim'});
 }
 const w={dream:{tri:-.4,'7':.6,'9':1.25,sus:.8},warm:{tri:.2,'7':.95,'9':.65,sus:.1},dark:{tri:.25,'7':.6,'9':.6,sus:.25},bright:{tri:1,'7':.25,'9':.4,sus:.2},float:{tri:-.6,'7':.2,'9':.8,sus:1.3},groove:{tri:.15,'7':1.2,'9':.8,sus:0}}[mood]||{};
 const span=60/bpm*beats,total=Math.max(...notes.map(n=>n.end),span),slots=Math.min(128,Math.ceil(total/span)),out=[];let prev=null;
 for(let j=0;j<slots;j++){let start=j*span,end=start+span,seg=notes.map(n=>({n,w:Math.max(0,Math.min(n.end,end)-Math.max(n.start,start))})).filter(a=>a.w>0),dur=seg.reduce((s,a)=>s+a.w,0)||1;
 const ranked=cand.map(c=>{let fit=0;for(const a of seg){let pc=mod(a.n.p);fit+=a.w*(c.pcs.includes(pc)?3:c.pcs.some(p=>mod(p-pc)===1||mod(pc-p)===1)?-1.3:.05)}let score=fit/dur+(w[c.color]||0)-(c.dim?.9:0);if(mood==='dark')score+=c.minor?.6:-.1;if(mood==='bright')score+=c.minor?-.15:.35;if(!j&&c.degree===0)score+=.45;if(prev){score+=c.pcs.filter(p=>prev.pcs.includes(p)).length*.14;if(c.name===prev.name)score-=.4}if(j===slots-1&&c.degree===0)score+=.35;score+=.16*Math.sin((c.root+1)*17+(j+1)*13+(variant+1)*31+c.name.length*7);return {c,score}}).sort((a,b)=>b.score-a.score);
 const c=ranked[variant&&((j+variant)%3!==0)?Math.min(variant,ranked.length-1):0].c;prev=c;
 const target=seg.length?seg.reduce((s,a)=>s+a.n.p*a.w,0)/dur:70,high=Math.max(55,Math.min(71,Math.floor(target)-3)),chord=c.pcs.map(pc=>high-mod(high-pc)).sort((a,b)=>a-b),bass=36+c.root;
 out.push({...c,start,end,chord,bass});
 }return out;
}
function midi(notes,bpm,chords,kind){
 const u16=n=>[(n>>8)&255,n&255],u32=n=>[(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255],str=s=>Array.from(s,c=>c.charCodeAt(0)),vlq=n=>{n=Math.max(0,Math.round(n));const a=[n&127];while((n>>=7)>0)a.unshift((n&127)|128);return a},tick=s=>Math.max(0,Math.round(s*bpm/60*480));
 function track(name,arr,channel){const ev=[];for(const n of arr){const a=tick(n.start),b=Math.max(a+1,tick(n.end)),p=Math.max(0,Math.min(127,Math.round(n.p)));ev.push({t:a,off:1,b:[0x90|channel,p,n.v||86]},{t:b,off:0,b:[0x80|channel,p,0]})}ev.sort((a,b)=>a.t-b.t||a.off-b.off);let body=[0,255,3,...vlq(name.length),...str(name)],last=0;for(const e of ev){body.push(...vlq(e.t-last),...e.b);last=e.t}body.push(0,255,47,0);return [...str("MTrk"),...u32(body.length),...body]}
 const tempo=Math.round(60000000/bpm),meta=[0,255,81,3,(tempo>>16)&255,(tempo>>8)&255,tempo&255,0,255,88,4,4,2,24,8,0,255,47,0],tracks=[[...str("MTrk"),...u32(meta.length),...meta]];
 if(kind==='melody'||kind==='all')tracks.push(track("Melody",notes,0));
 if(kind==='chords'||kind==='all')tracks.push(track("Chords",chords.flatMap(c=>c.chord.map(p=>({p,start:c.start,end:c.end,v:72}))),1));
 if(kind==='bass'||kind==='all')tracks.push(track("Bass",chords.map(c=>({p:c.bass,start:c.start,end:c.end,v:85})),2));
 return new Uint8Array([...str("MThd"),...u32(6),...u16(1),...u16(tracks.length),...u16(480),...tracks.flat()]);
}
self.WonderMelody={extract,keyRank,quantize,harmony,midi};
