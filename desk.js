(() => {
  const icon = key => '<svg class="fdI fdI-'+key+'" aria-hidden="true"><use href="#'+key+'"/></svg>';
  const messages = [
    {
      name:'陈晨', src:'fs', channel:'飞书私聊', time:'09:01', title:'补充项目汇报',
      text:'昨天那份汇报，帮我把今天的新增用户数也加进去。',
      history:[['陈晨','明天的项目会，想看下这两天的用户增长。','昨天 17:20'],['我','好，我先把汇报整理出来。','昨天 17:21']],
      agent:'Pi', targets:[
        ['项目汇报初稿','昨天 17:42','汇报第 6 页已经给明天的新增用户数留好了位置。'],
        ['部门汇报','昨天 18:12','已汇总各组本月的项目进度，部门例会的材料整理好了。']
      ],
      result:'今天新增 104 人，比昨天多了 18 人。',file:'项目汇报.pptx',
      slide:'汇报第 6 页已更新'
    },
    {
      name:'小周', src:'dd', channel:'钉钉 · 项目群', time:'09:02', title:'整理会议纪要',
      text:'@你 帮我整理下昨天的会议纪要，把会上说的三件待办也列出来。',
      history:[['小周','昨天项目会的录音已经发到群里了。','08:49'],['小林','纪要里记得带上会后的分工。','08:51']],
      agent:'Pi', targets:[['会议纪要','昨天 16:20','已按议题整理了项目会的录音，还有三项待办需要补充。']],
      result:'列出三项待办。核对新增用户数，更新汇报第 6 页，发给项目组确认。', file:'会议纪要.md',slide:'已整理会议纪要'
    },
    {
      name:'张伟', src:'dd', channel:'钉钉 · 产品研发群', time:'09:03', title:'排查报表导出失败',
      text:'@你 线上有用户反馈报表导出失败了，帮忙看下，挺急的。',
      history:[['小林','下载报表时，页面变成一片空白。','09:02'],['张伟','重新试了一次，还是白屏。','09:03:30']],
      agent:'Codex', targets:[['用户报表导出','昨天 16:35','下载接口已接入用户统计页。']],
      result:'导出超时后页面被清空。已补充回归测试，覆盖超时提示和原页面保留。', file:'排查记录.md', slide:'已定位到导出超时'
    },
    {
      name:'李明', src:'fs', channel:'飞书 · 数据平台群', time:'09:12', title:'检查数据看板',
      text:'昨天上线的那个数据看板，今天的访问量怎么还是零？负责这块的同学能排查一下吗？',
      history:[['李明','新看板已经上线了。','昨天 15:33'],['小林','我在手机上打开过两次。','09:10']],
      agent:'Codex',targets:[['数据看板上线','昨天 15:32','已接入按小时汇总的访问量指标。']],
      result:'访问日志中已有记录，汇总任务还没跑完。下一次更新后再核对看板。', file:'访问量排查.md',slide:'已核对数据来源'
    }
  ];
  const action = (key,label,style='',extra='') =>
    '<button type="button" class="fdBtn '+style+'" data-fd="'+key+'" '+extra+'>'+label+'</button>';
  const avatar = name => '<span class="fdAvatar" aria-hidden="true" data-who="'+name+'">'+name.slice(-1)+'</span>';
  const people = m => icon(m.src)+'<b>'+m.name+'</b><span>'+m.channel+'</span><time>'+m.time+'</time>';
  const bubble = ([name,txt,stamp],latest=false) =>
    '<div class="fdChat '+(name==='我'?'fdMine':'')+' '+(latest?'fdLatest':'')+'">'+avatar(name)+
    '<div><div class="fdFrom">'+name+' <time>'+stamp+'</time></div><div class="fdBubble">'+txt+'</div></div></div>';
  const agent = m => icon(m.agent.toLowerCase())+m.agent;
  document.querySelectorAll('.faDesk').forEach(host => {
    if (host.dataset.ready) return;
    host.dataset.ready='true';
    const route = host.dataset.mode==='route';
    const start = () => messages.map(()=>({step:route?'choose':'view',choice:0}));
    let work=start(), active=0;
    function render(focus) {
      const m=messages[active], s=work[active];
      const {step,choice}=s;
      const pending=work.filter(w=>w.step==='view'||w.step==='choose').length;
      const sidebar = messages.map((row,i)=>{
        const state = work[i].step;
        const tag = (state==='done'||state==='history')?'已完成':state==='skip'?'已忽略':'';
        return action('row-'+i,
          '<span class="fdLine">'+icon(row.src)+'<b>'+row.name+'</b><span>'+row.channel+'</span><time>'+row.time+'</time></span>'+
          '<span class="fdSub">'+row.title+(tag?'<span>'+tag+'</span>':'')+'</span><span class="fdExcerpt">'+row.text+'</span>',
          'fdRow','aria-pressed="'+(i===active)+'" aria-label="'+row.name+'，'+row.title+(tag?'，'+tag:'')+'"');
      }).join('');
      let body, buttons;
      const back = action('back',icon('chev')+'返回消息','fdBack');
      if(step==='view'||step==='history'){
        const now = bubble([m.name,m.text,m.time],true);
        const chat = active===2?bubble(m.history[0])+now+bubble(m.history[1]):
          bubble(m.history[0])+bubble(m.history[1])+now;
        body='<div class="fdConversation">'+chat+'</div>';
        buttons=step==='history'?action('show','返回结果'):action('skip','忽略')+action('choose','选择会话'+icon('next'),'fdPrimary');
      }else if(step==='choose'){
        const options = [...m.targets, ['新建会话','','单独处理这条需求']].map(([title,stamp,quote],i)=>{
          const fresh = i===m.targets.length;
          return action('pick-'+i,'<span class="fdRadio"></span><span class="fdOptionBody"><span class="fdLine">'+
            agent(m)+'<strong>'+title+'</strong><time>'+stamp+'</time></span>'+
            (fresh?'':'<span class="fdQuote">“'+quote+'”</span>')+'</span>',
            'fdOption','aria-pressed="'+(i===choice)+'"');
        }).join('');
        body='<div class="fdExcerptFull">'+m.text+'</div><div class="fdLabel">'+icon('chat')+'选择会话</div><div class="fdOptions">'+options+'</div>';
        buttons=back+action('confirm',choice===m.targets.length?'新建并转发':'确认转发'+icon('next'),'fdPrimary');
      }else if(step==='skip'){
        body='<div class="fdExcerptFull">'+m.text+'</div><div class="fdNotice">'+icon('mail')+'这条消息已忽略，未交给 Agent。</div>';
        buttons=action('back',icon('rerun')+'移回收件箱');
      }else{
        const fresh = choice===m.targets.length;
        const target=fresh?m.title:m.targets[choice][0];
        const alternate=!active&&choice===1;
        const chart='<div class="fdGraph">'+[['昨天',86],['今天',104]].map(([d,n])=>
          '<div><span>'+d+'</span><span class="fdBar" style="--n:'+n+'"></span><b>'+n+' 人</b></div>').join('')+'</div>';
        body='<div class="fdDestination">'+agent(m)+'<strong>'+target+'</strong><span>'+(fresh?'新建会话':'继续会话')+'</span></div>'+
        '<div class="fdReport"><div class="fdLine">'+icon('folder')+(alternate?'部门汇报.pptx':m.file)+'</div>'+
        '<div class="fdReportTitle">'+(alternate?'部门汇报已补充用户数据':m.slide)+'</div>'+
        (!active?chart:'')+'<div>'+m.result+'</div></div>';
        buttons=action('history','查看原消息')+action('again',icon('rerun')+'重新选择会话');
      }
      const status = {view:'待处理',choose:'待确认',done:'已完成',history:'已完成',skip:'已忽略'}[step];
      host.innerHTML='<div class="fdShell"><div class="fdTitle"><div class="fdLights" aria-hidden="true"><i></i><i></i><i></i></div>'+
        '<span class="fdBrand">'+icon('fa')+'Final Agent</span>'+action('reset',icon('rerun')+'重置示例','fdReset')+'</div>'+
        '<div class="fdGrid"><div class="fdInbox"><div class="fdInboxHead">'+icon('mail')+'收件箱 <span>'+pending+'</span></div>'+
        '<div class="fdRows" role="group" aria-label="切换收件箱消息">'+sidebar+'</div></div>'+
        '<div class="fdMain" data-step="'+step+'"><div class="fdTop"><div class="fdName">'+m.title+
        '<span class="fdStatus" role="status">'+status+'</span></div><div class="fdLine fdMeta">'+people(m)+'</div></div>'+
        '<div class="fdContent">'+body+'</div><div class="fdFoot">'+buttons+'</div></div></div></div>';
      if(focus){
        const node=host.querySelector('[data-fd="'+focus+'"]');
        if(node) node.focus({preventScroll:true});
      }
    }
    host.addEventListener('click',e=>{
      const btn=e.target.closest('[data-fd]');
      if(!btn)return;
      const key=btn.dataset.fd;
      const s=work[active];
      let focus=key;
      if(key==='reset'){work=start();active=0;}
      else if(key.startsWith('row-'))active=Number(key.slice(4));
      else if(key.startsWith('pick-'))s.choice=Number(key.slice(5));
      else if(key==='history'){s.step='history';focus='show';}
      else if(key==='show'){s.step='done';focus='history';}
      else if(key==='back'){s.step='view';focus='choose';}
      else if(key==='skip'){s.step='skip';focus='back';}
      else if(key==='confirm'){s.step='done';focus='again';}
      else if(key==='choose'||key==='again'){s.step='choose';focus='pick-'+s.choice;}
      render(focus);
    });
    render();
  });
})();
