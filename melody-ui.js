"use strict";
(()=>{
const $=id=>document.getElementById(id),E=window.WonderMelody,V=window.WonderVocal,pcs=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"],name=p=>pcs[(p%12+12)%12]+(Math.floor(p/12)-1),bpm=()=>Math.max(40,Math.min(220,Number($("bpm").value)||100));
const moods=[["dream","梦幻 / 怀旧","maj7、add9、maj9"],["warm","温暖 / 治愈","柔和七和弦"],["dark","孤独 / 夜晚","小调色彩、延伸音"],["bright","青春 / 明亮","三和弦、开放色彩"],["float","空灵 / 悬浮","sus、add9"],["groove","慵懒 / Groove","m7、maj7、9"]];
let mood="dream",raw=[],notes=[],chords=[],lead=[],audioBlob=null,audioURL=null,rec=null,stream=null,recTimer=null,worker=null,busy=false,ctx=null,voices=[],generation=0;
const status=(s,error=false)=>{$("status").textContent=s;$("status").classList.toggle("error",error)};
const stop=()=>{generation++;voices.forEach(o=>{try{o.stop()}catch{}});voices=[]};
const currentKey=()=>({root:+$("key").value%12,minor:+$("key").value>=12?1:0});
for(let minor=0;minor<2;minor++)for(let root=0;root<12;root++)$("key").add(new Option(pcs[root]+(minor?" 小调":" 大调"),minor*12+root));
for(const [id,title,desc] of moods){const b=document.createElement("button");b.type="button";b.dataset.mood=id;const t=document.createElement("strong"),s=document.createElement("small");t.textContent=title;s.textContent=desc;b.append(t,s);b.classList.toggle("active",id===mood);b.onclick=()=>{mood=id;document.querySelectorAll("[data-mood]").forEach(el=>el.classList.toggle("active",el.dataset.mood===mood));generate()};$("moods").append(b)}
function setBusy(v){busy=v;["vocalMode","sensitivity","vocalEngine"].forEach(id=>$(id).disabled=v||!!rec);$("record").disabled=v||!!rec;$("upload").disabled=v||!!rec;$("demo").disabled=v||!!rec;$("analyze").disabled=v||!!rec||!audioBlob}
function setAudio(blob){if(audioURL)URL.revokeObjectURL(audioURL);audioBlob=blob;audioURL=URL.createObjectURL(blob);$("audio").src=audioURL;$("audio").hidden=false}
function getCtx(){ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();return ctx}
function suggest(){if(!notes.length)return;const a=E.keyRank(V.skeleton(notes,bpm()));$("key").value=String(a[0].root+12*a[0].minor);$("keyHint").textContent="候选调性："+a.slice(0,3).map(k=>pcs[k.root]+(k.minor?" 小调":" 大调")).join(" / ")+"。短旋律可能无法唯一确定调性。"}
function restore(){if(!raw.length)return;const offset=$("trim").checked?raw[0].start:0;const shifted=raw.map(n=>({...n,start:Math.max(0,n.start-offset),end:n.end-offset})).sort((a,b)=>a.start-b.start);notes=E.quantize(shifted,bpm(),+$("grid").value).map((n,i)=>({...shifted[i],...n}));suggest();renderNotes();generate()}
function draw(){
 const can=$("roll"),w=Math.max(280,can.clientWidth||720),h=250,dpr=Math.min(2,window.devicePixelRatio||1);can.width=Math.round(w*dpr);can.height=Math.round(h*dpr);const g=can.getContext("2d");g.scale(dpr,dpr);g.fillStyle="#151916";g.fillRect(0,0,w,h);
 if(!notes.length)return;const all=[...notes,...chords.flatMap(c=>[...c.chord,c.bass].map(p=>({p,start:c.start,end:c.end})))],low=Math.min(...all.map(n=>n.p))-1,high=Math.max(...all.map(n=>n.p))+1,range=high-low+1,total=Math.max(60/bpm()*4,...all.map(n=>n.end)),left=38,usable=w-left-8,top=20,ph=(h-top-8)/range,x=t=>left+t/total*usable,y=p=>top+(high-p)*ph;
 g.font="10px system-ui";g.textAlign="right";for(let p=low;p<=high;p++){g.fillStyle=p%12===0?"#2b362d":p%12===7?"#202b24":"#1a211c";g.fillRect(left,y(p),usable,ph);if(p%12===0){g.fillStyle="#a6b6aa";g.fillText(name(p),left-4,y(p)+Math.max(8,ph*.8))}}
 const beat=60/bpm();g.textAlign="left";for(let t=0,i=0;t<total+.001;t+=beat,i++){g.strokeStyle=i%4===0?"#58664f":"#29362c";g.beginPath();g.moveTo(x(t),top);g.lineTo(x(t),h-8);g.stroke();if(i%4===0){g.fillStyle="#a6b6aa";g.fillText(String(i/4+1),x(t)+3,13)}}
 function rect(n,c){g.fillStyle=c;g.fillRect(x(n.start),y(n.p)+1,Math.max(2,x(n.end)-x(n.start)-1),Math.max(2,ph-2))}
 chords.forEach(c=>{c.chord.forEach(p=>rect({p,start:c.start,end:c.end},"#70978d"));rect({p:c.bass,start:c.start,end:c.end},"#d1a777")});notes.forEach(n=>rect(n,"#cce4a3"));
}
function renderNotes(){
 $("noteCount").textContent=notes.length+" 个音符";const rows=$("noteRows");rows.replaceChildren();
 notes.forEach((n,i)=>{const tr=document.createElement("tr"),td1=document.createElement("td"),td2=document.createElement("td"),td3=document.createElement("td"),td4=document.createElement("td"),sel=document.createElement("select");
 for(let p=24;p<=96;p++)sel.add(new Option(name(p),p));sel.value=n.p;sel.onchange=()=>{n.p=+sel.value;delete n.bends;generate()};td1.append(sel);
 const number=(val,min,change)=>{const a=document.createElement("input");a.type="number";a.min=min;a.max="660";a.step=".125";a.value=String(Math.round(val*1000)/1000);a.onchange=()=>{const v=+a.value;if(Number.isFinite(v)&&v>=min&&v<=660){change(v);generate()}else renderNotes()};return a};
 td2.append(number(n.start*bpm()/60,0,v=>{const d=n.end-n.start;n.start=v*60/bpm();n.end=n.start+d;renderNotes()}));td3.append(number((n.end-n.start)*bpm()/60,.03125,v=>{n.end=n.start+v*60/bpm()}));
 const del=document.createElement("button");del.textContent="删除";del.onclick=()=>{notes.splice(i,1);renderNotes();generate()};td4.append(del);tr.append(td1,td2,td3,td4);rows.append(tr)});
}
function generate(){
 stop();notes.sort((a,b)=>a.start-b.start);lead=V.skeleton(notes,bpm());$("skeletonCount").textContent="和声使用旋律骨架："+lead.length+" 个关键音";chords=notes.length?E.harmony(lead.length?lead:notes,currentKey(),mood,bpm(),+$("span").value,+$("variant").value):[];$("chordCards").replaceChildren();chords.forEach((c,i)=>{const d=document.createElement("div");d.className="chord";const a=document.createElement("small"),b=document.createElement("strong"),s=document.createElement("small"),t=document.createElement("small");a.textContent="第 "+(i+1)+" 段";b.textContent=c.name;s.textContent=c.chord.map(name).join(" · ");t.textContent="Bass "+name(c.bass);d.append(a,b,s,t);$("chordCards").append(d)});$("play").disabled=!notes.length;document.querySelectorAll("[data-export]").forEach(b=>b.disabled=!notes.length);draw();
}
function applyResult(n){raw=n;if(!n.length){notes=[];chords=[];$("result").hidden=true;status("没有找到稳定的音高。试试清晰的单音哼唱、减少噪音或上传干声。",true);return}$("result").hidden=false;restore();status("识别完成："+n.length+" 个音符。请试听并检查识别结果。")}
async function analyze(blob){
 if(busy)return;setBusy(true);stop();status("正在解码音频…");
 try{const ab=await blob.arrayBuffer(),buf=await getCtx().decodeAudioData(ab);const len=Math.min(buf.length,Math.floor(buf.sampleRate*45)),x=new Float32Array(len);for(let j=0;j<buf.numberOfChannels;j++){let ch=buf.getChannelData(j);for(let i=0;i<len;i++)x[i]+=ch[i]/buf.numberOfChannels}
 status("正在识别单音音高、起音与演唱细节…");
 const mode=$("vocalMode").value,sensitivity=+$("sensitivity").value,engine=$("vocalEngine").value;
 const run=(selected)=>new Promise((resolve,reject)=>{let timeout;const finish=(err,data)=>{clearTimeout(timeout);if(worker){worker.terminate();worker=null}if(err)reject(err);else resolve(data)};try{worker=new Worker("vocal-worker.js?v=2",{type:"module"});timeout=setTimeout(()=>finish(Error("识别超时")),selected==="auto"?90000:45000);worker.onmessage=e=>{if(e.data.progress){status(e.data.progress);return}if(e.data.error)finish(Error(e.data.error));else finish(null,e.data)};worker.onerror=e=>finish(Error(e.message||"分析进程失败"));const copy=x.slice();worker.postMessage({x:copy,rate:buf.sampleRate,mode,sensitivity,engine:selected},[copy.buffer])}catch(e){finish(e)}});
 let r;try{r=await run(engine)}catch(err){if(engine==="local")throw err;status("模型加载失败，切换本地识别…");r=await run("local");r.fallback=err.message}
 applyResult(r.notes);if(r.notes.length)status((buf.duration>45?"已分析前45秒 · ":"")+r.engine+" · "+r.notes.length+" 个音符"+(r.fallback?"（模型未成功加载，已用本地算法）":"")+"。请试听检查。");
 }catch(e){status("无法识别此音频："+(e.message||"请尝试 WAV 格式"),true)}finally{if(worker){worker.terminate();worker=null}setBusy(false)}
}
$("record").onclick=async()=>{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){status("浏览器不支持录音，请上传 WAV 干声。",true);return}try{
 stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:false,noiseSuppression:false,autoGainControl:false}});const chunks=[];rec=new MediaRecorder(stream);rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};rec.onstop=()=>{clearTimeout(recTimer);const blob=new Blob(chunks,{type:rec.mimeType||"audio/webm"});stream.getTracks().forEach(t=>t.stop());rec=null;stream=null;$("finish").disabled=true;setBusy(false);setAudio(blob);analyze(blob)};rec.start();$("finish").disabled=false;setBusy(false);status("正在录音，请哼唱单音旋律（最多45秒）。");recTimer=setTimeout(()=>{if(rec&&rec.state==="recording")rec.stop()},45000);
 }catch(e){if(stream)stream.getTracks().forEach(t=>t.stop());rec=null;stream=null;setBusy(false);status("无法使用麦克风："+(e.message||"请检查浏览器权限")+"。也可以上传音频。",true)}};
$("finish").onclick=()=>{if(rec?.state==="recording")rec.stop();$("finish").disabled=true};
$("upload").onchange=()=>{const f=$("upload").files[0];if(!f)return;if(f.size>50*1024*1024){status("文件过大，请上传小于50MB的短干声。",true);return}setAudio(f);analyze(f);$("upload").value=""};
$("analyze").onclick=()=>{if(audioBlob)analyze(audioBlob)};
$("demo").onclick=()=>{stop();$("audio").hidden=true;const beat=60/bpm(),n=[60,64,67,69,67,64,62,64,65,69,67,64,62,60].map((p,i)=>({p,start:i*beat,end:(i+.85)*beat}));applyResult(n);status("已加载原创合成测试音符，不需要麦克风。")};
$("autoKey").onclick=()=>{suggest();generate()};$("restore").onclick=restore;$("add").onclick=()=>{const t=notes.length?Math.max(...notes.map(n=>n.end)):0;notes.push({p:60,start:t,end:t+60/bpm()});renderNotes();generate()};
$("bpm").onchange=()=>{$("bpm").value=bpm();renderNotes();generate()};$("grid").onchange=$("trim").onchange=()=>{if(raw.length&&confirm("重新量化会重置手动修改的音符，继续？"))restore()};$("key").onchange=$("span").onchange=$("variant").onchange=$("regen").onclick=generate;
function playNote(p,start,end,volume,shape){const o=ctx.createOscillator(),g=ctx.createGain();o.type=shape;o.frequency.value=440*Math.pow(2,(p-69)/12);g.gain.setValueAtTime(.00001,start);g.gain.linearRampToValueAtTime(volume,start+.015);g.gain.setValueAtTime(volume*.75,Math.max(start+.016,end-.035));g.gain.linearRampToValueAtTime(.00001,end+.015);o.connect(g);g.connect(ctx.destination);o.start(start);o.stop(end+.02);voices.push(o)}
$("play").onclick=async()=>{stop();$("audio").pause();const c=getCtx(),id=generation;try{await c.resume();if(id!==generation)return;const t=c.currentTime+.06;if($("pm").checked)notes.forEach(n=>playNote(n.p,t+n.start,t+Math.max(n.start+.03,n.end),.1,"triangle"));if($("pc").checked)chords.forEach(c=>c.chord.forEach(p=>playNote(p,t+c.start,t+c.end,.034,"sine")));if($("pb").checked)chords.forEach(c=>playNote(c.bass,t+c.start,t+c.end,.1,"sine"))}catch(e){status("播放失败："+e.message,true)}};
$("stop").onclick=()=>{stop();$("audio").pause()};
document.querySelectorAll("[data-export]").forEach(b=>b.onclick=()=>{try{const kind=b.dataset.export,bytes=kind==="expression"?V.expressiveMidi(notes,bpm()):kind==="lead"?E.midi(lead,bpm(),[],"melody"):E.midi(notes,bpm(),chords,kind),url=URL.createObjectURL(new Blob([bytes],{type:"audio/midi"})),a=document.createElement("a");a.href=url;a.download="Wonder-"+kind+"-"+bpm()+"bpm.mid";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)}catch(e){status("导出失败："+e.message,true)}});
$("sensitivity").oninput=()=>{$("sensitivityValue").textContent=$("sensitivity").value+"%"};
$("vocalMode").onchange=()=>{const descriptions={clean:"过滤短暂颤音与过渡音，保留旋律主干。",detail:"尽量保留短音和快速转音；可能产生更多碎音。",express:"保留识别到的连续音高变化，可导出 Pitch Bend MIDI。"};$("modeHint").textContent=descriptions[$("vocalMode").value];if(audioBlob)status("模式已切换，点击重新识别音频应用。")};
$("vocalEngine").onchange=()=>{if(audioBlob)status("识别引擎已切换，点击重新识别音频应用。")};
window.addEventListener("resize",draw);window.addEventListener("pagehide",()=>{stop();if(rec?.state==="recording"){rec.onstop=null;rec.stop()}if(stream)stream.getTracks().forEach(t=>t.stop());if(worker)worker.terminate()});setBusy(false);
})();
