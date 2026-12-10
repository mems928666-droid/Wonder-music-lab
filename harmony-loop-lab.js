(()=>{
const groups=[
["青春、明亮",["C","G","Am","F"],"I–V–vi–IV：明确的三和弦骨架，低音变化让循环具有方向。"],
["梦幻、怀旧",["Fmaj7","Em7","Am7","Cmaj7"],"七音与共同音形成连续色彩；Fmaj7 到 Em7 的 E 可保持，Am7 到 Cmaj7 共享 C E G。"],
["孤独、夜晚",["Am9","Fmaj7","Dm7","Em7"],"A 小调材料中，Am9 的 B 与 C 产生近距离色彩；末尾 Em7 没有强烈属七终止。"],
["空灵、悬浮",["Csus2","Fadd9","Am7","Gsus4"],"sus 省去三音，add9 保留三音并加入九音；末尾 Gsus4 不必解决。"],
["慵懒、迷离",["Dm7","Em7","Am7","Am7"],"最后两小节保持 Am7，减少和声变化，让节奏和音色承担律动。"],
["温暖中带忧伤",["Am7","Fmaj7","Cadd9","Em7"],"共享的 C、E 等音可减少声部跳动，明暗感来自上下文而非固定情绪公式。"],
["功能回归",["C","F","G7","C"],"G7 的 B 与 F 分别趋向 C 与 E，最后回到主和弦。"],
["梦幻循环 · 三和弦对照",["F","Em","Am","C"],"与梦幻组根音相同，去掉七音后比较和声色彩。"]
];
const root={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const defs={"":[0,4,7],m:[0,3,7],maj7:[0,4,7,11],m7:[0,3,7,10],m9:[0,3,7,10,14],add9:[0,4,7,14],sus2:[0,2,7],sus4:[0,5,7],"7":[0,4,7,10]};
const mod=n=>(n%12+12)%12;
function make(name,style,previous){const r=root[name[0]],ints=defs[name.slice(1)],bass=36+r,base=60+r;let right=ints.map(i=>base+i);if(style==="smooth"){const choices=[];for(let top=60;top<=79;top++){const pcs=ints.map(i=>mod(r+i));if(!pcs.includes(mod(top)))continue;const a=pcs.map(p=>top-mod(top-p)).sort((a,b)=>a-b);if(a[0]<48)continue;const score=(previous? a.reduce((s,p)=>s+Math.min(...previous.map(q=>Math.abs(q-p))),0):0)+Math.abs(top-69)*.6;choices.push({a,score})}choices.sort((a,b)=>a.score-b.score);right=choices[0]?.a||right}return {name,bass,right,formula:ints.join(" / ")}}
function build(names,style){let prev;return names.map(n=>{const a=make(n,style,prev);prev=a.right;return a})}
function mount(host,id){
 let selected=1,style="smooth",generation=0,localTimers=[];
 host.innerHTML='<div class="tag">INTERACTIVE / 循环和声工作台</div><h3>六种情绪循环 + 两组对照</h3><p>先选一组，逐个听和弦，再连续播放。橙色标记低音，绿色标记右手组成音。所有示例使用科学音高，中央 C4 = Live C3。</p><div class="row loop-choices"></div><div class="row"><label>弹法 <select class="loop-style"><option value="smooth">平滑声部排列</option><option value="basic">基础原位</option></select></label><label>BPM <input class="loop-bpm" type="number" min="50" max="160" value="90" style="width:75px"></label><label><input class="loop-bass" type="checkbox" checked> 左手低音</label><label><input class="loop-arp" type="checkbox"> 分解弹奏</label><button class="primary loop-play">▶ 整组试听两遍</button><button class="loop-stop">停止</button></div><p class="loop-reason"></p><div class="loop-grid"></div><p class="muted">听觉任务：比较相邻和弦保留了哪些音，再切换基础原位与平滑排列；保持速度不变。</p>';
 const q=s=>host.querySelector(s),choices=q(".loop-choices"),grid=q(".loop-grid");let chords=[];
 function halt(){generation++;localTimers.forEach(clearTimeout);localTimers=[];stop();grid.querySelectorAll(".loop-card").forEach(c=>c.classList.remove("playing"))}
 function draw(){halt();chords=build(groups[selected][1],style);q(".loop-reason").textContent=groups[selected][2];Array.from(choices.children).forEach((b,i)=>{b.classList.toggle("on",i===selected);b.setAttribute("aria-pressed",String(i===selected))});grid.replaceChildren();chords.forEach((c,i)=>{const el=document.createElement("article");el.className="loop-card";el.innerHTML='<div class="row"><small>BAR '+(i+1)+'</small><strong>'+c.name+'</strong><button type="button">▶ 单独听</button></div><div class="keyboard loop-key" id="'+id+'-key-'+i+'"></div><p>左手 <b>'+label(c.bass)+'</b><br>右手 '+c.right.map(label).join(" · ")+'</p><small>距根音半音：'+c.formula+'</small>';grid.append(el);const ns=q(".loop-bass").checked?[c.bass,...c.right]:c.right;keyboard(id+"-key-"+i,ns,Math.floor(Math.min(c.bass,...c.right)/12)*12,Math.max(83,Math.ceil((Math.max(...c.right)+1)/12)*12-1),q(".loop-bass").checked?[c.bass]:[]);el.querySelector("button").onclick=()=>playOne(i)})}
 async function playOne(i){halt();const g=generation;try{const t=await ready();if(g!==generation)return;const c=chords[i],ns=q(".loop-bass").checked?[c.bass,...c.right]:c.right;ns.forEach((n,j)=>note(n,t+(q(".loop-arp").checked?j*.18:0),1.4,.075));grid.children[i].classList.add("playing");localTimers.push(setTimeout(()=>grid.children[i]?.classList.remove("playing"),1800))}catch{}}
 async function playAll(){halt();const g=generation;try{const t=await ready();if(g!==generation)return;const b=60/Math.max(50,Math.min(160,+q(".loop-bpm").value||90)),span=b*4;for(let i=0;i<8;i++){const j=i%4,c=chords[j],s=t+i*span;if(q(".loop-bass").checked)note(c.bass,s,span*.92,.10);if(q(".loop-arp").checked){for(let k=0;k<8;k++)note(c.right[k%c.right.length],s+k*b/2,b*.43,.09)}else c.right.forEach(n=>note(n,s,span*.93,.07));localTimers.push(setTimeout(()=>{if(g!==generation)return;Array.from(grid.children).forEach((e,k)=>e.classList.toggle("playing",k===j))},Math.max(0,(s-ctx.currentTime)*1000)))}localTimers.push(setTimeout(()=>{if(g===generation)grid.querySelectorAll(".loop-card").forEach(c=>c.classList.remove("playing"))},(8*span+.1)*1000))}catch{}}
 groups.forEach(([title],i)=>{const b=document.createElement("button");b.type="button";b.textContent=title;b.onclick=()=>{selected=i;draw()};choices.append(b)});q(".loop-style").onchange=()=>{style=q(".loop-style").value;draw()};q(".loop-bass").onchange=draw;q(".loop-arp").onchange=halt;q(".loop-play").onclick=playAll;q(".loop-stop").onclick=halt;draw();return halt
}
window.WonderLoopLab={mount,build,groups};
})();