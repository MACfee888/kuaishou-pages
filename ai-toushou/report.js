(() => {
  'use strict';
  const host = document.getElementById('verifiedReport');
  if (!host) return;
  function element(tag, text) {const node=document.createElement(tag);node.textContent=text;return node;}
  function draw(result) {
    host.replaceChildren();
    host.append(element('h3','金牛真实商品报表 · 只读记录'));
    if (!result) {host.append(element('p','尚未收到本机核对后的报表。连接电脑后，在“账号核验与任务”中读取已采集报表。'));return;}
    const d=result.data;
    host.append(element('p',`统计日期：${d.date_start} 至 ${d.date_end} ｜全站商品推广｜采集时间：${new Date(d.captured_at*1000).toLocaleString()}`));
    host.append(element('p','这是已核对的历史采集记录，不会自动刷新，也不代表此刻的登录状态。商品范围为该日期报表中的商品，不是全部可投商品。'));
    const totals=element('p',`花费 ¥${d.total.spend}　成交金额 ¥${d.total.revenue}　订单 ${d.total.orders}　页面 ROI ${d.total.roi}`);
    totals.style.fontWeight='700';host.append(totals);
    const differences=Object.entries(d.home_comparison).filter(([,v])=>!v).map(([k])=>({spend:'花费',revenue:'成交金额',orders:'订单数',roi:'ROI',impressions:'曝光次数'}[k]));
    host.append(element('p','商品明细合计与官方报表汇总一致。'+(differences.length?`首页与报表的${differences.join('、')}存在差异，保留各自口径，不合并为同一数值。`:'本次采集的首页核心指标与报表一致。')));
    if(differences.length)host.append(element('p',differences.map(label=>{const key=Object.keys(d.home_comparison).find(k=>({spend:'花费',revenue:'成交金额',orders:'订单数',roi:'ROI',impressions:'曝光次数'}[k])===label);return `${label}：首页 ${d.home_total[key]} / 报表 ${d.total[key]}`;}).join('；')));
    const scroll=element('div','');scroll.style.overflowX='auto';const table=element('table','');table.style.width='100%';table.style.borderCollapse='collapse';
    const header=element('tr','');['商品','花费（元）','成交金额（元）','订单数','ROI','曝光次数'].forEach(v=>header.append(element('th',v)));table.append(header);
    for(const r of d.rows){const tr=element('tr','');[r.title,r.spend,r.revenue,r.orders,r.roi,r.impressions].forEach(v=>tr.append(element('td',v)));table.append(tr);}
    table.querySelectorAll('th,td').forEach(c=>{c.style.padding='10px';c.style.borderBottom='1px solid #e5e7eb';c.style.textAlign='left';});scroll.append(table);host.append(scroll);
  }
  let generation=0;
  const guest=()=>window.PAGES_WORKSPACE==='guest';
  const loginMessage=()=>host.replaceChildren(element('p','请登录在线工作台后查看报表。'));
  async function load() {
    const current=++generation;
    if(guest()){loginMessage();return;}
    try {
      const r=await fetch('/workbench/api/execution/report');
      if(current!==generation)return;
      if(r.status===401||guest()){loginMessage();return;}
      const data=await r.json();
      if(current!==generation)return;
      if(!r.ok||!data.ok)throw Error();
      draw(data.report);
    }catch{if(current===generation)host.replaceChildren(element('p','报表读取失败，请稍后重试。'));}
  }
  window.addEventListener('workbench-session',()=>{
    ++generation;
    if(guest()){loginMessage();return;}
    host.replaceChildren(element('p','正在读取当前工作区报表…'));
    load();
  });
  load();setInterval(()=>{if(!document.hidden)load();},15000);
})();
