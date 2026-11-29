const DATA = {"stages": [{"name": "准备", "ai": "整理资料与起草练习内容", "person": "核对来源和适用范围", "evaluation": "备课与核对的总时间"}, {"name": "培训", "ai": "提供模拟提问内容", "person": "组织讨论与现场辅导", "evaluation": "表达准确性与理解情况"}, {"name": "答疑", "ai": "整理重复问题供共同审核", "person": "确认答复并更新资料版本", "evaluation": "返工与重复问题记录"}, {"name": "回顾", "ai": "整理不含身份信息的反馈", "person": "调整工作与辅导安排", "evaluation": "工作负担与获得帮助的感受"}], "weeks": [["第1周", "了解需求", "负责人邀请员工自愿交流，团队一起确定需要优先处理的问题。", "支持需求与问题处理约定"], ["第2周", "共同审核", "负责人在工作时间内安排30分钟共同审核，团队用资料样本练习来源核对和表达调整。", "审核记录与资料版本"], ["第3周", "同事辅导", "有经验的同事轮流提供辅导，团队按不同学习需要安排个别帮助，并整理重复问题。", "辅导安排与问题清单"], ["第4周", "反馈调整", "负责人根据匿名学习反馈和工作记录，检查耗时、返工和员工感受，再调整下一轮安排。", "流程调整建议与反馈摘要"]], "roadmap": [["1-3个月", "每周两次、每次20分钟工作英语练习", "每月一次三分钟岗位介绍及反馈记录"], ["4-6个月", "完成培训资料样本并核对来源", "一份样本及来源核对记录"], ["7-12个月", "桌面推演；获组织授权后开展现场试行", "步骤与责任检查记录；现场试行的耗时、返工与员工反馈"], ["13-24个月", "整理管理改进经验并评估职责发展", "两个管理改进案例及季度回顾记录"]], "roadNames": ["工作英语", "AI备课与核对", "流程检查与试行", "整理管理案例"], "capabilities": [["授课与团队管理", "管理18位渠道经理，对接三家银行业务", "培训资料样本与参与者反馈"], ["英语与跨文化沟通", "优先加强业务英语与跨文化沟通能力", "岗位介绍与交流反馈"], ["AI使用与资料核对", "结合培训备课学习AI使用与资料核对方法", "资料样本及来源核对记录"], ["员工支持与变革管理", "把团队管理经验用于共同审核和同事辅导", "流程推演与现场试行评价"]]};
const byId=id=>document.getElementById(id);
function tabGroup(selector,select,orientation='horizontal'){
  const buttons=[...document.querySelectorAll(selector)];
  function activate(index,focus=false){
    buttons.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1;});
    select(index);if(focus)buttons[index].focus();
  }
  buttons.forEach((b,i)=>{
    b.addEventListener('click',()=>activate(i));
    b.addEventListener('keydown',ev=>{
      const nextKey=orientation==='vertical'?'ArrowDown':'ArrowRight';
      const prevKey=orientation==='vertical'?'ArrowUp':'ArrowLeft';
      let n=i;
      if(ev.key===nextKey)n=(i+1)%buttons.length;
      else if(ev.key===prevKey)n=(i+buttons.length-1)%buttons.length;
      else if(ev.key==='Home')n=0;
      else if(ev.key==='End')n=buttons.length-1;
      else return;
      ev.preventDefault();activate(n,true);
    });
  });activate(0);
}
tabGroup('[data-stage]',i=>{
  const s=DATA.stages[i];
  byId('workflow-panel').setAttribute('aria-labelledby','stage-'+i);
  byId('workflow-panel').querySelector('h3').textContent=s.name+'环节';
  byId('flow-ai').textContent=s.ai;
  byId('flow-person').textContent=s.person;
  byId('flow-evaluation').textContent=s.evaluation;
});
tabGroup('[data-week]',i=>{
  const w=DATA.weeks[i];
  byId('week-panel').setAttribute('aria-labelledby','week-'+i);
  byId('week-title').textContent=w[0]+' · '+w[1];
  byId('week-copy').textContent=w[2];
  byId('week-output').textContent=w[3];
},'vertical');
tabGroup('[data-road]',i=>{
  const r=DATA.roadmap[i];
  byId('road-panel').setAttribute('aria-labelledby','road-'+i);
  byId('road-title').textContent=DATA.roadNames[i];
  byId('road-action').textContent=r[1];
  byId('road-output').textContent=r[2];
});
const evidenceDescriptions=[["我担任银保渠道总监，管理18位渠道经理，负责深圳三家股份制银行的保险业务；授课和团队管理是我的经验优势。", "我会通过培训样本和参与者反馈，检查授课与团队管理能力的变化。", "世界经济论坛《未来就业报告2025》讨论了技术素养和人际技能，相关内容见参考文献[4]。"], ["我优先学习业务英语和跨文化沟通，学习内容会结合实际工作中的沟通需要。", "岗位介绍、交流反馈和季度回顾，将帮助我检查跨语言沟通能力的变化。", "世界经济论坛的技能展望和Gibbs反思循环支持这项学习安排，相关内容见参考文献[4][8]。"], ["我围绕银保培训备课，安排AI辅助起草、人员核对和资料版本管理。", "培训样本和来源核对记录，将帮助我检查AI使用与业务判断之间的分工。", "平安AskBob公开资料和社会技术系统研究提供了参考，相关内容见参考文献[1][2][3]。"], ["我把团队管理经验用于工作时间内的共同审核、同事轮流辅导和员工反馈。", "四周安排包含了解需求、共同审核、同事辅导和反馈调整，负责人会同时检查工作质量和员工感受。", "美国卫生与公众服务部员工福祉框架和Kotter变革框架提供了参考，相关内容见参考文献[6][7]。"]];
document.querySelectorAll('[data-evidence]').forEach(button=>button.addEventListener('click',()=>{
  const i=Number(button.dataset.evidence),r=DATA.capabilities[i],desc=evidenceDescriptions[i];
  byId('evidence-title').textContent=r[0];
  const body=byId('evidence-body');body.replaceChildren();
  const content=document.createElement('div');content.className='evidence-content';
  [['依据与来源',desc[0]],['发展成果要求',r[2]],['理论联系',desc[2]]].forEach(([title,text])=>{
    const h=document.createElement('h3');h.textContent=title;
    const p=document.createElement('p');p.textContent=text;content.append(h,p);
  });
  const status=document.createElement('p');status.className='evidence-status';status.textContent=desc[1];
  content.append(status);body.append(content);byId('evidence-dialog').showModal();
}));
document.querySelectorAll('[data-open-report]').forEach(b=>b.addEventListener('click',()=>{
  const dialog=byId('report-dialog'),frame=dialog.querySelector('iframe');
  if(!frame.getAttribute('src'))frame.setAttribute('src',frame.dataset.src);
  dialog.showModal();
}));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',event=>{
  const rect=dialog.getBoundingClientRect();
  if(event.target===dialog&&(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom))dialog.close();
}));
const menu=document.querySelector('.menu-button'),mobileNav=byId('mobile-nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));mobileNav.hidden=!open;});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mobileNav.hidden=true;menu.setAttribute('aria-expanded','false');}));
const navLinks=[...document.querySelectorAll('.desktop-nav a')];
const sections=[...document.querySelectorAll('#profile,#transformation,#wellbeing,#reflection')];
const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){navLinks.forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}}},{rootMargin:'-15% 0px -65% 0px'});
sections.forEach(s=>observer.observe(s));
byId('print-page').addEventListener('click',()=>window.print());
byId('export-workflow').addEventListener('click',()=>{
  const escape=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  function textLines(text,x,y,color='#16394b',fontSize=22){
    const lines=text.match(/.{1,11}/gu)||[''];
    return lines.map((line,i)=>`<text x="${x}" y="${y+i*33}" fill="${color}" font-size="${fontSize}">${escape(line)}</text>`).join('');
  }
  let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="860" viewBox="0 0 1440 860"><rect width="1440" height="860" fill="#eef4f6"/><g font-family="Microsoft YaHei,PingFang SC,sans-serif"><rect x="0" y="0" width="1440" height="150" fill="#102b3b"/><text x="64" y="70" fill="white" font-weight="700" font-size="36">银保培训与答疑：人机协作流程原型</text><text x="64" y="116" fill="#b8d5df" font-size="22">AI辅助起草 · 人员核对 · 团队共同审核</text>';
  DATA.stages.forEach((s,i)=>{const x=54+i*345;svg+=`<rect x="${x}" y="190" width="310" height="572" rx="14" fill="white"/><rect x="${x}" y="190" width="310" height="76" rx="14" fill="#087f83"/><text x="${x+24}" y="240" fill="white" font-size="30" font-weight="700">${s.name}</text>`;
    svg+=textLines('AI辅助任务',x+24,312,'#087f83',18)+textLines(s.ai,x+24,353);
    svg+=textLines('人员责任',x+24,466,'#087f83',18)+textLines(s.person,x+24,507);
    svg+=`<path d="M${x+24} 600H${x+286}" stroke="#cbdce2"/>`+textLines('评价重点',x+24,637,'#9a613e',18)+textLines(s.evaluation,x+24,678,'#16394b',20);
  });
  svg+='<text x="64" y="813" fill="#536873" font-size="19">INT6140 个人作品集｜依据：社会技术系统研究与平安2024年中期业绩资料</text></g></svg>';
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='INT6140_银保培训人机协作流程.svg';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
  byId('export-status').textContent='流程图已导出为SVG文件。';
});

