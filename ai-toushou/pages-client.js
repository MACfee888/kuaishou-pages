/* This client never contacts the backend until the owner submits the login form. */
(() => {
  'use strict';
  const BACKEND='https://119.45.123.213';
  const originalFetch=window.fetch.bind(window);
  let credential=null, expires=0, workspace='guest', sessionGeneration=0;
  window.PAGES_WORKSPACE='guest';
  const localResponse=(message,status=409)=>Promise.resolve(new Response(JSON.stringify({ok:false,error:message}),{status,headers:{'Content-Type':'application/json'}}));
  function clearSession(){sessionGeneration++;credential=null;expires=0;workspace='guest';window.PAGES_WORKSPACE='guest';window.dispatchEvent(new CustomEvent('workbench-session',{detail:{workspace:'guest'}}));}
  function sessionLabel(text){const e=document.getElementById('pagesSession');if(e)e.textContent=text;}
  window.fetch=async(input,options={})=>{
    const path=typeof input==='string'?input:'';
    if(!path.startsWith('/workbench/api/'))return originalFetch(input,options);
    if(!credential||Date.now()>=expires){if(credential)clearSession();return localResponse('请先登录在线工作台');}
    const url=new URL(path,BACKEND);
    if(url.origin!==BACKEND||!url.pathname.startsWith('/workbench/api/'))return localResponse('请求地址不受支持');
    const generation=sessionGeneration;
    const headers=new Headers(options.headers||{});headers.set('Authorization','Bearer '+credential);
    const response=await originalFetch(url.href,{...options,headers,credentials:'omit',redirect:'error',mode:'cors'});
    if(generation!==sessionGeneration)return localResponse('工作区已切换，请重试');
    if(response.status===401){clearSession();sessionLabel('登录已过期，请重新登录');}
    return response;
  };
  window.openOnlineAccount=()=>{document.getElementById('pagesAccount').showModal();};
  window.loadWorkbenchHistory=()=>{};
  window.addEventListener('DOMContentLoaded',()=>{
    const markup=`<dialog id="pagesAccount" aria-labelledby="pagesTitle"><div class="pagesAccountHead"><h2 id="pagesTitle">在线工作台账号与连接</h2><button type="button" id="pagesClose" aria-label="关闭账号与连接">×</button></div>
      <p id="pagesSession">请使用独立工作台账号登录。选品筛选无需登录。</p>
      <form id="pagesLogin"><label>工作台账号<input id="pagesUsername" autocomplete="username" minlength="3" maxlength="40" required></label>
      <label>工作台密码<input id="pagesPassword" type="password" autocomplete="current-password" minlength="12" maxlength="128" required></label>
      <p class="pagesHint">仅发送给你的现有工作台服务器；不是快手账号密码。登录凭据仅保存在此页内存中，刷新页面后需重新登录。</p>
      <button id="pagesLoginSubmit" type="submit">登录工作台</button></form>
      <p id="pagesMessage" role="status"></p><section id="pagesConnected" hidden>
      <p id="pagesConnection">正在检查执行电脑…</p><button id="pagesPair">生成连接码</button><button id="pagesReadReport">读取已采集报表</button><button id="pagesLogout">退出工作台账号</button>
      <div id="pagesPairArea" hidden><p>在本机辅助程序的“在线连接”标签填写以下一次性连接码，五分钟后失效。</p><code id="pagesPairCode"></code></div>
      <p>账号标识和金牛登录会话保留在本机。登录后会把本机已验收的历史报表自动同步到当前工作区；实时自动刷新和平台写入尚未接通。</p><div id="pagesJobs"></div></section></dialog>`;
    document.body.insertAdjacentHTML('beforeend',markup);
    const $=id=>document.getElementById(id), message=t=>{$('pagesMessage').textContent=t;};
    $('pagesClose').onclick=()=>$('pagesAccount').close();
    document.addEventListener('click',event=>{
      const link=event.target.closest('a[href="/workbench/execution"],a[href="/workbench/logout"]');
      if(link){event.preventDefault();window.openOnlineAccount();}
    });
    async function api(path,body){const response=await fetch('/workbench/api/execution'+path,body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const data=await response.json();if(!response.ok||!data.ok)throw Error(data.error||'请求失败');return data;}
    const actions={reports:'历史报表读取',identity:'身份核验',status:'状态检查',products:'商品查询'};
    const states={queued:'等待电脑',running:'处理中',succeeded:'完成',blocked:'尚未就绪',failed:'失败',interrupted:'中断',expired:'超时',cancelled:'已取消'};
    function drawHistory(jobs, notice) {
      const table=$('pagesHistory');
      const count=$('pagesHistoryCount');
      if(!table||!count)return;
      table.replaceChildren();
      count.textContent=jobs.length ? jobs.length+' 条' : '';
      function row(values, tag) {
        const tr=document.createElement('tr');
        for(const value of values){
          const cell=document.createElement(tag);
          cell.textContent=value;
          tr.append(cell);
        }
        table.append(tr);
      }
      if(!jobs.length){row([notice],'td');return;}
      row(['提交时间','任务','状态'],'th');
      for(const job of jobs)row([new Date(job.created*1000).toLocaleString(),
        actions[job.action]||'其他任务',states[job.state]||'未知'],'td');
    }
    window.loadWorkbenchHistory=()=>{
      if(!credential)drawHistory([],'请登录在线工作台后查看执行记录。');
      else refresh();
    };
    let initialReportSyncInFlight=false;
    async function refresh(){if(!credential)return;const active=credential;try{const [state,history]=await Promise.all([api(''),api('/jobs')]);if(credential!==active)return;$('pagesConnection').textContent=state.online?'执行电脑已在线':state.paired?'执行电脑离线':'尚未连接执行电脑';$('pagesPair').disabled=state.paired;$('pagesReadReport').disabled=!state.paired;
      if(state.paired){$('pagesPairCode').textContent='';$('pagesPairArea').hidden=true;}
      drawHistory(history.jobs,'当前工作区暂无任务记录。');
      $('pagesJobs').replaceChildren();for(const job of history.jobs.slice(0,5)){const p=document.createElement('p');p.textContent=`${new Date(job.created*1000).toLocaleString()} · ${actions[job.action]||'其他任务'} · ${states[job.state]||'未知'}`;$('pagesJobs').append(p);}
      const hasReport=history.jobs.some(job=>job.action==='reports');
      if(state.online&&!hasReport&&!initialReportSyncInFlight){initialReportSyncInFlight=true;try{await api('/jobs',{action:'reports',request_key:crypto.randomUUID().replaceAll('-','')});if(credential===active)message('正在把本机已验收的历史报表同步到当前工作区。');}finally{initialReportSyncInFlight=false;}}
    }catch(e){if(credential===active){message(e.message);drawHistory([],'执行记录读取失败，请刷新重试。');}}}
    $('pagesLogin').onsubmit=async event=>{event.preventDefault();$('pagesLoginSubmit').disabled=true;message('正在连接工作台服务器…');
      try{const response=await originalFetch(BACKEND+'/workbench/web/login',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',redirect:'error',mode:'cors',body:JSON.stringify({username:$('pagesUsername').value.trim(),password:$('pagesPassword').value})});const result=await response.json();if(!response.ok||!result.ok)throw Error(result.error||'登录失败');
        sessionGeneration++;credential=result.token;expires=Date.now()+result.expires_in*1000;workspace=result.workspace_id;window.PAGES_WORKSPACE=workspace;sessionLabel('已登录：'+result.username);$('pagesLogin').hidden=true;$('pagesConnected').hidden=false;message('登录成功。');window.dispatchEvent(new CustomEvent('workbench-session',{detail:{workspace}}));await refresh();
      }catch(e){message(e instanceof TypeError?'无法连接后台。请检查网络或访问权限；未修改任何平台数据。':e.message);}finally{$('pagesPassword').value='';$('pagesLoginSubmit').disabled=false;}};
    $('pagesPair').onclick=async()=>{try{const r=await api('/pair',{});$('pagesPairCode').textContent=r.code;$('pagesPairArea').hidden=false;message('连接码已生成，请仅在自己的执行电脑使用。');setTimeout(()=>{$('pagesPairCode').textContent='已过期，请重新生成';},r.expires_in*1000);}catch(e){message(e.message);}};
    $('pagesReadReport').onclick=async()=>{try{await api('/jobs',{action:'reports',request_key:crypto.randomUUID().replaceAll('-','')});message('已提交读取；完成后在第4步“数据复盘”查看。');await refresh();}catch(e){message(e.message);}};
    $('pagesLogout').onclick=async()=>{try{const response=await originalFetch(BACKEND+'/workbench/web/logout',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+credential},body:'{}',credentials:'omit',redirect:'error',mode:'cors'});if(!response.ok)throw Error('退出未完成，请稍后重试');clearSession();$('pagesConnected').hidden=true;$('pagesLogin').hidden=false;$('pagesPairCode').textContent='';sessionLabel('已退出工作台账号');message('');}catch(e){message(e.message);}};
    window.addEventListener('workbench-session',()=>{if(!credential){$('pagesConnected').hidden=true;$('pagesLogin').hidden=false;$('pagesPairCode').textContent='';$('pagesPairArea').hidden=true;$('pagesJobs').replaceChildren();$('pagesLogin').reset();$('pagesUsername').value='';$('pagesPassword').value='';sessionLabel('请登录在线工作台');drawHistory([],'请登录在线工作台后查看执行记录。');}});
    setInterval(()=>{if(!document.hidden&&credential)refresh();},10000);
  });
})();

