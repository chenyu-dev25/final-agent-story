// Interactive routing examples use fictional data. No personal sessions are accessed.
(() => {
const flow = document.getElementById('route-flow');
if (!flow) return;
const stamps=[
['..11111111111..','.1111111111111.','11...........11','11...........11','11........1..11','11.......11..11','11..1...11...11','11..11.11....11','11...111.....11','11....1......11','.1111111111111.','..11111111111..','..1111.........','..11...........','..1............'],
['...111111......','..11111111.....','.11......11....','11........11...','11..11....11...','11..1.....11...','11........11...','11........11...','.11......11....','..1111111111...','...1111111111..','.........11111.','..........11111','...........1111','............11.'],
['...........1111','...........1111','...........1111','...........1111','......1111.1111','......1111.1111','......1111.1111','......1111.1111','.1111.1111.1111','.1111.1111.1111','.1111.1111.1111','.1111.1111.1111','...............','111111111111111','111111111111111']
];
flow.querySelectorAll('[data-icon]').forEach(svg=>{
 const g=stamps[Number(svg.dataset.icon)];
 g.forEach((r,y)=>[...r].forEach((v,x)=>{
  if(v=='.')return;
  const s=document.createElementNS('http://www.w3.org/2000/svg','rect');
  s.setAttribute('x',10+x*10);s.setAttribute('y',y*10);s.setAttribute('width',8.7);s.setAttribute('height',8.7);
  if((x+2*y)%8==0||y<2)s.classList.add('glint');else if(y>11||(y*7+x)%9===0)s.classList.add('shade');
  svg.append(s);
 }))
});

const city={origin:'飞书消息 · 模拟需求','route-message':'“推荐位模块有个新需求，帮我加一下按城市投放的能力，今天给个方案。”',work:'是，今天要出方案',examples:'找到 5 段推荐位相关会话','route-choice':'建议新开一段会话',reason:'五段对话都提过推荐位，但这次明确提了新需求。',dest:'发到 Agent 的新会话里',source:'本机实验 · 收到模拟消息后命中「新需求」规则，未实际发送任务。'};
const byId=id=>flow.querySelector('#'+id);
const report=Object.fromEntries(Object.keys(city).map(k=>[k,byId(k).textContent]));
const buttons=flow.querySelectorAll('[data-case]');
function change(name){
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.case===name)));
 const details=flow.querySelector('details'); details.open=false; details.hidden=name!=='city';
 byId('agentIcon').setAttribute('href',name==='city'?'#chat':'#pi');
 Object.entries(name==='city'?city:report).forEach(([k,v])=>byId(k).textContent=v);
}
buttons.forEach(b=>b.addEventListener('click',()=>change(b.dataset.case)));
})();

if (document.documentElement.hasAttribute('data-article')) {
(() => {
 'use strict';
 const host = document.getElementById('search-path');
 if (!host) return;
 const one = s => host.querySelector(s), all = s => [...host.querySelectorAll(s)];
 const demo=one('.sp-demo'), steps=all('.sp-step'), rail=one('.sp-rail'), wires=one('.sp-wires');
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=x=>Math.max(0,Math.min(1,x));
 const smooth=x=>clamp(x)**2*(3-2*clamp(x));
 const keys=all('.sp-keys b').map(b=>b.textContent);
 const stamps=[
   ['0011111110000','0010000011000','0010000011100','0010111011100','0010000000100','0010111110100','0010000000100','0010111100100','0010000000100','0011111111100','0000000000000','1111111110000','0000000000000'],
   ['0001111000000','0011111100000','0110000110000','1100000011000','1100000011000','1100000011000','1100000011000','0110000110000','0011111111000','0001111011100','0000000001110','0000000000111','0000000000011'],
   ['0000000000000','1111111111111','1111111111111','0000000000000','0000000000000','1111111110000','1111111110000','0000000000000','0000000000000','1111100000000','1111100000000','0000000000000','0000000000000']
   ,['0000111110000','0000111110000','0000001000000','0000001000000','0011111111100','0011111111100','0010000000100','0010000000100','0010000000100','1111100011111','1111100011111','1111100011111','0000000000000']
 ];
 const icons=steps.map((el,n)=>{
   const icon=el.querySelector('svg');
   icon.setAttribute('viewBox','0 0 52 52');
   icon.innerHTML=stamps[n].map((line,y)=>[...line].map((bit,x)=>bit==='1'?'<rect x="'+(x*4)+'" y="'+(y*4)+'" width="3.5" height="3.5"/>':'').join('')).join('');
   return [...icon.children];
 });
 const marks=all('.sp-sources mark'), keyRows=all('.sp-keys>div');
 const pathways=marks.map((m,n)=>{
   const group=document.createElementNS('http://www.w3.org/2000/svg','g');
   group.innerHTML='<path fill="none" stroke="#d8c9b9" stroke-width="1.1"/><path fill="none" pathLength="1" stroke="#ca5329" stroke-width="1.6" stroke-dasharray="1"/><rect x="-3" y="-3" width="6" height="6" fill="#c14a20"/>';
   wires.append(group);
   const target=keyRows[keys.indexOf(m.textContent)];
   const origin=m.closest('[data-origin]').dataset.origin;
   return {target,badge:target.querySelector('[data-doc="'+origin+'"]'),mark:m,group,old:group.children[0],path:group.children[1],dot:group.children[2]};
 });
 const starts=[0,3600,6950,10700], duration=14900;
 const laneHeads=all('.sp-lane>i'), matches=all('.sp-lane em');
 const merge=all('.sp-merge>div'), paths=all('.sp-merge>i');
 const options=one('.sp-options'), phases=all('.sp-phase');
 const outcome=one('.sp-outcome'), chip=outcome.querySelector('em');
 const backup=merge[0].querySelector('em:last-child');
 const kept=backup.previousElementSibling;
 const reveal=(e,p)=>{e.style.opacity=.55+.45*p;e.style.transform='translateY('+4*(1-p)+'px)'};
 const travel=(e,p)=>{
   e.style.setProperty('--run',100*p+'%');
   e.style.setProperty('--flight',p>0&&p<1?'1':'0');
 };
 let t=motion.matches ? duration-500 : 0,paused=motion.matches, inView=false,raf=0,stamp=0, distances=[];
 function layout(){
   const wrap=one('.sp-steps').getBoundingClientRect();
   const centers=steps.map(el=>{const b=el.getBoundingClientRect();return b.top+b.height/2-wrap.top-1;});
   distances=centers.map(y=>(y-centers[0])/(centers[3]-centers[0]));
   rail.style.top=centers[0]+'px'; rail.style.height=(centers[3]-centers[0])+'px';
   const box=wires.getBoundingClientRect(),w=box.width;
   if(!w)return;
   for(const item of pathways){
     const a=item.mark.getBoundingClientRect(),b=item.target.getBoundingClientRect();
     const y1=a.top+a.height/2-box.top,y2=b.top+b.height/2-box.top;
     const d='M0 '+y1+' C'+w*.46+' '+y1+' '+w*.54+' '+y2+' '+w+' '+y2;
     item.old.setAttribute('d',d);item.path.setAttribute('d',d);
     item.length=item.path.getTotalLength();
   }
   render();
 }
 let lastStep=-1;
 function render(){
   const stage=t<starts[1]?0:t<starts[2]?1:t<starts[3]?2:3, u=t-starts[stage];
   if(lastStep!==stage){
     host.dataset.step=stage;
     steps.forEach((b,i)=>{
       b.toggleAttribute('data-done',i<stage);
       phases[i].toggleAttribute('data-active',i===stage);
       if(i===stage)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
       icons[i].forEach(pixel=>pixel.setAttribute('fill',i>stage?'#ad9e8e':'#c45427'));
     });
     lastStep=stage;
   }
   rail.firstChild.style.transform='scaleY('+(distances[stage]+((distances[stage+1]??1)-distances[stage])*smooth((t-(starts[stage+1]??duration)+660)/660))+')';
   const sweep=(u%1700)/1200;
   for(const pixel of icons[stage]){
     const d=Math.abs((pixel.x.baseVal.value+pixel.y.baseVal.value)/96-sweep);
     pixel.setAttribute('fill',d<.09?'#f5ae71':d<.19?'#e87439':'#ba411b');
   }
   pathways.forEach(({mark,path,dot,badge,length},n)=>{
     const p=smooth((t-120-n*725)/830);
     mark.classList.toggle('lit',p>.05);
     path.style.strokeDashoffset=1-p;
     path.style.opacity=stage===0?1:.36;
     badge.style.opacity=.14+p*.86;
     badge.style.transform='scale('+(.83+.17*p+.28*Math.sin(p*Math.PI))+')';
     dot.style.opacity=(p>0&&p<1)?1:0;
     if(p>0&&p<1&&length){
       const pt=path.getPointAtLength(length*p);
       dot.setAttribute('transform','translate('+pt.x+' '+pt.y+')');
     }
   });
   const q=t-starts[1];
   phases[1].style.setProperty('--swipe',smooth(q/720)*100+'%');
   laneHeads.forEach(e=>travel(e,smooth((q-570)/1020)));
   matches.forEach(e=>reveal(e,smooth((q-1490)/400)));
   const r=t-starts[2];
   const fold=smooth((r-320)/720);
   backup.style.opacity=1-.78*fold;
   kept.style.transform='scale('+(1+.18*Math.sin(fold*Math.PI))+')';
   travel(paths[0],smooth((r-1050)/1000));
   reveal(merge[0],smooth(r/320));
   reveal(merge[1],smooth((r-1990)/510));
   options.style.setProperty('--picked',stage===3?'var(--rust)':'');
   options.style.setProperty('--check',stage===3?'white':'');
   const h=t-starts[3];
   phases[3].style.setProperty('--shine',smooth(h/820)*.33);
   reveal(outcome,smooth(h/700));
   chip.style.transform='scale('+(1+.24*Math.sin(smooth(h/820)*Math.PI))+')';
 }
 const play=one('[data-play]');
 function run(now){
   if(stamp)t=(t+Math.min(now-stamp,100))%duration;
   stamp=now;render();raf=requestAnimationFrame(run);
 }
 function sync(){
   cancelAnimationFrame(raf);stamp=0;
   demo.classList.toggle('paused',paused);
   play.setAttribute('aria-label',paused?'播放动画':'暂停动画');
   play.querySelector('span').textContent=paused?'播放':'暂停';
   if(inView&&!document.hidden&&!paused)raf=requestAnimationFrame(run);
 }
 steps.forEach((el,i)=>el.addEventListener('click',()=>{
   t=paused ? (starts[i+1]??duration)-720 : starts[i];
   render();sync();
 }));
 play.addEventListener('click',()=>{paused=!paused;sync()});
 one('[data-reset]').addEventListener('click',()=>{t=0;paused=false;render();sync()});
 motion.addEventListener('change',()=>{paused=motion.matches;t=paused?duration-500:0;render();sync()});
 document.addEventListener('visibilitychange',sync);
 one('.sp-controls').hidden=false;
 layout();sync();
 new ResizeObserver(layout).observe(demo);
 document.fonts.ready.then(layout);
 new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()},{threshold:0}).observe(host);
})();

(() => {
 'use strict';
 const root = document.getElementById('session-lab');
 const el = id => root.querySelector('#'+id);
 const samples = ['沿用昨天那个 Codex 会话。','首页推荐位还是白屏，清了缓存也没用。','首页推荐位有个新需求，下周要支持按城市投放。','昨天那份汇报，帮我把今天的新增用户数也加进去。','汇报'];
 const hints=['','首页推荐位清了缓存还是白屏。','报表导出时还是白屏。'];
 // Only fictional, local stories. Days are relative, not tied to the system clock.
 const db=[
  ['home','Codex',1,'18:20','首页推荐位白屏','首页推荐位白屏，先看看是接口的问题还是缓存的问题。','接口返回正常。清一下缓存，看看推荐位能不能显示。'],
  ['deck','Pi',1,'17:15','项目汇报','第 6 页这个数先空着，明天补。','项目汇报第 6 页已经给明天的新增用户数留好了位置。'],
  ['dept','Pi',1,'15:30','部门汇报','把各组的招聘进度补到部门汇报里。','部门汇报已更新，招聘计划还差一个到岗日期。'],
  ['export','Codex',1,'14:00','报表导出白屏','下载报表时，页面怎么变成白屏了？','报表导出接口超时后，下载页没有处理异常。'],
  ['minutes','Claude Code',0,'10:30','需求评审纪要','整理早上的需求评审会议纪要，标一下负责人。','已整理会议纪要，等待测试同学确认排期。'],
  ['pop','Codex',3,'12:10','推荐位点击埋点','首页推荐位新增点击埋点，曝光量需要按渠道统计。','点击事件里已加入渠道字段，等下一版验证。'],
  ['board','Claude Code',4,'15:50','数据看板访问量','数据看板访问量一直是零，帮忙查查。','数据看板的访问量统计延迟了，已补跑。'],
  ['sign','Pi',6,'09:45','登录验证码','手机登录收不到短信验证码，帮我排查一下。','短信网关返回超时，要再查一次发送日志。']
 ].map(([id,agent,day,time,title,user,reply])=>({id,agent,day,time,title,user,reply}));
 const icon={'Pi':'pi','Codex':'codex','Claude Code':'claude'};
 const ignore=new Set('昨天 昨晚 今天 明天 还是 个数 先看 以前 那个 这个 一下 继续 问题 怎么 帮我 那份 先把 最近 继续 接着 上次 之前 查查 帮忙 一个 处理 帮忙 新需 需求 要支 持按 有个 新增功能 把今 天的 需要 下周 会话 沿用 支持 也加 再查 起来 之前 帮我'.split(' '));
 const norm=s=>s.normalize('NFKC').toLowerCase().trim();
 function tokens(text){
   const out=[];
   for (const word of norm(text).match(/[a-z0-9]+|[\u3400-\u9fff]+/g)||[]) {
     if (/^[a-z0-9]/.test(word)){out.push(word);continue;}
     for(let i=0;i<word.length-1;i++){
       const t=word.slice(i,i+2);if(!ignore.has(t))out.push(t);
     }
   }
   return out;
 }
 // A small lexical BM25 implementation for this article only.
 const freq=new Map();
 const avg=db.reduce((n,row)=>{
   const terms=tokens([row.title,row.user,row.reply].join(' '));
   row.tf=new Map();row.size=terms.length;
   for(const t of terms)row.tf.set(t,(row.tf.get(t)||0)+1);
   for(const t of row.tf.keys())freq.set(t,(freq.get(t)||0)+1);
   return n+terms.length;
 },0)/db.length;
 function bm25(row,words){
   let score=0;
   for(const t of words){
     const count = row.tf.get(t)||0;
     if(!count)continue;
     const df=freq.get(t);
     score+=Math.log(1+(db.length-df+.5)/(df+.5))*(count*2.2)/(count+1.2*(.25+.75*row.size/avg));
   }
   return score;
 }
 function lookup(raw){
   const q=norm(raw);
   const agent=/codex/.test(q)?'Codex':/claude/.test(q)?'Claude Code':/\bpi\b/.test(q)?'Pi':null;
   const days=/昨[天晚]/.test(q)&&!/昨天的(数据|新增|访问|用户)/.test(q)?1:/今天.*(窗口|会话|聊过)/.test(q)?0:null;
   const words=new Set(tokens(q.replace(/codex|claude(\s*code)?|\bpi\b/g,' ')));
   const pool=db.filter(x=>(!agent||agent===x.agent)&&(days===null||days===x.day));
   let list=pool.map(row=>({row,score:bm25(row,words)}));
   if(list.some(x=>x.score>0)||(!agent&&days===null))list=list.filter(x=>x.score>0);
   list.sort((a,b)=>b.score-a.score||a.row.day-b.row.day||b.row.time.localeCompare(a.row.time));
   return {words,rows:list.slice(0,5).map(x=>x.row),filters:[days===1?'昨天':days===0?'今天':'',agent].filter(Boolean)};
 }
 const build=(tag,cls='',text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
 function highlight(n,text,words){
   const bits=Array(text.length).fill(false);
   for (const w of words) {
     if(w.length<2)continue;
     for(let p=norm(text).indexOf(w);p>=0;p=norm(text).indexOf(w,p+1))bits.fill(true,p,p+w.length);
   }
   for(let i=0,j;i<bits.length;i=j) {
     j=i+1;while(j<bits.length&&bits[j]===bits[i])j++;
     const part=text.slice(i,j);
     n.append(bits[i]?build('mark','',part):document.createTextNode(part));
   }
 }
 function hit(row,words){
   const box=build('details','row');
   const summary=build('summary');
   const size='http://www.w3.org/2000/svg';
   const svg=document.createElementNS(size,'svg'),use=document.createElementNS(size,'use');
   svg.setAttribute('aria-hidden','true');svg.setAttribute('viewBox','0 0 40 40');use.setAttribute('href','#'+icon[row.agent]);svg.append(use);
   const title=build('b');highlight(title,row.title,words);
   const time=(row.day===0?'今天':row.day===1?'昨天':row.day+' 天前')+' '+row.time;
   const excerpt=build('span','hit');
   const excerptScore = s=>tokens(s).filter(x=>words.has(x)).length;
   const reply=excerptScore(row.reply)>=excerptScore(row.user);
   excerpt.append((reply?row.agent:'我')+' · ');highlight(excerpt,reply?row.reply:row.user,words);
   const arrow=build('i','arrow');arrow.setAttribute('aria-hidden','true');
   summary.append(svg,title,build('small','',time),arrow,excerpt);
   const convo=build('div','turns');
   [[row.user,'我'],[row.reply,row.agent]].forEach(([s,actor])=>{
     const p=build('p');p.append(build('span','',actor));highlight(p,s,words);convo.append(p);
   });
   box.append(summary,convo);return box;
 }
 for(const row of [...db].sort((a,b)=>a.day-b.day||b.time.localeCompare(a.time)))el('all-list').append(hit(row,new Set()));
 const input=el('session-request'), results=el('candidates'), verdict=el('decision');
 const presetButtons=[...root.querySelectorAll('[data-sample]')], hintButtons=[...root.querySelectorAll('[data-ctx]')];
 let ctx=0,lastKey=null,manual=null;
 const flash=n=>{n.classList.remove('pop');void n.offsetWidth;n.classList.add('pop')};
 function decide(q,rows,words){
    const suggest=(row,why)=>['接着「'+row.title+'」聊',why];
    if(!q)return ['等你输入需求','可以写一句工作里的话，也可以点上方的示例。'];
    if(manual)return suggest(manual,'你刚刚选中了 '+manual.agent+' 的这段对话。这里仅预览，不会发送消息。');
    if(/新需求|新功能|另开|新开|新建会话|按城市投放/.test(q)){
      return ['新开一段会话',/城市/.test(q)&&rows.some(r=>r.id==='home')?'旧对话在排查白屏，这次要做按城市投放。两件事都和推荐位有关，目标变了。':'这句话明确提出了新任务。即使搜到同一个模块的旧对话，也建议单独处理。'];
    }
    if(!rows.length)return ['没有找到匹配的会话','示例库里没有对应的记录。可以换个关键词，或者展开下面的示例库看看。'];
    const first=rows[0], noWords=!rows.some(r=>bm25(r,words)>0);
    if(/白屏/.test(q)&&(/推荐位|首页/.test(q)||/导出|报表/.test(q))){
      const id=/导出|报表/.test(q)?'export':'home';
      const same=rows.find(x=>x.id===id);
      if(same)return suggest(same,id==='home'?'上次查到接口正常，建议清缓存。这次反馈了清缓存后的结果，正好接着排查。':'同一个导出页面仍然白屏，可以接着上次发现的接口超时往下查。');
    }
    if(/新增用户|用户数|第.{0,1}6.{0,1}页/.test(q)&&first.id==='deck')return suggest(first,'Pi 在项目汇报里说过，第 6 页给新增用户数留了位置。');
    if(q==='汇报')return ['要改哪份汇报？','昨天写过两份汇报。点上面的「补汇报」，看看多给一个线索后会怎样。',rows];
    const ref=rows.find(row=>row.id===['','home','export'][ctx]);
    if(ref&&(noWords||(/白屏/.test(q)&&!/首页|推荐位|导出|报表/.test(q))))return suggest(ref,'你上一句提到'+(ctx===1?'首页推荐位':'报表导出')+'，和 '+ref.time+' 的对话对上了。切换前一句，看看建议怎么变。');
    if(rows.length>1 && (noWords||!/(新增用户|招聘|用户数|招聘进度|第.{0,1}6.{0,1}页|项目汇报|部门汇报|首页推荐位白屏|埋点)/.test(q))){
      const pair=rows.length===2&&rows.every(r=>r.day===1&&r.agent==='Codex');
      return [pair?'昨天的哪一个？':'你说的是哪一段？',pair?'昨天有两段 Codex 会话都在查白屏。只知道时间和 Agent，还分不清你要接着查哪个。':'有好几段对话符合条件。可以补充前文，或者直接选一段。',rows];
    }
    if(noWords&&rows.length===1)return suggest(first,'给出的时间和 Agent 在示例库中只对应这一段对话。');
    if(rows.length===1&&/继续|接着|上次|还是|再试|接上|昨天|接下来/.test(q))
      return suggest(first,'示例里只有这段对话和你提到的内容相符。展开原话，确认是不是同一件事。');
    return ['要接着这段对话吗？','最相关的记录是「'+first.title+'」。只凭关键词，还不能确定这次要做的是不是原来的事。',rows];
 }
 function render(){
   const q=norm(input.value);
   for(const b of presetButtons)b.setAttribute('aria-pressed',String(q===norm(samples[+b.dataset.sample])));

   const {rows,words,filters}=lookup(q);
   const showContext=/(白屏|codex|推荐位|报表)/.test(q);
   if(!showContext)ctx=0;
   for(const b of hintButtons)b.setAttribute('aria-pressed',String(+b.dataset.ctx===ctx));
   el('contextLine').hidden=!showContext;
   el('previous').hidden=!showContext;
   if(q!==lastKey){
      results.replaceChildren(...rows.map(r=>hit(r,words)));
      if(!rows.length)results.append(build('p','empty',q?'没有匹配项。试试“汇报”“推荐位”或“白屏”。':'输入一句话，看看能搜到哪些对话。'));
      el('count').textContent=[...filters,rows.length+' 段'].join(' · ');
      flash(results);lastKey=q;
   }
   el('previous').textContent=ctx?'上一句 · “'+hints[ctx]+'”':'当前没有上文';
   const [title,reason,choices]=decide(q,rows,words);
   verdict.replaceChildren(build('h4','',title),build('p','',reason));
   const controls=build('div','choice');
   if(choices)for(const row of choices){
     const b=build('button','',row.title);b.type='button';
     b.addEventListener('click',()=>{manual=row;render();verdict.focus({preventScroll:true})});controls.append(b);
   }
   if(manual){
     const b=build('button','','重新选择');b.type='button';
     b.addEventListener('click',()=>{manual=null;render();verdict.querySelector('button')?.focus({preventScroll:true})});controls.append(b);
   }
   if(controls.childElementCount)verdict.append(controls);
   flash(verdict);
 }
 function grow(){input.style.height='auto'; input.style.height=Math.max(input.scrollHeight,28)+'px'}
 function run(){manual=null;grow();render()}
 function choose(i){ctx=0;input.value=samples[i];run()}
 el('ask').addEventListener('submit',e=>{e.preventDefault();run();flash(results)});
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&!e.shiftKey&&e.keyCode!==229){e.preventDefault();el('ask').requestSubmit()}});
 input.addEventListener('input',e=>{if(!e.isComposing)run()});input.addEventListener('compositionend',run);
 hintButtons.forEach(b=>b.addEventListener('click',()=>{ctx=+b.dataset.ctx;run()}));
 presetButtons.forEach(b=>b.addEventListener('click',()=>choose(+b.dataset.sample)));
 el('resetSample').addEventListener('click',()=>{lastKey=null;el('all-sessions').open=false;el('all-list').querySelectorAll('details').forEach(n=>n.open=false);choose(4)});
 window.addEventListener('resize',grow);verdict.tabIndex=-1;
 choose(4);
})();
}

// Intro: one set of pixels carries the request through four silhouettes.
// Reuse the cover's palette, small glyphs and FA paths. No network or image assets.
(() => {
 const root=document.getElementById('fa-butler');
 if(!root || !document.documentElement.hasAttribute('data-article') || senderOnly)return;
 const canvas=root.querySelector('canvas'), c=canvas.getContext('2d'), toggle=root.querySelector('button');
 const tau=2*Math.PI, cycle=10.6;
 let seed=412;
 const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const between=(t,start,end)=>ease((t-start)/(end-start));
 const hit=(path,x,y)=>c.isPointInPath(path,x,y,'evenodd');
 const speech=new Path2D('M-82 -82H77Q111 -82 111 -47V29Q111 63 77 63H-15L-65 100L-58 63H-82Q-113 63 -113 29V-48Q-113 -82 -82 -82Z');
 const mark=[...document.querySelectorAll('#fa path')].map(p=>new Path2D(p.getAttribute('d')));
 const terminal=new Path2D('M-93 -85H93Q117 -85 117 -61V61Q117 85 93 85H-93Q-117 85 -117 61V-61Q-117 -85 -93 -85Z M-104 -49H104V-43H-104Z M-59 -13L-44 -25L-5 14L-44 53L-59 40L-31 14Z M1 37H57V53H1Z');
 const page=new Path2D('M-67 -109H30L81 -58V94Q81 109 66 109H-66Q-81 109 -81 94V-94Q-81 -109 -67 -109Z M26 -96L69 -54H26Z M-50 -69H4V-59H-50Z M-50 -41H4V-31H-50Z M-54 27L-40 12L-15 37L35 -13L50 1L-15 66Z');
 function sample(step,inside){
  const pixels=[];
  for(let i=-Math.floor(150/step);i<=150/step;i++){
   for(let j=-Math.floor(116/step);j<=116/step;j++){
    const x=i*step,y=j*step;
    if(!inside(x,y))continue;
    const tone=.59+.16*Math.sin(x*.044+y*.026)+.105*Math.cos(y*.068)+.095*Math.cos(x*.051-y*.055)-y*.0012+.09*random();
    const ink=Math.floor(clamp(tone,.1,.999)*coverInks.length);
    pixels.push({x,y,w:step*(.65+.31*tone),color:coverInks[ink]});
   }
  }
  return pixels;
 }
 const fields=[
  sample(4,(x,y)=>hit(speech,x,y)&&(Math.abs(x)>60||Math.hypot(x-44*Math.round(x/44),y+8)>12)),
  sample(3.4,(x,y)=>mark.some(path=>hit(path,x*1.33+181,y*1.33+109))),
  sample(4,(x,y)=>hit(terminal,x,y)&&!(y<-51&&x<-50&&x>=-104&&Math.hypot(x-20*Math.round(x/20),y+64)<6)),
  sample(3.7,(x,y)=>hit(page,x,y))
 ];
 const count=Math.max(...fields.map(f=>f.length));
 const dust=Array.from({length:count},(_,i)=>{
  const angle=tau*random(), r=Math.sqrt(random());
  return {homes:fields.map(f=>f[Math.floor(i*f.length/count)]),delay:.14*i/count+.19*random(),
          dx:Math.cos(angle)*r,dy:Math.sin(angle)*r,seed:random()};
 });
 let width=720, elapsed=0, paused=false, visible=false, frame=0, last=0;
 function square(x,y,size){
  c.fillRect(x-size/2,y-size/2,size,size);
 }
 function silhouette(t,stage,progress){
  let previous;
  const spread=Math.min(width*.27,width/2-168);
  for(const p of dust){
   const f=between(progress,p.delay,p.delay+.67);
   const a=p.homes[stage], b=p.homes[(stage+1)%fields.length];
   const still=f===0?a:f===1?b:null;
   if(still&&still===previous)continue;
   previous=still;
   const burst=4*f*(1-f);
   const x=mix(a.x,b.x,f)+burst*(p.dx*spread+26*Math.sin(a.y/44));
   const y=mix(a.y,b.y,f)*(1-burst*.56)+burst*(p.dy*89+12*Math.cos(x/48));
   const glint=1+.045*Math.sin(t*3-x*.04-y*.019);
   const size=mix(a.w,b.w,f)*glint*(1-burst*(.25+.5*p.seed));
   c.fillStyle=f<p.seed?a.color:b.color;
   square(x,y,size);
  }
 }
 function icon(index,x,y,pitch){
  const rows=motifs[index];
  rows.forEach((row,j)=>{
   for(let i=0;i<row.length;i++)if(row[i]==='1')
    square(x+(i-(row.length-1)/2)*pitch,y+(j-(rows.length-1)/2)*pitch,pitch*.85);
  });
 }
 function trace(curve,part,strong){
  c.beginPath();c.moveTo(curve[0],curve[1]);c.bezierCurveTo(...curve.slice(2));
  c.lineWidth=strong?1.45:1;
  c.strokeStyle=strong?'#cf572b':'#bf8e685e';c.stroke();
  if(part<=0||part>=1)return;
  const [x,y]=along(curve,part);
  for(const [r,color] of [[12,'#ed763533'],[6,'#ce5326'],[3,'#fff6d9']]){
   c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
  }
 }
 // The three incoming signals meet at FA. Only the chosen route carries on.
 function signals(t){
  const input=1-between(t,3.32,4.29)+between(t,cycle-.71,cycle);
  const output=between(t,1.58,2.48)*(1-between(t,4.53,5.33));
  const reach=Math.min(width/2-48,303);
  const margin=119+between(t,1.3,2.54)*28-between(t,3.78,4.9)*21-between(t,cycle-1.34,cycle)*7;
  for(const sign of [-1,1]){
   const alpha=sign<0?input:output;
   if(!alpha)continue;
   for(let i=-1;i<2;i++){
    const y=98*i+4*Math.sin(t*tau*3/cycle+i), x=sign*(reach-Math.abs(i)*Math.min(29,(reach-176)*.5));
    const edge=x-sign*28, join=sign*margin, mid=(edge+join)/2;
    const route=sign<0?[edge,y,mid,y,mid,-4,join,-4]:[join,-4,mid,-4,mid,y,edge,y];
    const on=sign<0?i===0:i===0&&t>=2.54;
    c.globalAlpha=alpha;
    trace(route,sign<0?between(t,.16+.32*(i+1),1.62+.36*(i+1)):on?between(t,2.61,3.95):0,on);
    c.fillStyle=on?'#ba421d':'#de7950';
    icon((sign<0?[0,2,1]:[4,5,3])[i+1],x,y,on?4.1:3.35);
   }
  }
  c.globalAlpha=1;
 }
 function star(x,y,size){
  for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)
   if(Math.sqrt(Math.abs(i))+Math.sqrt(Math.abs(j))<2.36)square(x+i*size,y+j*size,size*.87);
 }
 function finish(t){
  const shine=between(t,4.92,5.62)*(1-between(t,cycle-1.37,cycle-.45));
  if(!shine)return;
  const reach=Math.min(width*.36,228);
  c.globalAlpha=shine;
  for(let k=0;k<6;k++){
   const side=k%2?1:-1;
   const x=side*reach*[.88,.73,1.27,1.28,.74,.92][k];
   const y=[-56,-85,3,-14,82,64][k];
   c.fillStyle=k===1||k===4?'#d95f2a':'#eb9a68';
   star(x,y,[2.3,3.7,1.5,1.8,3,2.5][k]*(.82+.18*Math.sin(k+t*3.3)));
  }
  c.globalAlpha=1;
 }
 function draw(){
  const t=reduced.matches?3.42:elapsed%cycle;
  const stage=[2.54,4.93,7.24].filter(end=>t>=end).length;
  const progress=ease((t-[1.23,3.73,6.04,cycle-1.31][stage])/[1.31,1.2,1.2,1.31][stage]);
  const beat=t<3.06?'discover':t<6.54?'delegate':t<8.29?'deliver':'time';
  if(root.dataset.stage!==beat)root.dataset.stage=beat;
  c.clearRect(-width/2,-150,width,300);
  signals(t);silhouette(t,stage,progress);finish(t);
 }
 function resize(){
  const dpr=Math.min(devicePixelRatio||1,2.5);
  canvas.width=Math.round(canvas.clientWidth*dpr);
  canvas.height=Math.round(canvas.clientHeight*dpr);
  if(!canvas.height)return;
  const scale=canvas.height/300;
  width=canvas.width/scale;
  c.setTransform(scale,0,0,scale,canvas.width/2,canvas.height/2);
  draw();
 }
 function paint(now){
  if(!last||now-last>=32){
   if(last)elapsed+=Math.min(90,now-last)/1000;
   last=now;draw();
  }
  frame=requestAnimationFrame(paint);
 }
 function sync(){
  cancelAnimationFrame(frame);last=0;
  toggle.hidden=reduced.matches;
  if(reduced.matches){draw();return}
  if(visible&&!paused&&!document.hidden)frame=requestAnimationFrame(paint);
 }
 toggle.addEventListener('click',()=>{
  paused=!paused;
  toggle.classList.toggle('paused',paused);
  toggle.setAttribute('aria-label',paused?'继续播放工作管家动画':'暂停工作管家动画');
  sync();
 });
 new ResizeObserver(resize).observe(canvas);
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;sync();
 },{threshold:.1}).observe(canvas);
 document.addEventListener('visibilitychange',sync);
 reduced.addEventListener('change',sync);
})();
