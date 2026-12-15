/* Wonder Music Lab — Harmony lesson navigation. Existing tools and saved quiz indices are retained. */
(function(){
"use strict";
const lessons=[
{title:"音阶与调性",sub:"全音、半音、大小调",tools:[0],quiz:[0,1,13],knowledge:
'<p class="course-lead">目标：知道一首歌的音阶提供了哪些候选音，并能用耳朵识别调性中心。</p><h3>1. 半音与全音</h3><p>琴键上相邻的两个音相差一个半音（包括黑键）；两个半音就是一个全音。E–F、B–C 中间没有黑键。</p><h3>2. 两种基础音阶</h3><table><tr><th>音阶</th><th>相邻音程（半音）</th><th>示例</th></tr><tr><td>自然大调</td><td>2–2–1–2–2–2–1</td><td>C D E F G A B</td></tr><tr><td>自然小调</td><td>2–1–2–2–1–2–2</td><td>A B C D E F G</td></tr></table><h3>3. 相同音阶材料，不等于同一个调</h3><p>C 大调和 A 自然小调是关系大小调，使用相同的七个音，却有不同的主音。判断调性还要听旋律、低音与和弦在哪里获得归属感。</p><div class="course-tip"><b>制作中的用途</b><p>在 Ableton 的钢琴卷帘里先限定调内音，可以缩小试错范围，但调外音并非错误。用耳朵决定是否保留。</p></div>',
task:"在电子琴上分别弹 C 大调与 A 自然小调；再从 D 出发，按小调公式找出七个音。先自己推导，再用音阶工具验证。"},
{title:"三和弦与调内和弦",sub:"根音、三音、五音",tools:[1],quiz:[2,15],preset:"Major",knowledge:
'<p class="course-lead">目标：不靠死记和弦名称，也能构建三和弦并找到调内和弦素材库。</p><h3>1. 三和弦怎么组成？</h3><p>以根音为 0，三音决定大、小性质，五音参与形成和弦的稳定程度。</p><table><tr><th>类型</th><th>距根音半音数</th><th>示例</th></tr><tr><td>大三</td><td>0 / 4 / 7</td><td>C E G</td></tr><tr><td>小三</td><td>0 / 3 / 7</td><td>A C E</td></tr><tr><td>减三</td><td>0 / 3 / 6</td><td>B D F</td></tr></table><h3>2. C 大调的七个调内三和弦</h3><table><tr><th>级数</th><td>I</td><td>ii</td><td>iii</td><td>IV</td><td>V</td><td>vi</td><td>vii°</td></tr><tr><th>和弦</th><td>C</td><td>Dm</td><td>Em</td><td>F</td><td>G</td><td>Am</td><td>Bdim</td></tr></table><p>从音阶中的每个音开始隔一个音取一个，共取三个。A 自然小调使用相同的七种三和弦，但级数从 Am 开始重新排列。</p><div class="course-tip"><b>制作中的用途</b><p>先用三和弦搭建骨架。不要一开始就加很多延伸音；先确认和弦与旋律之间的关系。</p></div>',
task:"从 D、E、A 分别构建大三和小三和弦。先猜三音，再切换实验室验证，试听仅改变一个半音产生的差别。"},
{title:"转位与 Voicing",sub:"同一和弦的不同音区",tools:[1,2],quiz:[7,14],preset:"maj7",knowledge:
'<p class="course-lead">目标：理解为什么同一组音名可以听起来不同，学会为人声让出空间。</p><h3>1. 根音不一定是最低音</h3><p>C E G 是 C 大三和弦；E G C 是第一转位，G C E 是第二转位。和弦身份不变，最低音改变。对于整组双手和声，判断转位必须看实际最低音。</p><h3>2. Voicing（和弦配置）</h3><p>Voicing 决定各音所在的八度、间距、重复和省略。固定左手 F2 时，下面都是 Fmaj7，但右手的实际音高和最高音不同。</p><table><tr><th>配置</th><th>右手（科学音高）</th><th>比较</th></tr><tr><td>F / FACE</td><td>F3 A3 C4 E4</td><td>较高的 E4</td></tr><tr><td>F / CEFA</td><td>C3 E3 F3 A3</td><td>E3–F3 紧邻</td></tr><tr><td>F / CEA</td><td>C3 E3 A3</td><td>右手省略重复根音</td></tr></table><h3>3. 声部连接</h3><p>两个和弦共享的音可以不动，其余音尽量小幅移动，或者有意识地跳进更高音区制造变化。关注最高音与低音，而不只是和弦名字。</p><div class="course-tip"><b>制作中的用途</b><p>当和弦与人声打架，先试改变八度、最高音或省略重复音，再考虑 EQ。中央 C 在科学音高记法为 C4，在 Live 为 C3。</p></div>',
task:"在 61 键电子琴上保持左手 F 不变，分别弹实验室中的四种右手配置；记录哪一种最适合你的嗓音与旋律。"},
{title:"七和弦",sub:"大七、小七、属七、小大七",tools:[1],quiz:[3,4,5,6],preset:"maj7",knowledge:
'<p class="course-lead">目标：把第三音和第七音分开考虑，独立构建四类常用七和弦。</p><table><tr><th>类型</th><th>半音（自根音）</th><th>以 A 为根音</th></tr><tr><td>maj7 大七</td><td>0 / 4 / 7 / 11</td><td>A C# E G#</td></tr><tr><td>m7 小七</td><td>0 / 3 / 7 / 10</td><td>A C E G</td></tr><tr><td>7 属七（大小七）</td><td>0 / 4 / 7 / 10</td><td>A C# E G</td></tr><tr><td>m(maj7) 小大七</td><td>0 / 3 / 7 / 11</td><td>A C E G#</td></tr></table><h3>为什么叫属七？</h3><p>大调的 V 级上自然形成这种大小七和弦，例如 C 大调的 G7 = G B D F，B 倾向上行到 C，F 倾向下行到 E，产生回归 C 的感觉。其他级数上的同类结构也可写成 7，但不一定发挥传统属功能。</p><div class="course-tip"><b>制作中的用途</b><p>maj7、m7 常用于 R&amp;B、Chill Hip-hop 和电子音乐的色彩和声。先试听，再判断是否符合情绪，不能把某一种和弦固定为某一种情绪。</p></div>',
task:"固定 A 根音，依次试听 Amaj7、Am7、A7、Am(maj7)。然后不看公式推导 D7 和 Dm(maj7)，用工具检查。"},
{title:"九和弦与挂留和弦",sub:"add9、maj9、m9、sus",tools:[1],quiz:[8,9,10,11,12],preset:"add9",knowledge:
'<p class="course-lead">目标：在三和弦、七和弦基础上增加色彩，而不把伴奏写得过于拥挤。</p><table><tr><th>类型</th><th>组成音（以 C 为例）</th><th>关键变化</th></tr><tr><td>Cadd9</td><td>C E G D</td><td>加九音，不含七音</td></tr><tr><td>Cmaj9</td><td>C E G B D</td><td>含大七音及九音</td></tr><tr><td>Cm9</td><td>C Eb G Bb D</td><td>含小七音及九音</td></tr><tr><td>Csus2</td><td>C D G</td><td>用二音替换三音</td></tr><tr><td>Csus4</td><td>C F G</td><td>用四音替换三音</td></tr></table><p>九音是比根音高一个八度的二度音；实际 Voicing 可以调整它所在八度。sus 通常没有三音，因此大、小性质不明确。</p><div class="course-tip"><b>制作中的用途</b><p>尝试使用 add9 或 sus 做空灵、开放的合成器铺底。对已经复杂的人声，反而可以使用更简单的和弦。</p></div>',
task:"比较 C、Cadd9、Cmaj9、Csus2、Csus4。每次只改一个因素，听变化；再自行弹 Dadd9、Asus2、Fsus4、Am9。"},
{title:"和弦进行与情绪",sub:"功能、循环与听觉",tools:[3],quiz:[16,17],knowledge:
'<p class="course-lead">目标：从“知道和弦怎么构建”进入“知道怎么挑选与排列和弦”。</p><h3>1. 功能和声</h3><p>C → F → G7 → C 是一个经典范例：主和弦提供归属，下属和弦展开，属七制造回归倾向。它不是所有音乐的必经路线。</p><h3>2. 循环和声</h3><p>很多电子音乐和另类 Hip-hop 追求循环、悬浮与持续 Groove。四小节可以只有两个和弦，甚至保持一个和弦不变。</p><table><tr><th>参考听感（非固定规则）</th><th>教学和弦进行</th></tr><tr><td>明亮</td><td>C – G – Am – F</td></tr><tr><td>梦幻、怀旧</td><td>Fmaj7 – Em7 – Am7 – Cmaj7</td></tr><tr><td>孤独、夜晚</td><td>Am9 – Fmaj7 – Dm7 – Em7</td></tr><tr><td>空灵</td><td>Csus2 – Fadd9 – Am7 – Gsus4</td></tr><tr><td>慵懒</td><td>Dm7 – Em7 – Am7 – Am7</td></tr><tr><td>温暖中带忧伤</td><td>Am7 – Fmaj7 – Cadd9 – Em7</td></tr></table><p>顺序、低音、最高音、音色、速度和律动都会改变实际听感。不要把情绪标签当公式。</p>',
task:"试听六组进行，不看情绪标签先凭耳朵选两组。改变 BPM、关闭左手低音，再听一次。找出你最想写人声的一组。"},
{title:"四小节创作实战",sub:"从情绪到 Demo",tools:[4],quiz:[18,19],knowledge:
'<p class="course-lead">目标：完成一段自己喜欢、能在电子琴或 Ableton 中复现的四小节循环。</p><h3>三条创作路径</h3><table><tr><th>路径</th><th>行动顺序</th></tr><tr><td>和弦优先</td><td>选喜欢的和弦 → 找下一个 → 循环 → 哼唱</td></tr><tr><td>旋律优先</td><td>录人声 → 找长音、重拍等关键音 → 试和弦 → 听冲突与色彩</td></tr><tr><td>Bass 优先</td><td>写低音律动 → 叠加和弦 → 加鼓与旋律</td></tr></table><h3>今天的实战流程</h3><p>① 选一个情绪。② 在 C 大调 / A 自然小调素材库中挑第一个喜欢的和弦。③ 试另一个和弦。④ 拼成四小节，允许重复。⑤ 调整 Voicing 和低音。⑥ 哼唱并录下你喜欢的版本。</p><div class="course-tip"><b>旋律与和声如何匹配？</b><p>可以先用包含旋律关键音的和弦试配。例如旋律长音 E 可以先试 C、Am、Em、Fmaj7。也可以保留经过音与有意的张力，不要求每一个人声音符都属于和弦。</p></div><p>在 Ableton 建立 4 小节 MIDI Clip，按每小节一个和弦起步，再尝试调整节奏。录制两版，只改变一个因素进行 A/B 对比。</p>',
task:"自由选四个和弦，播放两遍；仅替换第四个，比较两个版本。把更喜欢的版本录进 Ableton，哼唱一段旋律并保存 Demo。"},
{title:"综合复习",sub:"所有知识点与进度",tools:[],quiz:Array.from({length:20},(_,i)=>i),knowledge:
'<p class="course-lead">目标：把公式、听觉与创作流程连接起来。</p><p>复习时先独立回答，再显示答案。把不确定的题留作未掌握；不用为了完成进度而打勾。</p><h3>完成标准</h3><p>能推导音阶与常用和弦；能区分根音与低音；能比较同一和弦的多种 Voicing；能从调内素材库挑选并改写四小节进行；能让和弦为人声服务。</p><p>最重要的是完成自己听得进去的音乐片段，而不是背完所有公式。</p>',
task:"先不看知识页，回答全部题目。把不熟悉的知识点返回对应章节复习，再用电子琴或 Ableton 复现。"}
];
const extra=[
["C 大调的 ii 级三和弦是什么？","Dm：D F A。"],
["C → F → G7 → C 中，哪个和弦最典型地产生回归张力？","G7（V7）；B→C、F→E。"],
["四小节循环必须有四个不同的和弦吗？","不必；重复和弦、延长和弦都可以。"],
["旋律长音 E，可以先尝试哪些白键和弦？","例如 C、Am、Em、Fmaj7；最终由听感决定。"],
["伴奏和弦与人声打架，除了 EQ 还能先做什么？","改变八度、Voicing、最高音或省略重复音。"]
];
const main=document.querySelector("main");
if(!main)return;
const tools=Array.from(main.querySelectorAll(":scope > section"));
if(tools.length!==6)throw Error("Harmony layout changed: expected six existing tool sections");
const intro=main.querySelectorAll(":scope > p");
intro.forEach(el=>el.hidden=true);
const h=main.querySelector(":scope > h1");h.textContent="和声与乐理";
const tag=main.querySelector(".tag");tag.textContent="WONDER MUSIC LAB / HARMONY";
const root=document.createElement("div");root.className="course-layout";
root.innerHTML='<nav class="course-nav" aria-label="和声课程目录"><div class="course-nav-title">课程目录 <span>01–08</span></div><div id="course-list"></div></nav><div class="course-work"><div class="course-heading"><div class="tag" id="course-kicker"></div><h2 id="course-title"></h2><p class="muted" id="course-sub"></p></div><section id="course-knowledge" class="course-knowledge"></section><div id="course-practice" hidden><section class="course-task"><div class="tag">YOUR TASK / 琴键练习</div><p id="course-task"></p></section><div id="course-controls" hidden></div><div id="course-tools"></div></div><div class="course-footer"><button type="button" id="course-prev">← 上一节</button><button type="button" class="primary" id="course-next">进入本节钢琴练习 →</button></div></div>';
const tabs=document.createElement("div");tabs.className="chapter-mode-tabs";tabs.setAttribute("role","tablist");tabs.setAttribute("aria-label","本节课程学习阶段");tabs.innerHTML='<button role="tab" data-stage="course">课程讲解</button><button role="tab" data-stage="piano">钢琴练习</button><button role="tab" data-stage="arrangement">编曲实操</button>';h.after(tabs);tabs.after(root);
const get=id=>document.getElementById(id),list=get("course-list"),work=get("course-tools"),quiz=tools[5];
tools.forEach((s,i)=>{s.dataset.tool=String(i);work.append(s);s.hidden=true});
const labels=["音阶构建实验室","和弦构建实验室","Voicing 对比实验室","和弦情绪实验室","四小节自由创作","本节复习"];
tools.forEach((s,i)=>s.querySelector("h2").textContent=labels[i]);
const controls=get("course-controls"),bpm=get("bpm"),bass=get("bass");
const bpmRow=bpm.closest(".row"),bassLabel=bass.closest("label");
controls.className="course-shared row";controls.append(bpmRow,bassLabel);
const prev=get("course-prev"),next=get("course-next"),k=get("course-knowledge"),p=get("course-practice");
const quizBox=get("quiz");
const embedded=document.createElement("div");embedded.id="chapter-editor";embedded.hidden=true;embedded.innerHTML='<iframe title="本节课程钢琴卷帘" allow="autoplay; clipboard-write" style="width:100%;height:1450px;border:0;display:block"></iframe>';p.after(embedded);const editor=embedded.querySelector("iframe");let editorRoute="";
// Extend quiz without changing original card IDs or saved progress.
extra.forEach((q,j)=>{
 const i=15+j;qs.push(q);
 const div=document.createElement("div");div.className="quiz";
 div.innerHTML='<strong></strong><div class="row"><button type="button">显示答案</button><label><input type="checkbox"> 已掌握</label></div><div class="answer" hidden></div>';
 div.querySelector("strong").textContent=(i+1)+". "+q[0];
 const a=div.querySelector(".answer"),b=div.querySelector("button"),c=div.querySelector("input");a.textContent=q[1];c.checked=done.includes(i);
 b.onclick=()=>{a.hidden=!a.hidden;b.textContent=a.hidden?"显示答案":"隐藏答案"};
 c.onchange=()=>{done=c.checked?[...new Set([...done,i])]:done.filter(x=>x!==i);save();refreshNav()};
 quizBox.append(div);
});

const pianoTasks=[
"用琴键逐音弹出 C 自然大调与 A 自然小调，再换一个主音试试。先自己弹，再用音阶工具核对。",
"用琴键选出 C、Dm、Em、F 三和弦的组成音，分别同时试听，再用和弦实验室检查。",
"先弹 C 原位、C/E、C/G，再比较 Fmaj7 的四种排列。听最低音和最高音的变化。",
"先独立弹 Fmaj7、Dm7、G7、Am(maj7)，听第三音和第七音的变化，再用和弦工具核对。",
"比较 Cadd9、Cmaj9、Am9、Fsus4。选出组成音，先同时试听，再逐音核对。",
"逐个弹奏 C、F、G7、C，比较回归感；再试听循环和声示例，注意共同音。",
"让 E 保持为最高音，分别尝试 C、Am、Em、Fmaj7，感受同一旋律音的不同和声色彩。",
"随机选几个学过的和弦，先不看答案在琴键上弹奏，再完成综合复习。"];
const keyPanel=document.createElement("section");
keyPanel.innerHTML='<div class="tag">PLAY / 琴键弹奏</div><h2>自己弹奏 · 自由选音</h2><p class="muted">点击黑白琴键发声并选中音符；再次点击取消。选好多个音后可同时弹奏或依次弹奏。中央 C = C4（Ableton 中为 C3）。</p><div id="freePianoKeys" class="keyboard"></div><p id="freePianoSelection" aria-live="polite"></p><div class="row"><button type="button" id="freePianoPlay" class="primary">▶ 同时弹奏</button><button type="button" id="freePianoArp">▶ 逐音弹奏</button><button type="button" id="freePianoClear">清空选音</button><button type="button" id="freePianoStop">停止</button></div>';
work.before(keyPanel);
let selectedKeys=[];
function paintFreePiano(){
 keyboard("freePianoKeys",selectedKeys,36,84);
 get("freePianoSelection").textContent=selectedKeys.length?"已选："+selectedKeys.map(label).join(" · "):"尚未选音";
 get("freePianoPlay").disabled=get("freePianoArp").disabled=!selectedKeys.length;
}
get("freePianoKeys").addEventListener("piano-note",e=>{const n=e.detail;keySequence.push(n);selectedKeys=selectedKeys.includes(n)?selectedKeys.filter(p=>p!==n):[...selectedKeys,n].sort((a,b)=>a-b);paintFreePiano()});
get("freePianoPlay").onclick=()=>playNotes(selectedKeys);
get("freePianoArp").onclick=()=>playNotes(selectedKeys,true);
get("freePianoClear").onclick=()=>{stop();selectedKeys=[];keySequence=[];paintFreePiano()};
get("freePianoStop").onclick=stop;
paintFreePiano();


const curriculum=window.WonderHarmonyCurriculum;
if(!Array.isArray(curriculum)||curriculum.length!==lessons.length)throw Error("Curriculum missing");
const escapeText=s=>String(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

const visuals=window.WonderLessonVisuals;
if(!Array.isArray(visuals)||visuals.length!==curriculum.length)throw Error("Visual lessons missing");
const exampleAt=[[1,3,4],[1,1,4],[0,3,4],[1,1,3],[1,2,2],[1,4],[1,0],[2]];
const toolAt=[{0:2},{1:2},{1:1,2:3},{1:2},{1:1},{3:3},{4:2},{0:0,1:1}];
function exampleMarkup(e,i){
 return '<div class="inline-listen"><div class="tag">A/B 听觉实验</div><h4>'+escapeText(e.title)+'</h4><p>'+escapeText(e.why)+'</p><div class="row"><button type="button" data-example="'+i+'" data-side="a">▶ A</button><button type="button" data-example="'+i+'" data-side="b">▶ B</button><button type="button" data-example-stop>停止</button></div><details><summary>查看实际音符（科学音高）</summary><p>A：'+e.a.map(ns=>ns.map(label).join(" · ")).join(" → ")+'</p><p>B：'+e.b.map(ns=>ns.map(label).join(" · ")).join(" → ")+'</p></details></div>';
}
function visualMarkup(v,i){
 let inner="";
 if(v.notes){inner='<div class="row visual-choices">'+v.notes.map((ns,j)=>'<button type="button" data-visual="'+i+'" data-choice="'+j+'" class="'+(j===0?'on':'')+'">'+String.fromCharCode(65+j)+' · '+ns.map(label).join(" ")+'</button>').join("")+'</div><div class="keyboard visual-keys" id="lesson-keys-'+i+'"></div><div class="row"><button type="button" data-visual-play="'+i+'" data-arp="0">▶ 同时弹奏</button><button type="button" data-visual-play="'+i+'" data-arp="1">▶ 逐音弹奏</button><button type="button" data-example-stop>停止</button></div>'}
 else if(v.rows){inner='<div class="visual-table"><table><thead><tr>'+v.rows[0].map(x=>'<th>'+escapeText(x)+'</th>').join("")+'</tr></thead><tbody>'+v.rows.slice(1).map(r=>'<tr>'+r.map(x=>'<td>'+escapeText(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>'}
 else if(v.items){inner='<div class="visual-flow">'+v.items.map((x,j)=>'<div class="visual-node"><small>'+String(j+1).padStart(2,"0")+'</small><b>'+escapeText(x)+'</b></div>'+(j<v.items.length-1?'<span aria-hidden="true" class="visual-arrow">→</span>':'')).join("")+'</div>'}
 if(current===5&&i===2)inner+='<div class="row"><button data-rhythm="long">▶ 长音</button><button data-rhythm="off">▶ 反拍</button><button data-example-stop>停止</button></div>';
 return '<div class="lesson-visual"><div class="tag">图解 / 动手听</div><h4>'+escapeText(v.title)+'</h4>'+inner+'<p class="muted">'+escapeText(v.tip)+'</p></div>';
}
function lessonContent(d,l){
 const figures=visuals[current];
 return '<div class="course-overview"><div class="tag">QUICK REVIEW / 速记卡</div><h3>本节核心知识</h3><p><b>学习目标：</b>'+escapeText(d.goal)+' · '+escapeText(d.time)+'</p><ul>'+d.summary.map(x=>'<li>'+escapeText(x)+'</li>').join("")+'</ul></div><div class="reference-tables"><div class="tag">FORMULA / 公式速查</div>'+l.knowledge+'</div><div class="deep-title"><div class="tag">FIRST LEARNING / 从零学起</div><h3>完整课程讲解</h3><p class="muted">每个知识点都配有图解、示范或制作流程。看到琴键可以点击发声，听完再继续。</p></div><div class="lesson-jumps">'+d.sections.map(([title],i)=>'<button type="button" data-jump="'+i+'">'+escapeText(title)+'</button>').join("")+'</div>'+d.sections.map(([title,body],i)=>'<article class="deep-lesson" id="deep-'+i+'"><h3>'+escapeText(title)+'</h3><p>'+escapeText(body)+'</p>'+visualMarkup(figures[i],i)+d.examples.map((e,j)=>exampleAt[current][j]===i?exampleMarkup(e,j):"").join("")+Object.entries(toolAt[current]).filter(([n,j])=>j===i).map(([n])=>'<div class="lesson-tool-slot" data-tool-slot="'+n+'"></div>').join("")+'</article>').join("")+'<div class="course-tip"><b>本节编曲目标</b><p>'+escapeText(d.arr)+'</p><p><b>验收：</b>'+escapeText(d.rubric)+'</p></div>';
}
let visualChoice={},haltLoop=null;
function showVisual(i,j){const v=visuals[current][i],ns=v.notes[j];visualChoice[i]=j;const lo=Math.floor(Math.min(...v.notes.flat())/12)*12,hi=Math.max(lo+24,Math.ceil((Math.max(...v.notes.flat())+1)/12)*12-1);keyboard("lesson-keys-"+i,ns,lo,hi);k.querySelectorAll('[data-visual="'+i+'"]').forEach(b=>b.classList.toggle("on",+b.dataset.choice===j))}
function prepareVisuals(){visualChoice={};visuals[current].forEach((v,i)=>{if(v.notes)showVisual(i,0)})}
async function playExample(e,side){try{const t=await ready();e[side].forEach((ns,i)=>ns.forEach(n=>note(n,t+i*e.beat,e.beat*.88,ns.length===1?.13:.07)))}catch{alert("无法播放，请检查浏览器音频设置。")}}
async function playRhythm(off){try{const t=await ready(),b=.45,ns=[53,57,60,64];for(let bar=0;bar<2;bar++){const base=t+bar*4*b;note(41,base,3.9*b,.1);if(off){for(let j=0;j<4;j++)ns.forEach(n=>note(n,base+(j+.5)*b,.30*b,.07))}else ns.forEach(n=>note(n,base,3.8*b,.07))}}catch{alert("无法播放，请检查浏览器音频设置。")}}
k.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.hasAttribute("data-example-stop"))stop();if(b.dataset.example!==undefined)playExample(curriculum[current].examples[+b.dataset.example],b.dataset.side);if(b.dataset.visual!==undefined){const i=+b.dataset.visual,j=+b.dataset.choice;showVisual(i,j);playNotes(visuals[current][i].notes[j],!!visuals[current][i].arp)}if(b.dataset.visualPlay!==undefined){const i=+b.dataset.visualPlay;playNotes(visuals[current][i].notes[visualChoice[i]||0],b.dataset.arp==="1")}if(b.dataset.jump!==undefined)get("deep-"+b.dataset.jump).scrollIntoView({block:"start",behavior:"smooth"});if(b.dataset.rhythm)playRhythm(b.dataset.rhythm==="off")});

const drillPanel=document.createElement("section");drillPanel.innerHTML='<div class="tag">GUIDED PRACTICE / 分步练习</div><h2>独立弹奏 · 即时检查</h2><p class="muted">选择题目，在下方自由琴键点击作答；音阶按点击顺序检查，和弦按组成音与指定最低/最高音检查。</p><div class="row"><label>练习题 <select id="drillSelect"></select></label><button type="button" id="drillCheck" class="primary">检查答案</button><button type="button" id="drillReset">重新作答</button></div><p id="drillPrompt"></p><p id="drillStatus" aria-live="polite"></p>';
keyPanel.before(drillPanel);
let keySequence=[];
function resetDrill(){selectedKeys=[];keySequence=[];paintFreePiano();get("drillStatus").textContent="";}
function loadDrills(i){const s=get("drillSelect");s.replaceChildren();curriculum[i].drill.forEach((d,j)=>s.add(new Option("练习 "+(j+1),j)));showDrill()}
function showDrill(){const d=curriculum[current].drill[+get("drillSelect").value];get("drillPrompt").textContent=d.q;resetDrill()}
get("drillSelect").onchange=showDrill;get("drillReset").onclick=resetDrill;
get("drillCheck").onclick=()=>{const d=curriculum[current].drill[+get("drillSelect").value],mod=n=>(n%12+12)%12;let correct=false,msg="";
 if(d.seq){correct=keySequence.length===d.seq.length&&keySequence.every((n,i)=>n===d.seq[i]);msg=correct?"正确！音高与顺序都符合要求。":"已点击 "+keySequence.length+" 个音；请检查起点、半音距离及顺序，重新作答可清空记录。"}
 else{const a=[...new Set(selectedKeys.map(mod))],expected=d.pcs;const missing=expected.filter(n=>!a.includes(n)),extra=a.filter(n=>!expected.includes(n));const low=selectedKeys[0],high=selectedKeys[selectedKeys.length-1];correct=!missing.length&&!extra.length&&(d.bass===undefined||mod(low)===d.bass)&&(d.bassMidi===undefined||low===d.bassMidi)&&(d.top===undefined||mod(high)===d.top);msg=correct?"正确！组成音和指定音区条件均符合要求。":(missing.length?"缺少 "+missing.length+" 种组成音；":"")+(extra.length?"多了 "+extra.length+" 种音；":"")+(d.bass!==undefined&&mod(low)!==d.bass?"最低音不符合要求；":"")+(d.bassMidi!==undefined&&low!==d.bassMidi?"最低音八度不符合要求；":"")+(d.top!==undefined&&mod(high)!==d.top?"最高音不符合要求；":"")+"再试一次。"}
 get("drillStatus").textContent=msg;get("drillStatus").style.color=correct?"var(--accent)":"var(--ink)";
};


const favKey="wonder-favorites-piano-v1";
function readFav(){try{return JSON.parse(localStorage.getItem(favKey)||"[]").filter(x=>typeof x==="string")}catch{return []}}
let fav=readFav(),queue=[],position=0,session=false;
const favPanel=document.createElement("section");favPanel.innerHTML='<h2>钢琴收藏练习</h2><div class="row"><select id="favScope" aria-label="收藏范围"></select><select id="favOrder"><option value="ordered">顺序练习</option><option value="random">随机练习</option></select><button id="favStart">开始练习</button><button id="favPrev">上一题</button><button id="favNext">下一题</button><button id="favEnd">退出收藏练习</button></div><p id="favProgress" aria-live="polite"></p>';
drillPanel.before(favPanel);
const favButton=document.createElement("button");favButton.type="button";get("drillReset").after(favButton);
function favId(){return current+":"+get("drillSelect").value}
function validFav(){return fav.filter(id=>{const [i,j]=id.split(":").map(Number);return Number.isInteger(i)&&Number.isInteger(j)&&!!curriculum[i]?.drill[j]})}
function paintFav(){const scope=get("favScope"),old=scope.value;scope.replaceChildren(new Option("全部钢琴收藏题（"+validFav().length+"）","all"));lessons.forEach((l,i)=>scope.add(new Option("第"+(i+1)+"节 · "+l.title+"（"+validFav().filter(x=>x.startsWith(i+":")).length+"）",String(i))));Object.entries(folders).forEach(([n,ids])=>scope.add(new Option(n+"（"+ids.filter(x=>fav.includes(x)).length+"）","folder:"+n)));scope.value=Array.from(scope.options).some(o=>o.value===old)?old:"all";favButton.textContent=fav.includes(favId())?"★ 已收藏":"☆ 收藏本题";favButton.setAttribute("aria-pressed",String(fav.includes(favId())));get("favProgress").textContent=session?"收藏练习 "+(position+1)+" / "+queue.length:"选择全部或指定小节的收藏题";get("favPrev").disabled=!session||position===0;get("favNext").disabled=!session||position>=queue.length-1;get("favEnd").disabled=!session;get("favStart").disabled=!validFav().length}
favButton.onclick=()=>{const id=favId(),next=fav.includes(id)?fav.filter(x=>x!==id):[...fav,id];try{localStorage.setItem(favKey,JSON.stringify(next));fav=next;paintFav()}catch{alert("收藏保存失败，请检查浏览器存储权限")}};

const folderKey="wonder-folders-piano-v1";
let folders={};try{folders=JSON.parse(localStorage.getItem(folderKey)||"{}")||{}}catch{}
const folderBar=document.createElement("div");folderBar.className="row";
function folderAction(label,fn){const b=document.createElement("button");b.type="button";b.textContent=label;b.onclick=fn;folderBar.append(b)}
function saveFolders(next){try{localStorage.setItem(folderKey,JSON.stringify(next));folders=next;paintFav()}catch{alert("收藏夹保存失败")}}
function folderName(){const n=prompt("收藏夹名称");return n&&n.trim().slice(0,60)}
folderAction("＋ 新建收藏夹",()=>{const n=folderName();if(n&&!Object.hasOwn(folders,n))saveFolders({...folders,[n]:[]})});
folderAction("加入当前题",()=>{const scope=get("favScope").value;if(!scope.startsWith("folder:")){alert("请先选择自定义收藏夹");return}const n=scope.slice(7),id=favId();if(!fav.includes(id)){favButton.click();if(!fav.includes(id))return}saveFolders({...folders,[n]:[...new Set([...folders[n],id])]})});
folderAction("移出当前题",()=>{const scope=get("favScope").value;if(scope.startsWith("folder:")){const n=scope.slice(7);saveFolders({...folders,[n]:folders[n].filter(x=>x!==favId())})}});
folderAction("重命名",()=>{const scope=get("favScope").value;if(!scope.startsWith("folder:"))return;const old=scope.slice(7),n=folderName();if(!n||Object.hasOwn(folders,n))return;const next={...folders,[n]:folders[old]};delete next[old];saveFolders(next);get("favScope").value="folder:"+n});
folderAction("删除收藏夹",()=>{const scope=get("favScope").value;if(!scope.startsWith("folder:")||!confirm("删除收藏夹？原题收藏不受影响。"))return;const next={...folders};delete next[scope.slice(7)];saveFolders(next)});
favPanel.append(folderBar);

function openFav(){const [i,j]=queue[position].split(":").map(Number);const hash="#lesson-"+(i+1)+"/piano";history.replaceState(null,"",hash);render();get("drillSelect").value=String(j);showDrill();paintFav()}
get("favStart").onclick=()=>{const scope=get("favScope").value;queue=validFav().filter(x=>scope==="all"||(scope.startsWith("folder:")?(folders[scope.slice(7)]||[]).includes(x):x.startsWith(scope+":"))).sort((a,b)=>{const [i,j]=a.split(":").map(Number),[k,l]=b.split(":").map(Number);return i-k||j-l});if(!queue.length){get("favProgress").textContent="该范围暂无收藏题";return}if(get("favOrder").value==="random")for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}position=0;session=true;openFav()};
get("favPrev").onclick=()=>{if(position>0){position--;openFav()}};
get("favNext").onclick=()=>{if(position<queue.length-1){position++;openFav()}};
get("favEnd").onclick=()=>{session=false;paintFav()};
get("drillSelect").addEventListener("change",()=>{session=false;paintFav()});

const quizItems=Array.from(quizBox.children);
let current=0,mode="knowledge",stage="course";
function refreshNav(){
 Array.from(list.children).forEach((b,i)=>{
  const l=lessons[i],n=l.quiz.filter(j=>done.includes(j)).length;
  b.querySelector(".course-count").textContent=n+"/"+l.quiz.length;
 });
}
lessons.forEach((l,i)=>{
 const b=document.createElement("button");b.type="button";b.className="course-chapter";
 b.innerHTML='<span class="course-num">'+String(i+1).padStart(2,"0")+'</span><span class="course-name"></span><span class="course-count"></span>';
 b.querySelector(".course-name").textContent=l.title;b.onclick=()=>navigate(i,mode);list.append(b);
});
function readRoute(){const m=location.hash.match(/^#lesson-([1-8])\/(knowledge|practice|piano|arrangement)$/);return m?[Number(m[1])-1,m[2]==="practice"?"piano":m[2]]:[0,"knowledge"]}
function navigate(i,m){const hash="#lesson-"+(i+1)+"/"+m;if(location.hash===hash){render();return}location.hash=hash}
function render(){
 if(haltLoop){haltLoop();haltLoop=null}const old=current;[current,mode]=readRoute();if(old!==current){selectedKeys=[];paintFreePiano()}stage=["piano","arrangement"].includes(mode)?mode:"course";const l=lessons[current];tabs.querySelectorAll("[data-stage]").forEach(b=>{const active=b.dataset.stage===stage;b.classList.remove("on");b.setAttribute("aria-selected",String(active))});
 if(typeof stop==="function")stop();
 get("course-kicker").textContent="LESSON "+String(current+1).padStart(2,"0")+" / 08";
 get("course-title").textContent=l.title;get("course-sub").textContent=l.sub;
 Array.from(list.children).forEach((b,i)=>{b.classList.remove("active");if(i===current)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 
 tools.forEach(s=>work.append(s));p.insertBefore(controls,work);k.hidden=stage!=="course";p.hidden=stage!=="piano";k.innerHTML=stage==="course"?lessonContent(curriculum[current],l):"";if(stage==="course"){prepareVisuals();if(current===5){const host=document.createElement("section");host.className="loop-lab";get("deep-1").append(host);haltLoop=window.WonderLoopLab.mount(host,"lesson-loop")}Object.entries(toolAt[current]).forEach(([n])=>{const slot=k.querySelector('[data-tool-slot="'+n+'"]');if(slot)slot.append(tools[+n])});if(current===5||current===6){const slot=k.querySelector(".lesson-tool-slot");if(slot)slot.prepend(controls)}}
 get("course-task").textContent=pianoTasks[current];if(old!==current||!render.initialized)loadDrills(current);embedded.hidden=stage!=="arrangement";const url=stage==="arrangement"?"piano-homework.html?v=2.3&embed=1&chapter="+(current+1)+"&mode=arrangement":"";if(url!==editorRoute){editorRoute=url;if(url)editor.src=url;else editor.removeAttribute("src")}
 tools.forEach((s,i)=>{s.hidden=stage==="course"?!Object.hasOwn(toolAt[current],i):stage!=="piano"||!(l.tools.includes(i)||i===5)});
 controls.hidden=stage==="course"?!(current===5||current===6):stage!=="piano"||!(l.tools.includes(3)||l.tools.includes(4));
 quiz.querySelector("h2").textContent=current===7?"全部复习题":"本节复习";
 quizItems.forEach((el,i)=>el.hidden=!l.quiz.includes(i));
 if((old!==current||!render.initialized)&&l.preset){get("type").value=l.preset;chord(true)}
 prev.disabled=current===0;next.textContent=stage==="piano"?"进入本节编曲实操 →":stage==="arrangement"?(current===7?"返回第一节 →":"下一节课程 →"):mode==="knowledge"?"进入本节钢琴练习 →":"进入本节钢琴练习 →";
 refreshNav();render.initialized=true;paintFav();
}

tabs.querySelectorAll("[data-stage]").forEach(b=>b.onclick=()=>navigate(current,b.dataset.stage==="course"?"knowledge":b.dataset.stage));prev.onclick=()=>{if(current>0)navigate(current-1,mode)};
next.onclick=()=>stage==="piano"?navigate(current,"arrangement"):stage==="arrangement"?navigate((current+1)%lessons.length,"knowledge"):navigate(current,"piano");
quizBox.addEventListener("change",refreshNav);
const oldReset=get("resetQuiz").onclick;
get("resetQuiz").onclick=()=>{if(confirm("确定清空所有课程的复习勾选记录？")){oldReset();refreshNav()}};
window.addEventListener("hashchange",()=>{session=false;render();window.scrollTo({top:0,behavior:"instant"})});
save();render();
})();
