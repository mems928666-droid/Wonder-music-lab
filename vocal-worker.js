import "./vocal-engine.js?v=2";
import "./vocal-timing.js?v=1";
const T=self.WonderTiming;
const V=self.WonderVocal;
const moduleURL="https://esm.sh/@spotify/basic-pitch@1.0.1?bundle";
const modelURL="https://cdn.jsdelivr.net/npm/@spotify/basic-pitch@1.0.1/model/model.json";
const progress=(message)=>self.postMessage({progress:message});
function resample(x,rate){if(rate===22050)return x;const n=Math.floor(x.length*22050/rate),out=new Float32Array(n);for(let i=0;i<n;i++){const j=i*rate/22050,k=Math.floor(j),f=j-k;out[i]=(x[k]||0)*(1-f)+(x[Math.min(x.length-1,k+1)]||0)*f}return out}
async function basic(x,rate,mode,sensitivity){
 progress("正在加载免费 Basic Pitch 模型（首次需要网络）…");
 const lib=await Promise.race([import(moduleURL),new Promise((_,reject)=>setTimeout(()=>reject(Error("模型组件加载超时")),25000))]);
 const {BasicPitch,outputToNotesPoly,addPitchBendsToNoteEvents,noteFramesToTime}=lib;
 if(!BasicPitch||!outputToNotesPoly||!addPitchBendsToNoteEvents||!noteFramesToTime)throw Error("模型接口不兼容");
 const model=new BasicPitch(modelURL);await Promise.race([model.model,new Promise((_,reject)=>setTimeout(()=>reject(Error("模型权重加载超时")),30000))]);
 try{
  const frames=[],onsets=[],contours=[];await model.evaluateModel(resample(x,rate),(f,o,c)=>{frames.push(...f);onsets.push(...o);contours.push(...c)},p=>progress("Basic Pitch 本地推理："+Math.round(p*100)+"%"));
  if(!frames.length)return [];
  const threshold=.56-sensitivity*.0032,detail=mode==="detail";
  const onsetCopy=onsets.map(a=>a.slice());
  const ev=outputToNotesPoly(frames,onsets,threshold,Math.max(.14,threshold-.055),detail?2:4,true,1250,65,true,detail?4:7);
  const withBends=addPitchBendsToNoteEvents(contours,ev),timed=noteFramesToTime(withBends);
  const duration=x.length/rate;
  const raw=timed.map((n,i)=>{const e=withBends[i],k=e.pitchMidi-21,frame=e.startFrame;const onset=Math.max(0,...onsetCopy.slice(Math.max(0,frame-2),frame+3).map(a=>a[k]||0));return {p:n.pitchMidi,start:Math.max(0,n.startTimeSeconds),end:Math.min(duration,n.startTimeSeconds+n.durationSeconds),conf:n.amplitude,attack:onset>Math.max(.62,threshold+.16),bends:(n.pitchBends||[]).map(b=>b/3)}}).filter(n=>n.end>n.start);
  return V.cleanNotes(raw,mode,sensitivity);
 }finally{try{(await model.model).dispose()}catch{}}
}
self.onmessage=async e=>{
 const {x,rate,mode="detail",sensitivity=85,engine="auto"}=e.data;
 try{
  if(engine!=="local"){try{const notes=await basic(x,rate,mode,sensitivity);if(notes.length){self.postMessage({notes,engine:"Basic Pitch + 人声后处理"});return}throw Error("模型未找到稳定音符")}catch(err){progress("Basic Pitch 不可用，正在切换本地音高 / 起音算法…");const notes=T.transcribe(x,rate,mode,sensitivity);self.postMessage({notes,engine:"高精度本地算法（模型备用）",fallback:String(err.message||err)});return}}
  progress("正在分析音高、起音及滑音…");self.postMessage({notes:T.transcribe(x,rate,mode,sensitivity),engine:"高精度本地算法"});
 }catch(err){self.postMessage({error:err.message||String(err)})}
};
