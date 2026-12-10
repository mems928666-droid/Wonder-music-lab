"use strict";
function arrange(notes,key,mood,bpm,beats,variant=0,opts={}){
 const mod=n=>(n%12+12)%12, names=["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"],root=mod(key.root),scale=key.minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11],diatonic=new Set(scale.map(n=>mod(root+n))),risk=Math.max(0,Math.min(1,(opts.risk??50)/100)),beat=60/bpm,span=beat*beats;
 const style=opts.style||"alt",styles={alt:{tri:-.8,sev:.4,nine:1.1,sus:.15,other:.5},dream:{tri:-1,sev:.2,nine:1,sus:.85,other:.65},experimental:{tri:-.65,sev:.15,nine:.6,sus:.8,other:1.2},nostalgic:{tri:-.15,sev:.65,nine:.7,sus:0,other:.55},ukg:{tri:-.45,sev:.65,nine:.85,sus:.45,other:.2},hyper:{tri:.1,sev:.25,nine:.9,sus:.65,other:.65},minimal:{tri:.9,sev:.1,nine:-.4,sus:.7,other:-.4}},styleW=styles[style]||styles.alt;
 const moodW={dream:{tri:-.3,nine:.45,sus:.4,sev:.15},warm:{sev:.4,nine:.25},dark:{sev:.25,other:.35},bright:{tri:.35,nine:.2},float:{sus:.9,nine:.4},groove:{sev:.4,nine:.4}}[mood]||{};
 const defs=[["",[0,4,7],"tri"],["m",[0,3,7],"tri"],["dim",[0,3,6],"tri"],["maj7",[0,4,7,11],"sev"],["m7",[0,3,7,10],"sev"],["7",[0,4,7,10],"sev"],["add9",[0,4,7,14],"nine"],["madd9",[0,3,7,14],"nine"],["maj9",[0,4,7,11,14],"nine"],["m9",[0,3,7,10,14],"nine"],["6/9",[0,4,7,9,14],"other"],["m6/9",[0,3,7,9,14],"other"],["sus2",[0,2,7],"sus"],["7sus4",[0,5,7,10],"sus"],["sus4",[0,5,7],"sus"],["m11",[0,3,7,10,14,17],"other"],["maj7#11",[0,4,7,11,18],"other"],["7b9",[0,4,7,10,13],"other"],["m7b5",[0,3,6,10],"sev"],["m(maj7)",[0,3,7,11],"other"]];
 const bank=[];for(let r=0;r<12;r++){for(const [suffix,ints,type] of defs){const pcs=ints.map(i=>mod(r+i)),outside=pcs.filter(p=>!diatonic.has(p)).length;if(outside>(risk<.25?0:risk<.65?1:2))continue;if(!diatonic.has(r)&&risk<.5)continue;if(type==="other"&&risk<.18)continue;const degree=mod(r-root);bank.push({root:r,pcs,ints,suffix,type,outside,name:names[r]+suffix,degree})}}
 if(!notes.length||!bank.length)return [];
 const end=Math.max(...notes.map(n=>n.end)),count=Math.min(256,Math.max(1,Math.ceil(end/span))),segments=Array.from({length:count},(_,i)=>{const start=i*span,stop=start+span;const entries=notes.map(n=>({p:n.p,w:Math.max(0,Math.min(stop,n.end)-Math.max(start,n.start))*(n.end-n.start>.15?1.35:.75)*(Math.abs(n.start/beat-Math.round(n.start/beat))<.12?1.15:1)})).filter(n=>n.w>0);return {start,end:stop,entries,total:entries.reduce((s,n)=>s+n.w,0),target:entries.length?entries.reduce((s,n)=>s+n.w*n.p,0)/entries.reduce((s,n)=>s+n.w,0):68}});
 function score(c,s,i){let fit=0,hit=0;for(const n of s.entries){const pc=mod(n.p),member=c.pcs.includes(pc),near=c.pcs.some(p=>[1,11].includes(mod(p-pc)));fit+=n.w*(member?2.7:near?-1.8:.05);if(member)hit+=n.w}const coverage=s.total?hit/s.total:1;
 let a=(s.total?fit/s.total:0)+(styleW[c.type]||0)+(moodW[c.type]||0)-c.outside*(1.4-risk*1.35)-(c.suffix==="dim"?.8:0);
 if(mood==="dark"&&c.suffix.startsWith("m"))a+=.26;if(mood==="bright"&&!c.suffix.startsWith("m"))a+=.22;
 if(i===0&&c.degree===0)a+=.38;if(i===count-1&&c.degree===0)a+=style==="minimal"?.5:.17;
 if(style==="experimental"&&c.outside)a+=risk*.55;if(style==="nostalgic"&&c.outside)a+=risk*.35;
 a+=.025*Math.sin((i+1)*17+(c.root+1)*23+c.suffix.length*11);
 return {score:a,coverage};
 }
 function transition(a,b,i){if(!a)return 0;const d=mod(b.root-a.root),common=b.pcs.filter(p=>a.pcs.includes(p)).length;let s=.13*common;
 if(a.root===b.root)s-=style==="minimal"?.05:.63;if(a.name===b.name)s-=style==="minimal"?.07:.65;
 if([5,7].includes(d))s+=style==="alt"||style==="ukg"?.28:.12;
 if([1,2,10,11].includes(d))s+=style==="dream"||style==="nostalgic"?.30:.12;
 if([3,4,8,9].includes(d))s+=risk*(style==="experimental"||style==="hyper"?.55:.2);
 if(i%4===3&&b.degree===0&&style!=="experimental")s+=.16;
 return s}
 let paths=[{seq:[],score:0}];for(let i=0;i<count;i++){const seg=segments[i],choices=bank.map(c=>({...score(c,seg,i),c})).sort((a,b)=>b.score-a.score).slice(0,26),next=[];
 for(const path of paths){const prev=path.seq[path.seq.length-1]?.c;for(const a of choices){const seq=[...path.seq,a],sameRoot=path.seq.length>=2&&prev?.root===a.c.root&&path.seq[path.seq.length-2].c.root===a.c.root;next.push({seq,score:path.score+a.score+transition(prev,a.c,i)-(sameRoot&&style!=="minimal"?.95:0)})}}
 next.sort((a,b)=>b.score-a.score);const seen=new Set();paths=next.filter(p=>{const k=p.seq.map(x=>x.c.name).join("|");if(seen.has(k))return false;seen.add(k);return true}).slice(0,32)}
 const best=paths[0],diverse=[best];for(const p of paths.slice(1)){if(diverse.every(q=>p.seq.filter((a,i)=>a.c.name!==q.seq[i].c.name).length>=Math.max(1,Math.ceil(count*.35))))diverse.push(p);if(diverse.length>=3)break}
 const chosen=diverse[variant]||paths[Math.min(variant,paths.length-1)]||best;
 let prevVoicing=null,prevBass=null;return chosen.seq.map((a,i)=>{const c=a.c,s=segments[i],target=Math.max(57,Math.min(76,Math.round(s.target)-3)),open=opts.voicing==="open"||(opts.voicing==="auto"&&["dream","experimental","hyper"].includes(style)),desired=c.pcs.filter((p,j)=>!(c.ints.length>=5&&c.ints[j]===7));let voicings=[];
 for(let top=target-9;top<=target+2;top++){if(!desired.includes(mod(top)))continue;let v=desired.map(pc=>top-mod(top-pc)).sort((a,b)=>a-b);if(open&&v.length>=4){v[1]-=12;v.sort((a,b)=>a-b)}if(v[0]<43||v[v.length-1]>78)continue;const closePenalty=v.slice(1).reduce((sum,p,j)=>sum+(p-v[j]===1&&p<60?.8:0),0),movement=prevVoicing?v.reduce((sum,p)=>sum+Math.min(...prevVoicing.map(q=>Math.abs(q-p))),0)/v.length:0;
 const cost=Math.abs(v[v.length-1]-target)*.22+closePenalty+movement*.37+(v[v.length-1]>s.target-1?.9:0);voicings.push({v,cost})}
 voicings.sort((a,b)=>a.cost-b.cost);const chord=voicings[0]?.v||desired.map(pc=>target-mod(target-pc)).sort((a,b)=>a-b);prevVoicing=chord;
 let bass=36+c.root;const bassMode=opts.bass||"auto";if(bassMode==="pedal"&&c.pcs.includes(root))bass=36+root;else if(bassMode==="smooth"||bassMode==="auto"){let choices=[36+c.root,24+c.root,48+c.root];if(risk>.35&&i>0&&c.ints[1]!==undefined&&style!=="hyper")choices.push(36+mod(c.root+c.ints[1]),24+mod(c.root+c.ints[1]));choices=choices.filter(p=>p>=33&&p<=51);if(prevBass!==null)choices.sort((x,y)=>(Math.abs(x-prevBass)+(mod(x)!==c.root?2.2:0))-(Math.abs(y-prevBass)+(mod(y)!==c.root?2.2:0)));bass=choices[0]??bass}prevBass=bass;
 const label=c.name+(mod(bass)!==c.root?"/"+names[mod(bass)]:""),reason=(c.outside?"调外色彩 · ":"")+(open?"开放排列 · ":"")+(c.type==="sus"?"悬浮感":c.type==="nine"?"延伸音色彩":c.type==="sev"?"七和弦色彩":c.type==="other"?"特殊色彩":"简洁骨架");
 return {...c,name:label,start:s.start,end:s.end,chord,bass,coverage:a.coverage,reason}
 })
}
function rhythm(chords,bpm,pattern="sustain"){
 const beat=60/bpm,cn=[],bn=[];for(const c of chords){const dur=c.end-c.start,add=(t,d,v)=>c.chord.forEach(p=>cn.push({p,start:c.start+t,end:Math.min(c.end,c.start+t+d),v}));if(pattern==="ukg"){for(let t=beat*.5;t<dur;t+=beat*2){add(t,beat*.4,74);if(t+beat*.75<dur)add(t+beat*.75,beat*.33,65)}}else if(pattern==="pulse"){for(let t=0;t<dur;t+=beat){add(t,beat*.63,t===0?79:67)}}else if(pattern==="arp"){const step=beat*.5;for(let t=0,k=0;t<dur;t+=step,k++)cn.push({p:c.chord[k%c.chord.length],start:c.start+t,end:Math.min(c.end,c.start+t+step*.8),v:70})}else add(0,dur,70);bn.push({p:c.bass,start:c.start,end:c.end,v:83})}return {chords:cn,bass:bn}
}
self.WonderHarmony={arrange,rhythm};
