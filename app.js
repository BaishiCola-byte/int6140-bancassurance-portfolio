const DATA = {"stages": [{"name": "准备", "ai": "归纳资料与起草演练素材", "person": "核对来源及适用范围", "evaluation": "备课与核验总耗时"}, {"name": "培训", "ai": "提供模拟提问素材", "person": "组织讨论与现场辅导", "evaluation": "表达准确性与理解情况"}, {"name": "答疑", "ai": "归类重复问题供共审", "person": "确认答复并维护资料版本", "evaluation": "答复返工与重复问题记录"}, {"name": "复盘", "ai": "整理去标识化反馈", "person": "调整工作安排与辅导配置", "evaluation": "工作负担与支持感反馈"}], "weeks": [["第1周", "识别需求", "自愿收集支持需求，明确日常与紧急问题的处理方式。", "支持需求与问题处理约定"], ["第2周", "共审演练", "在工作时间内安排30分钟集中共审，围绕资料样本练习来源核验与表达调整。", "共审记录与资料版本"], ["第3周", "同伴辅导", "有经验员工轮换辅导，结合不同学习需求安排个别支持，定期归纳重复问题。", "辅导安排与问题清单"], ["第4周", "反馈调整", "以匿名学习反馈与全流程工作记录检查任务负担、返工情况和支持体验，调整下一轮安排。", "流程调整建议与反馈摘要"]], "roadmap": [["1-3个月", "每周两次、每次20分钟工作英语练习", "每月一次三分钟岗位介绍及反馈记录"], ["4-6个月", "完成培训资料样本并开展来源核验", "一份样本及来源核验记录"], ["7-12个月", "桌面推演；获组织授权后开展现场试行", "流程完整性记录；现场试行的耗时、返工与员工反馈"], ["13-24个月", "归纳管理改进经验并评估职责发展", "两个管理改进案例及季度复盘记录"]], "roadNames": ["工作英语", "AI备课与核验", "流程走查与试点", "管理案例沉淀"], "capabilities": [["授课与团队管理", "管理18位渠道经理，对接三家银行业务", "培训资料样本与参与者反馈"], ["英语与跨文化沟通", "优先拓展业务英语与跨文化沟通能力", "岗位介绍与交流反馈"], ["AI应用与信息核验", "围绕培训备课任务形成AI应用与核验方法", "资料样本及来源核验记录"], ["员工支持与变革管理", "将团队管理经验转化为共审与同伴辅导机制", "流程推演与现场试行评价"]]};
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
const evidenceDescriptions=[
  ['我担任银保渠道总监，管理18位渠道经理，业务覆盖深圳三家股份制银行；授课和团队管理是我的经验优势。','以岗位职责为能力基础，以培训样本与参与者反馈记录后续成长。','世界经济论坛《未来就业报告2025》的技术素养与人际技能分析；参见参考文献[4]。'],
  ['英语与跨文化沟通是我的优先发展方向，学习目标直接连接外籍客群的业务沟通需求。','以岗位介绍、交流反馈和季度复盘呈现跨语言沟通能力的发展。','世界经济论坛的技能展望与Gibbs反思循环；参见参考文献[4][8]。'],
  ['以银保培训备课为应用场景，设置AI辅助起草、专业核验与资料版本管理。','以资料样本及来源核验记录连接流程设计与专业判断。','平安AskBob公开应用资料与社会技术系统视角；参见参考文献[1][2][3]。'],
  ['以既有团队管理经验为基础，提出工作时间内共审、轮换辅导和员工反馈机制。','四周安排贯通需求识别、共审演练、同伴辅导和反馈调整，评价关注任务质量与员工体验。','美国卫生与公众服务部员工福祉框架与Kotter变革框架；参见参考文献[6][7]。']
];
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
  let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="860" viewBox="0 0 1440 860"><rect width="1440" height="860" fill="#eef4f6"/><g font-family="Microsoft YaHei,PingFang SC,sans-serif"><rect x="0" y="0" width="1440" height="150" fill="#102b3b"/><text x="64" y="70" fill="white" font-weight="700" font-size="36">银保培训与答疑：人机协作流程原型</text><text x="64" y="116" fill="#b8d5df" font-size="22">AI辅助起草 · 专业人员核验 · 团队共审</text>';
  DATA.stages.forEach((s,i)=>{const x=54+i*345;svg+=`<rect x="${x}" y="190" width="310" height="572" rx="14" fill="white"/><rect x="${x}" y="190" width="310" height="76" rx="14" fill="#087f83"/><text x="${x+24}" y="240" fill="white" font-size="30" font-weight="700">${s.name}</text>`;
    svg+=textLines('AI辅助任务',x+24,312,'#087f83',18)+textLines(s.ai,x+24,353);
    svg+=textLines('专业人员职责',x+24,466,'#087f83',18)+textLines(s.person,x+24,507);
    svg+=`<path d="M${x+24} 600H${x+286}" stroke="#cbdce2"/>`+textLines('评价重点',x+24,637,'#9a613e',18)+textLines(s.evaluation,x+24,678,'#16394b',20);
  });
  svg+='<text x="64" y="813" fill="#536873" font-size="19">INT6140 个人作品集｜依据：社会技术系统研究与平安2024年中期业绩资料</text></g></svg>';
  const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='银保培训_人机协作流程原型.svg';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
  byId('export-status').textContent='流程图已导出为SVG文件。';
});

