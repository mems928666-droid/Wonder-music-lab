"use strict";
function med(a){const b=a.slice().sort((a,b)=>a-b);return b.length?b[b.length>>1]:0}
function yin(x,rate,threshold){
 const lo=Math.max(2,Math.floor(rate/1250)),hi=Math.min(Math.floor(rate/65),x.length>>1),n=x.length-hi,d=new Float64Array(hi+1);let sum=0;
 for(let k=1;k<=hi;k++){let e=0;for(let j=0;j<n;j++){let q=x[j]-x[j+k];e+=q*q}sum+=e;d[k]=sum?e*k/sum:1}
 let k=-1;for(let i=lo;i<=hi;i++)if(d[i]<threshold){while(i<hi&&d[i+1]<d[i])i++;k=i;break}
 if(k<0){let best=threshold+.09;for(let i=lo;i<=hi;i++)if(d[i]<best){best=d[i];k=i}}
 if(k<0)return null;let lag=k;if(k>1&&k<hi){const a=d[k-1],b=d[k],c=d[k+1],den=a-2*b+c;if(Math.abs(den)>1e-9)lag+=Math.max(-.5,Math.min(.5,.5*(a-c)/den))}
 const p=69+12*Math.log2(rate/(lag*440));return p>=35&&p<=88?{p,conf:1-d[k]}:null
}
function transcribe(samples,sr,mode="detail",sens=80){
 const stride=Math.max(1,Math.round(sr/12000)),rate=sr/stride,x=new Float32Array(Math.ceil(samples.length/stride));let peak=0;
 for(let i=0;i<x.length;i++){let s=0;for(let j=0;j<stride;j++)s+=samples[i*stride+j]||0;x[i]=s/stride;peak=Math.max(peak,Math.abs(x[i]))}if(peak<.00005)return [];
 const hop=Math.max(1,Math.round(rate*.005)),short=Math.round(rate*.025),long=Math.round(rate*.046),floor=Math.max(.00015,peak*(.023-.00016*sens)),frames=[],len=samples.length/sr;
 function centered(i,w){const b=new Float32Array(w);for(let j=0;j<w;j++)b[j]=x[i+j-(w>>1)]||0;return b}
 for(let i=0;i<x.length;i+=hop){const half=Math.round(rate*.004),s=centered(i,2*half);let e=0,flux=0;for(let j=0;j<s.length;j++){e+=s[j]*s[j];if(j)flux+=(s[j]-s[j-1])**2}
 const rms=Math.sqrt(e/s.length),hf=Math.sqrt(flux/s.length);let f=null;if(rms>=floor){let a=yin(centered(i,short),rate,.17+sens*.001),b=(!a||a.p<49||a.conf<.74)?yin(centered(i,long),rate,.18+sens*.001):null;f=b&&(!a||a.conf<b.conf-.11||a.p<49)?b:a}frames.push({t:i/rate,rms,hf,p:f?.p??null,conf:f?.conf||0})}
 const step=hop/rate;
 // One-frame pitch glitches are removed, not whole short notes. Bridge only isolated unvoiced frames.
 for(let i=1;i<frames.length-1;i++){let a=frames[i-1],b=frames[i],c=frames[i+1];if(a.p!==null&&c.p!==null&&Math.abs(a.p-c.p)<.7&&b.rms>floor&&(b.p===null||Math.abs(b.p-(a.p+c.p)/2)>2)){b.p=(a.p+c.p)/2;b.conf=.5}}
 let last=-1;for(let i=3;i<frames.length-3;i++){const f=frames[i],pre=frames.slice(Math.max(0,i-7),i),post=frames.slice(i,i+4),low=Math.min(...pre.map(q=>q.rms)),high=Math.max(...post.map(q=>q.rms));const hfBase=med(pre.map(q=>q.hf/(q.rms+1e-6))),hfNow=f.hf/(f.rms+1e-6);
 if(f.t-last>.045&&f.rms>floor*3&&((low<high*.48&&f.rms>low*1.8&&f.rms>high*.52)||(hfNow>Math.max(.25,hfBase*1.85)&&f.rms>high*.58&&f.rms>low*1.18))){f.attack=true;last=f.t}}
 const out=[];let i=0;
 while(i<frames.length){if(frames[i].p===null){i++;continue}let j=i+1;while(j<frames.length&&frames[j].p!==null&&!frames[j].attack)j++;
 const vals=frames.slice(i,j).map(f=>f.p),mid=med(vals),range=Math.max(...vals)-Math.min(...vals),cross=vals.slice(1).reduce((s,p,k)=>s+((p-mid)*(vals[k]-mid)<0?1:0),0);
 function emit(k,q,p){const start=Math.max(0,frames[k].t-step/2),end=Math.min(len,frames[q-1].t+step/2);const a=frames.slice(k,q),rms=med(a.map(f=>f.rms));out.push({p,start,end,attack:!!frames[k].attack,bends:a.map(f=>f.p-p),conf:med(a.map(f=>f.conf)),v:Math.round(Math.max(40,Math.min(115,65+42*Math.sqrt(rms/(peak||1)))))})}
 if(mode!=="detail"&&vals.length*step>.26&&range<2.8&&cross>=3){emit(i,j,Math.round(mid));i=j;continue}
 let k=i;while(k<j){const p=Math.round(frames[k].p);let q=k+1;while(q<j&&Math.round(frames[q].p)===p)q++;emit(k,q,p);k=q}i=j}
 const min=mode==="detail"?.020+(100-sens)*.00022:.065+(100-sens)*.00035;
 // Short unstable fragments only; preserve quiet rests and independent same-pitch attacks.
 let a=out.slice();for(let j=1;j<a.length-1;j++){const l=a[j-1],n=a[j],r=a[j+1];if(n.end-n.start<min&&!n.attack&&l.p===r.p&&!r.attack&&n.start-l.end<.014&&r.start-n.end<.014){l.end=r.end;l.bends=[...l.bends,...n.bends.map(b=>b+n.p-l.p),...r.bends];a.splice(j,2);j=Math.max(0,j-2)}}
 if(mode==="clean")for(let j=1;j<a.length-1;j++){const l=a[j-1],n=a[j],r=a[j+1];if(n.end-n.start<.09&&!n.attack&&n.start-l.end<.02&&r.start-n.end<.02&&(n.p-l.p)*(r.p-n.p)>0){l.end=n.end;a.splice(j,1);j--}}
 const result=[];for(const n of a){if(n.end-n.start<min&&!(n.attack&&n.end-n.start>=.02))continue;const l=result[result.length-1];if(l&&l.p===n.p&&!n.attack&&n.start-l.end<=.012){l.end=n.end;l.bends.push(...n.bends)}else result.push(n)}
 return result;
}
function timing(notes,bpm,grid=0,strength=0,trim=false){
 const beat=60/bpm,step=beat*grid,sorted=notes.slice().sort((a,b)=>a.start-b.start),off=trim&&sorted.length?sorted[0].start:0;
 const out=sorted.map(n=>{let s=n.start-off,e=n.end-off,d=Math.max(.012,e-s);let t=step?s+(Math.round(s/step)*step-s)*strength:s;return {...n,start:Math.max(0,t),end:Math.max(0,t)+d}});
 // Do not merge notes at a quantized boundary; fall back towards original timing if necessary.
 for(let i=1;i<out.length;i++){if(out[i].start<=out[i-1].start+.008)out[i].start=out[i-1].start+Math.max(.009,(sorted[i].start-sorted[i-1].start)*.5);out[i].end=Math.max(out[i].start+.012,out[i].end)}
 for(let i=0;i<out.length-1;i++)out[i].end=Math.max(out[i].start+.008,Math.min(out[i].end,out[i+1].start));return out
}
self.WonderTiming={transcribe,timing};
