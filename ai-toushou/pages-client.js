Warning: truncated output (original token count: 210228)
Total output lines: 2882

<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https:; img-src 'self' https: data: blob:; media-src blob:; connect-src 'self' https://119.45.123.213; font-src 'self' https: data:; object-src 'none'; base-uri 'none'; form-action 'self'">
<script src="./pages-client.js?v=707a6484d195"></script>
<style>
#pagesAccount{border:1px solid #d5dce5;border-radius:16px;width:min(680px,92vw);max-height:88vh;padding:24px;color:#172033;background:white}
#pagesAccount::backdrop{background:#17203366}.pagesAccountHead{display:flex;align-items:center;justify-content:space-between;gap:20px}
#pagesAccount input{display:block;width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:7px;margin:6px 0 14px}
#pagesAccount button{padding:9px 14px;margin:6px;border:1px solid #cad5e2;border-radius:7px;background:#f1f5f9;color:#172033;cursor:pointer}
#pagesAccount button:disabled{opacity:.5}.pagesHint{font-size:12px;color:#667085}#pagesMessage{color:#a43d16;min-height:24px}#pagesPairCode{overflow-wrap:anywhere}
</style>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI 投手 Agent · 工作台 · 2026-12-29</title>
<link rel="stylesheet" href="https://miaoda.feishu.cn/fonts/css2?family=Noto+Sans+SC:wght@300;400;500;700&display=swap">
<style>
:root{
  --ink:#101828;--ink2:#475467;--ink3:#98a2b3;--line:#e4e7ec;--bg:#f6f7f9;--card:#fff;
  --navy:#1b3a5c;--navy2:#2c5f8d;--ok:#0f7b6c;--okb:#e6f4f1;--warn:#b54708;--warnb:#fdf1e3;
  --bad:#b42318;--badb:#fee4e2;--wait:#667085;--waitb:#f2f4f7;
}
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{background:var(--bg);color:var(--ink);font-family:'Noto Sans SC',-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;font-size:13.5px;line-height:1.6;-webkit-font-smoothing:antialiased}
button{font-family:inherit;cursor:pointer;border:0;background:none;color:inherit}
input,textarea,select{font-family:inherit;font-size:inherit;color:inherit}

/* top */
.top{position:sticky;top:0;z-index:80;background:#fff;border-bottom:1px solid var(--line)}
.top-in{max-width:1560px;margin:0 auto;padding:0 22px;height:56px;display:flex;align-items:center;gap:18px}
.brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:13.5px;white-space:nowrap}
.dot{width:7px;height:7px;border-radius:50%;background:var(--ok);box-shadow:0 0 0 3px var(--okb)}
.steps{display:flex;align-items:center;gap:2px;margin-left:8px}
.st{display:flex;align-items:center;gap:6px;padding:5px 10px;border-radius:7px;font-size:12px;color:var(--ink3);white-space:nowrap}
.st b{width:17px;height:17px;border-radius:50%;background:var(--waitb);color:var(--wait);font-size:10px;display:flex;align-items:center;justify-content:center;font-weight:600}
.st.on{background:var(--navy);color:#fff}
.st.on b{background:rgba(255,255,255,.22);color:#fff}
.st.done{color:var(--ok)}
.st.done b{background:var(--okb);color:var(--ok)}
.st-sep{color:#d0d5dd;font-size:10px}
.top-r{margin-left:auto;display:flex;align-items:center;gap:14px;font-size:11.5px;color:var(--ink3);white-space:nowrap}
.taglive{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:20px;background:var(--waitb);color:var(--wait);font-size:11px}
.taglive i{width:5px;height:5px;border-radius:50%;background:var(--ok);display:block}

/* layout */
.main{max-width:1560px;margin:0 auto;padding:16px 22px 90px;display:grid;grid-template-columns:396px 1fr;gap:16px;align-items:start}
.panel{background:var(--card);border:1px solid var(--line);border-radius:12px}
.p-head{padding:14px 16px 12px;border-bottom:1px solid #f2f4f7;display:flex;align-items:center;justify-content:space-between}
.p-t{font-size:12.5px;font-weight:700}
.p-s{font-size:11px;color:var(--ink3)}

/* 输入 */
.ask{padding:14px 16px 16px;position:sticky;top:72px}
.ask-tip{font-size:11.5px;color:var(--ink3);margin-bottom:9px;display:flex;align-items:center;gap:6px}
.ask-tip b{color:var(--ink2);font-weight:500}
.ta{width:100%;min-height:96px;max-height:180px;resize:vertical;border:1px solid var(--line);border-radius:9px;padding:11px 12px;background:#fcfcfd;font-size:13px;line-height:1.7;outline:none;transition:.15s}
.ta:focus{border-color:var(--navy2);background:#fff;box-shadow:0 0 0 3px rgba(44,95,141,.08)}
.ta::placeholder{color:#b4bcc9}
.ask-bar{display:flex;align-items:center;gap:8px;margin-top:10px}
.btn-go{flex:1;height:36px;border-radius:8px;background:var(--navy);color:#fff;font-size:13px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:7px;transition:.15s}
.btn-go:hover{background:#234a72}
.btn-go:disabled{background:#c7d2de;cursor:default}
.btn-clear{height:36px;padding:0 13px;border-radius:8px;border:1px solid var(--line);color:var(--ink2);font-size:12.5px;background:#fff}
.btn-clear:hover{background:#f9fafb}
.presets{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.chip-p{padding:5px 9px;border-radius:16px;border:1px solid var(--line);background:#fff;font-size:11.5px;color:var(--ink2);transition:.15s;text-align:left}
.chip-p:hover{border-color:var(--navy2);color:var(--navy);background:#f7fafd}
.cond-wrap{margin-top:14px;border-top:1px solid #f2f4f7;padding-top:12px}
.cond-h{font-size:11px;color:var(--ink3);margin-bottom:8px;display:flex;justify-content:space-between}
.conds{display:flex;flex-wrap:wrap;gap:6px;min-height:22px}
.chip-c{display:inline-flex;align-items:center;gap:5px;padding:3px 8px;border-radius:6px;background:#eef4fa;color:var(--navy2);font-size:11.5px;white-space:nowrap}
.chip-c button{color:#7ea2c4;font-size:13px;line-height:1}
.chip-c button:hover{color:var(--bad)}
.cond-none{font-size:11.5px;color:#c0c7d2}
.meta-list{display:grid;gap:7px}
.meta-list div{display:flex;gap:10px;font-size:11px;color:var(--ink3);line-height:1.55}
.meta-list span{flex:none;width:72px}
.meta-list b{color:var(--ink2);font-weight:500}

/* 右区 */
.right{display:flex;flex-direction:column;gap:16px;min-width:0}
.trace{padding:14px 16px 6px}
.tr-item{display:flex;gap:10px;padding:7px 0;font-size:12.5px;align-items:flex-start;animation:fade .25s ease both}
@keyframes fade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.tr-i{width:18px;height:18px;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;margin-top:1px}
.tr-i.wait{background:var(--waitb);color:var(--wait)}
.tr-i.run{background:#eef4fa}
.tr-i.run span{width:8px;height:8px;border-radius:50%;border:1.6px solid var(--navy2);border-top-color:transparent;animation:spin .7s linear infinite;display:block}
@keyframes spin{to{transform:rotate(360deg)}}
.tr-i.ok{background:var(--okb);color:var(--ok);font-weight:700}
.tr-t{font-weight:500}
.tr-m{color:var(--ink3);font-size:11.5px;margin-top:1px;font-variant-numeric:tabular-nums}
.tr-m b{color:var(--ink2);font-weight:600}
.trace-empty{color:var(--ink3);font-size:12px;padding:2px 0 10px}
.echo{display:flex;gap:8px;align-items:flex-start;background:#f6fafd;border:1px solid #e2edf7;border-radius:8px;padding:8px 11px;margin-bottom:9px;font-size:12px;color:var(--ink2);line-height:1.6}
.echo i{flex:none;font-style:normal;font-size:10.5px;color:#7ea2c4;padding-top:1px}

/* 结果 */
.res-head{display:flex;align-items:center;gap:10px;padding:13px 16px;border-bottom:1px solid #f2f4f7;flex-wrap:wrap}
.res-t{font-size:12.5px;font-weight:700}
.res-n{font-size:11.5px;color:var(--ink3)}
.res-n b{color:var(--navy);font-weight:600;font-variant-numeric:tabular-nums}
.spacer{flex:1}
.switch{display:flex;border:1px solid var(--line);border-radius:7px;overflow:hidden}
.switch button{padding:4px 9px;font-size:11.5px;color:var(--ink2);background:#fff;border-right:1px solid var(--line)}
.switch button:last-child{border-right:0}
.switch button.on{background:var(--navy);color:#fff}
.sel{border:1px solid var(--line);border-radius:7px;padding:4px 7px;font-size:11.5px;background:#fff;color:var(--ink2);outline:none}

.tablewrap{max-height:calc(100vh - 300px);overflow:auto}
table{width:100%;border-collapse:collapse;font-size:12.5px}
thead th{position:sticky;top:0;z-index:2;background:#fbfcfd;text-align:left;font-weight:500;color:var(--ink3);font-size:11px;
  padding:8px 10px;border-bottom:1px solid var(--line);white-space:nowrap}
tbody td{padding:9px 10px;border-bottom:1px solid #f4f5f7;vertical-align:middle}
tbody tr{cursor:pointer;transition:.12s}
tbody tr:hover{background:#fafbfd}
tbody tr.sel-row{background:#f2f7fc}
.thumb{width:34px;height:34px;border-radius:6px;object-fit:cover;background:#eef1f5;display:block}
.prod{display:flex;gap:9px;align-items:center;min-width:0}
.prod-t{font-weight:500;font-size:12.5px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.prod-s{font-size:10.5px;color:var(--ink3);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:230px}
.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.catp{display:inline-block;padding:1px 6px;border-radius:4px;background:#f2f4f7;color:var(--ink2);font-size:10.5px;white-space:nowrap}
.score{font-weight:700;font-variant-numeric:tabular-nums}
.chipv{display:inline-flex;align-items:center;gap:4px;padding:2px 7px;border-radius:20px;font-size:10.5px;white-space:nowrap}
.chipv.ok{background:var(--okb);color:var(--ok)}
.chipv.bad{background:var(--badb);color:var(--bad)}
.chipv.wait{background:var(--waitb);color:var(--wait)}
.chipv.none{background:#fff;border:1px dashed #d0d5dd;color:var(--ink3)}
.empty{padding:56px 20px;text-align:center;color:var(--ink3);font-size:12.5px}
.empty b{display:block;color:var(--ink2);font-size:13.5px;margin-bottom:5px;font-weight:600}

/* bottom bar */
.bar{position:fixed;left:0;right:0;bottom:0;z-index:30;background:rgba(255,255,255,.95);backdrop-filter:blur(10px);border-top:1px solid var(--line)}
.bar-in{max-width:1560px;margin:0 auto;padding:10px 22px;display:flex;align-items:center;gap:14px;font-size:12px;color:var(--ink2)}
.bar-in b{color:var(--navy);font-variant-numeric:tabular-nums}
.btn-s{height:30px;padding:0 12px;border-radius:7px;border:1px solid var(--line);background:#fff;font-size:12px;color:var(--ink2)}
.p3pick{height:30px;padding:0 14px;margin-left:8px;border-radius:7px;border:1px solid var(--ink2);background:#fff;font-size:12px;color:var(--ink);font-weight:600;white-space:nowrap;cursor:pointer}
.p3pick:hover{background:#f4f6fa}
.p3pick:disabled{opacity:.55;cursor:default}
.btn-s:hover{background:#f9fafb;border-color:#cfd6e0}
.btn-s.dark{background:var(--navy);color:#fff;border-color:var(--navy)}
.btn-s.dark:hover{background:#234a72}

/* drawer */
.mask{position:fixed;left:0;right:0;bottom:0;top:var(--toph,57px);background:rgba(16,24,40,.32);z-index:60;opacity:0;pointer-events:none;transition:.2s}
.mask.on{opacity:1;pointer-events:auto}
.drawer{position:fixed;top:var(--toph,57px);right:0;bottom:0;width:452px;max-width:94vw;background:#fff;z-index:61;transform:translateX(100%);transition:transform .24s cubic-bezier(.32,.72,0,1);display:flex;flex-direction:column}
.drawer.on{transform:none}
.d-head{padding:16px 18px 13px;border-bottom:1px solid var(--line);display:flex;gap:12px;align-items:flex-start}
.d-head img{width:64px;height:64px;border-radius:8px;object-fit:cover;background:#eef1f5;flex:none}
.d-title{font-size:13px;font-weight:600;line-height:1.4;margin-bottom:5px}
.d-sub{font-size:11px;color:var(--ink3)}
.d-close{margin-left:auto;width:26px;height:26px;border-radius:6px;color:var(--ink3);font-size:16px;line-height:1;flex:none}
.d-close:hover{background:#f2f4f7}
.d-body{flex:1;overflow:auto;padding:4px 18px 18px}
.d-sec{padding:14px 0;border-bottom:1px solid #f4f5f7}
.d-sec:last-child{border-bottom:0}
.d-sh{font-size:11px;color:var(--ink3);letter-spacing:.3px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center}
.metrics{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px 8px}
.m-k{font-size:10.5px;color:var(--ink3)}
.m-v{font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;margin-top:1px;white-space:nowrap}
.m-v small{font-size:10.5px;font-weight:400;color:var(--ink3);margin-left:1px}
.srows{display:grid;gap:7px}
.srow{display:flex;justify-content:space-between;font-size:12px;color:var(--ink2)}
.srow b{font-variant-numeric:tabular-nums;color:var(--ink);font-weight:600}
.verdict{padding:11px 12px;border-radius:8px;font-size:12px;line-height:1.65}
.verdict.ok{background:var(--okb);color:#0b5a50}
.verdict.bad{background:var(--badb);color:#8f1d15}
.verdict.wait{background:var(--warnb);color:#7d3309}
.verdict.none{background:var(--waitb);color:var(--ink2)}
.verdict b{display:block;margin-bottom:3px;font-size:12.5px}
.d-foot{padding:12px 18px;border-top:1px solid var(--line);display:flex;gap:8px}
.d-foot .btn-go{height:34px;font-size:12.5px}
.d-foot .btn-s{height:34px}
.tags{display:flex;flex-wrap:wrap;gap:5px}
.tag{padding:1px 7px;border-radius:4px;background:#f4f6f8;color:var(--ink2);font-size:10.5px}

.toast{position:fixed;left:50%;bottom:70px;transform:translate(-50%,10px);background:#101828;color:#fff;padding:8px 14px;border-radius:8px;font-size:12px;opacity:0;pointer-events:none;transition:.2s;z-index:80}
.toast.on{opacity:1;transform:translate(-50%,0)}

/* 货架 */
.ckcol{width:34px;text-align:center;padding-right:0!important}
.ckcol input{width:14px;height:14px;accent-color:#1b3a5c;cursor:pointer;vertical-align:middle}
.bridge{display:inline-flex;align-items:center;gap:6px;padding:3px 9px;border-radius:20px;background:var(--waitb);color:var(--wait);font-size:11px;white-space:nowrap;cursor:pointer;user-select:none}
.bridge:hover{filter:brightness(.97)}
.shopsel{appearance:none;border:1px solid var(--line);background:#fff;border-radius:20px;padding:3px 8px;font-size:11px;color:var(--ink2);max-width:180px;cursor:pointer;outline:none}
.shopsel:disabled{opacity:.5;cursor:default}
.bridge i{width:6px;height:6px;border-radius:50%;background:#98a2b3;display:block}
.bridge.on{background:var(--okb);color:var(--ok)}
.bridge.on i{background:var(--ok)}
.btn-s.go{background:var(--navy);color:#fff;border-color:var(--navy)}
.btn-s.go:hover{background:#234a72}
.btn-s:disabled{opacity:.45;cursor:default}
.shelfbox{position:fixed;right:18px;bottom:64px;width:420px;max-width:92vw;max-height:52vh;overflow:auto;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 32px rgba(16,24,40,.16);z-index:70;display:none}
.shelfbox.on{display:block}
.sb-head{padding:11px 14px;border-bottom:1px solid #f2f4f7;display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;position:sticky;top:0;background:#fff}
.sb-head span{margin-left:auto;font-weight:400;color:var(--ink3);font-size:11px}
.sb-head button{color:var(--ink3);font-size:15px;line-height:1}
.sb-list{padding:6px 0}
.sb-item{display:flex;gap:8px;padding:7px 14px;font-size:12px;line-height:1.45;align-items:flex-start}
.sb-item i{flex:none;font-style:normal;font-weight:700;font-size:11px;width:30px}
.sb-item.ok i{color:var(--ok)}
.sb-item.bad i{color:var(--bad)}
.sb-item .t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--ink2)}
.sb-item .m{color:var(--ink3);font-size:11px;white-space:nowrap}

@media (max-width:1180px){
  .main{grid-template-columns:1fr}
  .ask{position:static}
  .steps{display:none}
  .tablewrap{max-height:none}
}

/* ---------- 第2步：测品 ---------- */
.p2{position:fixed;left:0;right:0;bottom:0;top:var(--toph,57px);z-index:70;background:var(--bg);display:none;overflow:auto}
.p2.on{display:block}
.p2in{max-width:1560px;margin:0 auto;padding:16px 22px 48px}
.p2hd{display:flex;align-items:center;gap:10px;padding-bottom:12px;border-bottom:1px solid var(--line);margin-bottom:14px;position:sticky;top:0;background:var(--bg);z-index:2;padding-top:8px}
.p2hd h2{font-size:16px;font-weight:700}
.p2hd .sub{font-size:11.5px;color:var(--ink3)}
.p2hd .r{margin-left:auto;display:flex;gap:8px}
.p2grid{display:grid;grid-template-columns:1fr 348px;gap:14px;align-items:start}
.card2{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden}
.c2h{padding:11px 14px;border-bottom:1px solid #f2f4f7;display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700}
.c2h .n{width:18px;height:18px;border-radius:50%;background:var(--navy);color:#fff;font-size:10px;display:flex;align-items:center;justify-content:center;font-weight:600}
.c2h .sub2{font-weight:400;color:var(--ink3);font-size:11px}
.c2b{padding:6px 6px 10px;max-height:560px;overflow:auto}
table.t2{width:100%;border-collapse:collapse;font-size:12px}
.t2 th{text-align:left;color:var(--ink3);font-weight:500;padding:6px 8px;border-bottom:1px solid var(--line);position:sticky;top:0;background:#fff;z-index:1;white-space:nowrap}
.t2 th.num{text-align:right}
.t2 td{padding:7px 8px;border-bottom:1px solid #f6f7f9;vertical-align:middle}
.t2 tr:hover td{background:#fcfcfd}
.t2 .t{max-width:340px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.badge{display:inline-block;padding:1px 7px;border-radius:20px;font-size:10.5px;white-space:nowrap}
.b-ok{background:var(--okb);color:var(--ok)}
.b-no{background:var(--waitb);color:var(--wait)}
.b-pause{background:var(--warnb);color:var(--warn)}
.b-bad{background:var(--badb);color:var(--bad)}
.field{display:flex;align-items:center;gap:8px;padding:8px 14px;font-size:12px;justify-content:space-between}
.field label{color:var(--ink2)}
.field input,.field select{width:132px;height:30px;border:1px solid var(--line);border-radius:7px;padding:0 8px;background:#fcfcfd;outline:none;font-size:12px}
.field input:focus,.field select:focus{border-color:var(--navy2);background:#fff}
.p2act{padding:12px 14px;border-top:1px solid #f2f4f7}
.btn2{width:100%;height:38px;border-radius:9px;background:var(--navy);color:#fff;font-size:13px;font-weight:500;transition:.15s}
.btn2:hover{background:#234a72}
.btn2:disabled{background:#c7d2de;cursor:default}
.res{margin-top:10px;font-size:11.5px;color:var(--ink2);max-height:240px;overflow:auto}
.res .it{padding:7px 0;border-bottom:1px solid #f6f7f9;line-height:1.5}
.res .it b{font-weight:600}
.p2tip{margin:0 14px 12px;padding:9px 10px;border-radius:8px;background:var(--warnb);color:var(--warn);font-size:11.5px;line-height:1.6}
.p5reset{float:right;color:var(--ink2);text-decoration:underline;cursor:pointer;margin-left:8px}
.p5reset:hover{color:var(--ink)}
.cellin.p5man{color:var(--navy2);border-color:#b9cfe3;background:#f4f8fc}
.cellin.p5def{color:var(--ink3);border-style:dashed}
.grph{margin:14px 14px 2px;padding-left:9px;border-left:3px solid var(--brand);font-size:12.5px;font-weight:600;color:var(--ink)}
.grph .gs{margin-left:6px;font-size:11px;font-weight:400;color:var(--ink2)}
.stg{display:inline-block;font-size:11px;padding:2px 7px;border-radius:999px;white-space:nowrap}
.stg.t{background:#eef4ff;color:#2b62d9;border:1px solid #d6e3ff}
.stg.s{background:#f1f7f1;color:#2f7d46;border:1px solid #d6e8da}

/* ---------- 手机适配 ---------- */
.bar-btns{display:contents}
@media (max-width:768px){
  body{font-size:13px}
  .top-in{height:auto;min-height:50px;padding:8px 12px;flex-wrap:wrap;gap:6px}
  .brand{font-size:12.5px;order:1}
  .steps{order:2;width:100%;display:flex;margin-left:0;overflow-x:auto;padding:2px 0 3px;-webkit-overflow-scrolling:touch;gap:0}
  .steps .st{flex:0 0 auto;padding:3px 7px;font-size:11px;gap:4px}
  .steps .st b{width:15px;height:15px;font-size:9px}
  .steps .st-sep{flex:0 0 auto;padding:0 1px}
  .top-r{margin-left:auto;flex:1;min-width:0;width:auto;justify-content:flex-end;flex-wrap:nowrap;gap:8px;overflow-x:auto;padding-bottom:3px;font-size:10.5px;-webkit-overflow-scrolling:touch}
  .top-r>*{flex:0 0 auto}
  .bridge,.shopsel{font-size:10.5px;white-space:nowrap}
  .shopsel{max-width:160px}
  .main{grid-template-columns:1fr;padding:10px 12px 168px;gap:12px}
  .panel{border-radius:10px}
  .ask{position:static}
  .p-head,.res-head{padding:11px 12px;flex-wrap:wrap;gap:8px}
  .tablewrap{overflow-x:auto;-webkit-overflow-scrolling:touch}
  .tablewrap table{min-width:620px}
  .bar-in{flex-wrap:wrap;gap:6px;padding:8px 12px;font-size:10.5px}
  .bar-in>.spacer{display:none}
  .bar-in>span{flex:0 0 100%;white-space:normal;line-height:1.5}
  .bar-btns{display:flex;flex:1 0 100%;gap:8px;overflow-x:auto;padding-bottom:2px;-webkit-overflow-scrolling:touch}
  .bar-btns .btn-s{flex:0 0 auto;white-space:nowrap;height:32px;padding:0 10px;font-size:11.5px}
  .drawer{width:100vw;max-width:100vw}
  .d-head{padding:14px 14px 11px}
  .shelfbox{left:8px;right:8px;width:auto;bottom:150px;max-height:46vh}
  .toast{bottom:158px;max-width:88vw;font-size:12px;text-align:center}
  .p2in{padding:8px 12px 32px}
  .p2hd{flex-wrap:wrap;gap:8px;padding-top:6px}
  .p2hd h2{font-size:15px}
  .p2hd .sub{font-size:10.5px;flex:1 1 100%}
  .p2hd .r{margin-left:0;width:100%;display:flex;gap:8px}
  .p2hd .r .btn-s{flex:1;height:32px}
  .p2grid{grid-template-columns:1fr;gap:12px}
  .c2b{max-height:none;overflow-x:auto;-webkit-overflow-scrolling:touch}
  .c2b .t2{min-width:540px}
  .c2h{font-size:12px;padding:10px 12px}
  .field{padding:8px 12px}
  .field input,.field select{width:132px;height:32px}
  .p2tip{margin:0 12px 12px;font-size:11px}
  .btn2{height:40px}
}

/* ---------- 手机适配 v2（覆盖前一条） ---------- */
@media (max-width:768px){
  .main{padding:10px 12px 196px}
  .bar-btns{display:flex;flex-wrap:wrap;gap:6px;overflow:visible;flex:1 0 100%}
  .bar-btns .btn-s{flex:1 1 46%;height:34px;font-size:12px;padding:0 6px;justify-content:center;text-align:center}
  .bar-btns .btn-s.dark{flex:1 1 100%}
  .tablewrap table{min-width:0;width:100%;font-size:11px}
  .tablewrap th,.tablewrap td{padding:6px 5px;white-space:normal;word-break:break-all}
  .tablewrap th:first-child,.tablewrap td:first-child{width:26px;padding-left:6px}
  .tablewrap th:nth-child(3),.tablewrap td:nth-child(3),
  .tablewrap th:nth-child(6),.tablewrap td:nth-child(6),
  .tablewrap th:nth-child(7),.tablewrap td:nth-child(7),
  .tablewrap th:nth-child(8),.tablewrap td:nth-child(8){display:none}
  .empty{padding:14px 10px;font-size:12px;white-space:normal;line-height:1.6}
  .empty b{font-size:12.5px}
  .c2b .t2{min-width:0;width:100%;font-size:11px}
  .c2b .t2 th,.c2b .t2 td{padding:6px 5px;white-space:normal;word-break:break-all}
  #p2tab th:nth-child(3),#p2tab td:nth-child(3),
  #p2tab th:nth-child(4),#p2tab td:nth-child(4){display:none}
  #p2plans th:nth-child(2),#p2plans td:nth-child(2),
  #p2plans th:nth-child(5),#p2plans td:nth-child(5){display:none}
  .badge{font-size:10px;padding:1px 6px}
  .c2b{max-height:none}
}
.sw{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:#fff;border-radius:999px;padding:3px 9px 3px 4px;font:inherit;font-size:12px;cursor:pointer}
.sw i{width:14px;height:14px;border-radius:50%;background:#c9ced6;transition:.15s}
.sw b{font-weight:500;color:var(--ink3)}
.sw.on{border-color:#bfe3cd;background:#f2fbf6}
.sw.on i{background:#28a55f}
.sw.on b{color:#1c7a45}
.cellin{width:100%;border:1px solid var(--line);border-radius:6px;padding:3px 6px;font:inherit;font-size:12px;text-align:right}
.selin{border:1px solid var(--line);border-radius:6px;padding:3px 6px;font:inherit;font-size:12px;background:#fff;color:var(--ink);max-width:100%}
.p3t{margin:0 0 6px;padding:7px 9px;border:1px solid var(--line);border-radius:8px;font-size:12px;color:var(--ink);line-height:1.5;cursor:pointer}
.p3t b{display:inline-block;width:16px;height:16px;line-height:16px;text-align:center;border-radius:50%;background:var(--waitb);color:var(--ink2);font-size:10px;margin-right:6px}
.p3t:hover{background:#fcfcfd;border-color:#cfd8e3}
.cellin:focus{outline:none;border-color:var(--ink3)}
.cellbtn{border:1px solid var(--line);background:#fff;border-radius:6px;padding:3px 8px;font:inherit;font-size:12px;cursor:pointer;color:var(--ink2)}
.cellbtn:hover{border-color:var(--ink3);color:var(--ink)}
.jd{display:inline-block;font-size:11px;padding:2px 7px;border-radius:999px;border:1px solid var(--line);color:var(--ink2);white-space:nowrap}
.jd.ok{background:#f2fbf6;border-color:#bfe3cd;color:#1c7a45}
.jd.bad{background:#fff2f2;border-color:#f5c2c2;color:#b02a2a}
.jd.warn{background:#fff9ec;border-color:#f3ddb3;color:#8a6300}
</style>
<style>@media(min-width:769px) and (max-width:1180px){.steps{display:flex;order:2;width:100%;margin-left:0;overflow-x:auto;flex-shrink:0}.top-in{flex-wrap:wrap;height:auto;min-height:56px;padding-top:8px;padding-bottom:8px;gap:8px}}</style></head>
<body>

<div class="top">
  <div class="top-in">
    <span class="brand"><span class="dot"></span>AI 投手 Agent · 工作台</span>
    <div class="steps">
      <span class="st on" data-step="1"><b>1</b>选品</span><span class="st-sep">›</span>
      <span class="st" data-step="2"><b>2</b>测品</span><span class="st-sep">›</span>
      <span class="st" data-step="3"><b>3</b>内容生产</span><span class="st-sep">›</span>
      <span class="st" data-step="4"><b>4</b>数据复盘</span><span class="st-sep">›</span>
      <span class="st" data-step="5"><b>5</b>计划调整</span>
    </div>
    <div class="top-r">
      <a class="bridge" id="loginShop" href="/workbench/execution">工作台账号<span id="shopLoginState"></span></a>
      <a class="bridge" id="loginJinniu" href="/workbench/execution">连接与任务<span id="agencyLoginState"></span></a>
      <span class="bridge" id="bridgeChip" title="查看云端账号接入状态"><i></i><span id="bridgeTxt">云端服务 检测中</span></span>
      <select class="shopsel" id="shopSel" title="云端店铺环境尚未接入"><option>店铺</option></select>
      <span class="bridge" id="lanChip" style="display:none" title="点一下看手机访问地址">手机打开</span>
      <span class="taglive"><i></i>在线工作台 · 原选品池保留</span>
      <span>选品池 1,881</span>
      <span>选品数据日 2026-12-29</span>
    </div>
  </div>
</div>

<div style="padding:10px 20px;background:#eff6ff;color:#1e40af;font-size:12px;line-height:1.7" role="status"><span id="onlineExecutionState">正在检查执行电脑…</span> · 原选品数据继续可用；登录后读取当前工作区的真实报表。未接通的操作会说明原因。<a href="/workbench/execution" style="font-weight:600;margin:0 14px">连接电脑 / 查看任务 →</a><a href="/workbench/logout">退出登录</a></div><div class="main">

  <!-- 左：需求 -->
  <div class="panel ask">
    <div class="ask-tip"><b>① 说需求</b>　用一句话描述你要的货，我给你筛</div>
    <textarea class="ta" id="q" placeholder="例：家居百货，券后价 10-40 元，佣金 30% 以上，30 天销量 2000 以上"></textarea>
    <div class="ask-bar">
      <button class="btn-go" id="go">开始筛选 <span style="opacity:.7">→</span></button>
      <button class="btn-clear" id="clr">清空</button>
    </div>

    <div class="presets" id="presets">
      <button class="chip-p">家居百货，价格 10-40，佣金 30% 以上</button>
      <button class="chip-p">佣金 30% 以上，价格 9.9-50，30 天销量 5000 以上</button>
      <button class="chip-p">佣金 40% 以上，30 天销量 3000 以上，上架达人少于 3000</button>
      <button class="chip-p">美妆护肤 个护清洁，佣金 30% 以上，30 天销量 2000 以上</button>
      <button class="chip-p">30 天销量 5000 以上，佣金 30% 以上</button>
    </div>

    <div class="cond-wrap">
      <div class="cond-h"><span>② 识别到的条件</span><span id="condN"></span></div>
      <div class="conds" id="conds"><span class="cond-none">还没有条件，先在上面说一句</span></div>
    </div>

    <div class="cond-wrap">
      <div class="cond-h"><span>数据口径</span><span>离线</span></div>
      <div class="meta-list">
        <div><span>池内商品</span><b>1,881 条 · 22 个类目</b></div>
        <div><span>供应链已校验</span><b>40 个历史校验记录</b></div>
        <div><span>闸门门槛</span><b>店铺分 ≥4.60 · 商品分 ≥4.50 · 好评 ≥90% · 库存 ≥500 · 半年分销 ≥5000</b></div>
        <div><span>运行方式</span><b>浏览器内筛选历史选品池；金牛报表独立读取并标明采集日期</b></div>
      </div>
    </div>
  </div>

  <!-- 右 -->
  <div class="right">

    <div class="panel">
      <div class="p-head">
        <span class="p-t">执行轨迹</span>
        <span class="p-s" id="traceMeta">待启动</span>
      </div>
      <div class="trace" id="trace">
        <div class="trace-empty">点击「开始筛选」后，这里会逐步显示：解析需求 → 池内检索 → 打分排序 → 供应链闸门 → 输出清单。</div>
      </div>
    </div>

    <div class="panel">
      <div class="res-head">
        <span class="res-t">候选清单</span>
        <span class="res-n" id="resN">—</span>
        <span class="spacer"></span>
        <div class="switch" id="sort">
          <button class="on" data-s="score">选品分</button>
          <button data-s="sold">30天销量</button>
          <button data-s="rate">佣金率</button>
          <button data-s="profit">单件佣</button>
          <button data-s="promoter">竞争度</button>
        </div>
        <select class="sel" id="topn">
          <option value="20">显示 20</option>
          <option value="50">显示 50</option>
          <option value="100">显示 100</option>
        </select>
      </div>
      <div class="tablewrap">
        <table>
          <thead><tr>
            <th class="ckcol"><input type="checkbox" id="ckAll" title="全选当前显示"></th>
            <th style="width:42%">商品</th>
            <th>类目</th>
            <th class="num">券后价</th>
            <th class="num">佣金率</th>
            <th class="num">单件佣</th>
            <th class="num">30天销量</th>
            <th class="num">上架达人</th>
            <th class="num">选品分</th>
            <th>供应链</th>
          </tr></thead>
          <tbody id="rows">
            <tr><td colspan="10"><div class="empty"><b>还没有结果</b>在左边说一句你要什么货，比如「女装连衣裙 50-100 元 佣金 30% 以上」</div></td></tr>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</div>

<div class="bar"><div class="bar-in">
  <span>命中 <b id="bHit">0</b> 个 · 已选 <b id="bSel">0</b> 个 · 已加货架 <b id="bShelf">0</b> 个</span>
  <span style="color:var(--ink3)">供应链已校验范围内 <b id="bGate" style="color:var(--ink2)">0</b> 个</span>
  <span class="spacer"></span>
  <div class="bar-btns">
    <button class="btn-s" id="selClr">清空选择</button>
    <button class="btn-s go" id="shelfBtn">加入货架（0）</button>
    <button class="btn-s" id="exp">导出当前结果 CSV</button>
    <button class="btn-s" id="expPick">导出测品清单</button>
    <button class="btn-s dark" id="next">下一步：建测品计划</button>
  </div>
</div></div>

<div class="shelfbox" id="shelfBox">
  <div class="sb-head">加货架结果<span id="sbSum"></span><button id="sbClose">×</button></div>
  <div class="sb-list" id="sbList"></div>
</div>

<div class="mask" id="mask"></div>
<div class="drawer" id="drawer">
  <div class="d-head">
    <img id="dImg" alt="">
    <div style="min-width:0;flex:1">
      <div class="d-title" id="dTitle"></div>
      <div class="d-sub" id="dSub"></div>
    </div>
    <button class="d-close" id="dClose">×</button>
  </div>
  <div class="d-body" id="dBody"></div>
  <div class="d-foot">
    <button class="btn-go" id="dPick">加入货架</button>
    <button class="btn-s" id="dOpen">打开商品页</button>
  </div>
</div>

<div class="toast" id="toast"></div>

<div class="p2" id="p2">
  <div class="p2in">
    <div class="p2hd">
      <h2>2 · 测品</h2>
      <span class="sub" id="p2sub">建计划（一律先暂停，确认后再开）</span>
      <div class="r">
        <button class="btn-s" id="p2OpenShelf">打开货架</button>
        <button class="btn-s" id="p2Reload">刷新</button>
        <button class="btn-s" id="p2Close">返回选品</button>
      </div>
    </div>

    <div class="p2grid">
      <div class="card2">
        <div class="c2h"><span class="n">1</span>可投商品<span class="sub2" id="p2cnt">读取中…</span></div>
        <div class="c2b"><table class="t2" id="p2tab" style="min-width:1280px"></table></div>
      </div>

      <div class="card2">
        <div class="c2h"><span class="n">2</span>计划参数</div>
        <div id="p2roiTools">
          <div class="p2tip" style="margin:0 0 12px">按商品 ID 匹配佣金和类目；退货率来自下方已保存的类目表。缺值不估算。更改后建议出价自动重算，手动出价保留。</div>
          <div class="field"><label>平台扣点（占佣金 %）</label><input id="p2fee" type="number" min="0" max="99.99" step="0.1"></div>
          <div class="field"><label>广告返点（占消耗 %）</label><input id="p2rebate" type="number" min="0" max="100" step="0.1"></div>
          <div class="p2tip" style="margin:0 0 12px">扣点 30%、返点 15% 初始沿用现有计算器，请按实际合同核对；可修改并保存。</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:10px 0"><span>勾选商品批量设为保本 ROI 的：</span><button class="btn-s" type="button" data-p2factor="0.8">80%</button><button class="btn-s" type="button" data-p2factor="0.9">90%</button><button class="btn-s" type="button" data-p2factor="1">100%</button></div>
          <details style="margin:12px 0"><summary style="cursor:pointer">类目退货率设置（同类填一次，自动套用）</summary><div style="max-height:280px;overflow:auto"><table class="t2" id="p2catRates"></table></div></details>
          <div class="p2tip" style="margin:0 0 12px">估算口径：ROI = 退款前支付 GMV ÷ 广告消耗；退货率 = 退款 GMV ÷ 支付 GMV（含前退、后退，避免重复计入）。保本 ROI = 1 ÷ [佣金率 × (1−扣点率) × (1−退货率) × (1+返点率)]。未计其他成本，返点按消耗比例估算。80%／90% 低于估算保本线，表示接受测品期亏损；100% 也不保证实际保本。设置保存在当前浏览器。</div>
          <button type="button" class="btn-s" id="p2roiPreview">预览勾选商品的最终出价</button>
        </div>
        <div class="field"><label>日预算（元）</label><input id="p2budget" value="300" inputmode="numeric"></div>
        <div class="field"><label>开始时间</label>
          <select id="p2begin">
            <option value="1h">1 小时后</option>
            <option value="now">立即</option>
            <option value="tom">明天 0 点</option>
          </select>
        </div>
        <div class="p2act">
          <button class="btn2" id="p2go">创建并暂停（0）</button>
          <div class="res" id="p2res"></div>
        </div>
        <div class="p2tip">当前工作区尚未绑定广告账户，投放操作暂未开放。</div>
      </div>
    </div>

    <div class="card2" style="margin-top:14px">
      <div class="c2h"><span class="n">3</span>已建计划<span class="sub2" id="p2plancnt">近 30 天</span></div>
      <div class="p2tip" style="margin:0 0 8px">开关点状态按钮（开启要二次确认）；ROI 与日预算直接改单元格后点保存，保存会回读校验。<b>全站 ROI 计划的「出价」就是 ROI 系数</b>，改 ROI 即改出价。</div>
      <div class="c2b" style="max-height:300px"><table class="t2" id="p2plans"></table></div>
    </div>

    <div class="card2" style="margin-top:14px">
      <div class="c2h"><span class="n">4</span>今天加的货架<span class="sub2" id="p2shelfcnt"></span></div>
      <div class="c2b" style="max-height:280px"><table class="t2" id="p2shelf"></table></div>
    </div>
  </div>
</div>

<div class="p2" id="p4">
<section id="verifiedReport" style="background:white;border:1px solid #e5e7eb;border-radius:12px;padding:20px;margin-bottom:20px">正在读取已核对报表…</section>
<script src="./report.js?v=08a7a49631bb" defer></script>
  <div class="p2in">
    <div class="p2hd">
      <h2>4 · 数据复盘</h2>
      <span class="sub" id="p4sub">测品期累计判定 · 成熟期只诊断通知</span>
      <div class="r">
        <button class="btn-s" id="p4Calc">ROI 计算器</button>
        <button class="btn-s" id="p4Run">立即跑一次</button>
        <button class="btn-s" id="p4Reload">刷新</button>
        <button class="btn-s" id="p4Close">返回</button>
      </div>
    </div>

    <div class="p2grid">
      <div class="card2">
        <div class="c2h"><span class="n">1</span>考核方案<span class="sub2">两套分开管，各自可改</span></div>

        <div class="grph">A 测品期 · 累计判定，到线自动处置<span class="gs">新计划默认这里</span></div>
        <div class="field"><label>测品期天数（投放≤几天算测品）</label><input id="p4tStage" value="2" inputmode="numeric"></div>
        <div class="field"><label>累计窗口（天，含今日）</label><input id="p4tWin" value="2" inputmode="numeric"></div>
        <div class="field"><label>窗口花费门槛（元）</label><input id="p4tMin" value="120" inputmode="decimal"></div>
        <div class="field"><label>停投红线 ROI</label><input id="p4tStop" value="1.0" inputmode="decimal"></div>
        <div class="field"><label>观察线 ROI</label><input id="p4tWatch" value="1.8" inputmode="decimal"></div>
        <div class="field"><label>达标线 ROI</label><input id="p4tGood" value="2.5" inputmode="decimal"></div>
        <div class="field"><label>达标加预算（%）</label><input id="p4tPct" value="30" inputmode="numeric"></div>
        <div class="field"><label>单计划预算上限（元）</label><input id="p4tCap" value="600" inputmode="numeric"></div>
        <div class="field"><label>累计订单≥此值且ROI达标→提前转成熟</label><input id="p4tPromo" value="10" inputmode="numeric"></div>
        <div class="field"><label>自动暂停亏损计划</label><select id="p4tAstop"><option value="1">开</option><option value="0">关</option></select></div>
        <div class="field"><label>自动加预算（达标）</label><select id="p4tAscale"><option value="1">开</option><option value="0">关</option></select></div>

        <div class="grph">B 成熟期 · 过测品后，只诊断并通知你<span class="gs">不动手</span></div>
        <div class="field"><label>稳定性窗口（天）</label><input id="p4sWin" value="3" inputmode="numeric"></div>
        <div class="field"><label>窗口花费门槛（元）</label><input id="p4sMin" value="300" inputmode="decimal"></div>
        <div class="field"><label>预警红线 ROI</label><input id="p4sStop" value="1.0" inputmode="decimal"></div>
        <div class="field"><label>健康线 ROI</label><input id="p4sTarget" value="2.0" inputmode="decimal"></div>
        <div class="field"><label>单均成本上限（元/单）</label><input id="p4sCpa" value="60" inputmode="decimal"></div>
        <div class="field"><label>掉量预警（花费较前一日跌%）</label><input id="p4sDrop" value="50" inp…190228 tokens truncated…hadow direction.' +
        (styleKey === 'ugc' ? ' No cinematic commercial look, no dramatic posing, no artificial transitions, no perfect stabilization, no modern color grade, no beauty filters.' : '')
  };
  const KW = {
    zh: (styleKey === 'ugc' ? '真实 UGC、手持手机拍摄、' : '短视频广告、问题-解决方案结构、') +
        (cat === 'beauty' ? '口红试色、上嘴实拍、日常通勤' : cat === 'wear' ? '丝袜穿搭、透肤实测、通勤' : cat === 'home' ? '厨房清洁、去油实测、收尾' : '好物分享、实测') +
        '、自然表演、写实逼真、浅景深、真实皮肤质感',
    en: (styleKey === 'ugc' ? 'authentic UGC, handheld phone footage, ' : 'product ad, problem-solution structure, ') +
        'natural performance, candid moments, photorealistic, shallow depth of field, realistic skin texture'
  };

  const VAR = [
    {zh: '镜头切近一档，产品贴到脸侧，手指点在包装上的卖点文字处', en: 'cut one size closer, product near the cheek, a finger taps the benefit text on the pack',
     camZh: '近景｜缓推', camEn: 'close-up, slow push-in'},
    {zh: '换到 45 度侧机位，人物把产品转向镜头再转回来', en: 'move to a 45-degree side angle, the model turns the product toward the lens and back',
     camZh: '中近景｜固定', camEn: 'medium close-up, static'},
    {zh: '切手部特写，只拍手和产品，背景压虚', en: 'cut to a hand-only close-up, just hands and product, background thrown soft',
     camZh: '手部特写｜微距', camEn: 'hand close-up, macro'}
  ];
  const camOf = (s, lang) => {
    if (s.vIdx > 0){
      const v = VAR[(s.vIdx - 1) % VAR.length];
      return lang === 'zh' ? v.camZh : v.camEn;
    }
    return lang === 'zh' ? CAM[s.key].zh : CAM[s.key].en;
  };
  const varOf = (s, lang) => (s.vIdx > 0 ? (lang === 'zh' ? '；' + VAR[(s.vIdx - 1) % VAR.length].zh : '; ' + VAR[(s.vIdx - 1) % VAR.length].en) : '');

  // 时间轴（每镜：景别｜运镜｜动作；表演；台词；动作音效）
  const SFX = {show: {zh: '【旋盖声】', en: '[cap click]'}, prove: {zh: '【纸巾摩擦声】', en: '[cloth rub]'},
               price: {zh: '', en: ''}, cta: {zh: '【拉链合上声】', en: '[zipper close]'}};
  const tlZh = scenes.map(s => s.a + '-' + s.b + 's：' + camOf(s, 'zh') + '｜' + ACT[s.key].zh + varOf(s, 'zh') +
      '；表演：' + (s.key === 'prove' ? '眼睛盯着结果、嘴角先抿后松' : s.key === 'hook' ? '眼神直接、语速快' : '自然、像给朋友演示') +
      (s.vo && voice !== 'none' ? '；说：「' + s.vo + '」' : '') +
      ((SFX[s.key] && SFX[s.key].zh) || '')).join('\n');
  const tlEn = scenes.map(s => s.a + '-' + s.b + 's: ' + camOf(s, 'en') + ', ' + ACT[s.key].en + varOf(s, 'en') +
      '; performance: ' + (s.key === 'prove' ? 'eyes fixed on the result, lips press then release' : 'natural, as if showing a friend') +
      (s.vo && voice !== 'none' ? '; says: "' + s.vo + '"' : '') +
      ((SFX[s.key] && SFX[s.key].en) || '')).join('\n');

  res.promptZh = '【主体锁定】使用上传的【参考图1】作为产品的精确参考：' + p3short(p.name, 14) + ' 的包装、形状、颜色、材质、logo 与印刷文字全程一致，不得改写外形或配色，不得凭空增加配件。\n' +
    '【人物锁定】出镜人物为中国年轻女性（东亚面孔，生活化淡妆），全程为同一人：面部特征、发型、肤色、身体比例保持一致。\n' +
    '【风格与镜头】' + STY.zh + '\n' +
    '【全局场景】' + SCZ.zh + '\n' +
    '【出场角色】女主\n' +
    '【道具】' + PROPS + '\n' +
    '【时间轴】\n' + tlZh + '\n' +
    '【表演】人物不摆拍，动作有犹豫和停顿，表情变化具体到眼角、嘴角、肩膀；上一镜的动作收尾接住下一镜的起始，人物不瞬移、产品不凭空换手、不突然换装。\n' +
    '【环境融合】人物与背景物理统一：同一束窗光同时打在人物和背景上，肤色与场景色温一致；人物脚下有自然接触阴影，方向与桌面物体阴影一致；发丝与肩膀边缘与背景自然过渡，无硬抠边、无绿边；人物与背景共享同一景深与曝光。\n' +
    '【声音】' + SND.zh + '\n' +
    '【负面词】' + NEG.zh + '\n' +
    '【画质】写实逼真、超精细、自然运动模糊、真实皮肤质感、物理正确光照。\n' +
    '【风格关键词】' + KW.zh;
  res.promptEn = '[PRODUCT LOCK] Use the uploaded reference image as the exact product reference. Preserve the packaging, shape, color, material, logo and printed text of ' + p3short(p.name, 14) + ' throughout; do not redesign the product, recolor it or add accessories.\n' +
    '[CHARACTER LOCK] The on-screen person is a young Chinese woman (East Asian features, light everyday makeup) and stays the same person in every shot: facial identity, hairstyle, skin tone and body proportions preserved.\n' +
    '[STYLE + CAMERA] ' + STY.en + '\n' +
    '[GLOBAL SCENE] ' + SCZ.en + '\n' +
    '[CHARACTERS] The model only\n' +
    '[PROPS] ' + PROPS_EN + '\n' +
    '[TIMELINE]\n' + tlEn + '\n' +
    '[PERFORMANCE] No posing for camera; actions carry hesitation and pauses, expressions land in the eyes, lips and shoulders. Each shot picks up exactly where the previous one ended; the person never teleports, the product never switches hands, the outfit never changes.\n' +
    '[ENVIRONMENT] Character and background are physically integrated: one window light hits both subject and background, skin tone matches scene color temperature; a natural contact shadow under the subject matches object shadows on the surface; hair and shoulder edges blend with no cutout rim or color spill; subject and background share one depth of field and exposure.\n' +
    '[SOUND] ' + SND.en + '\n' +
    '[NEGATIVE] ' + NEG.en + '\n' +
    '[QUALITY] photorealistic, ultra-detailed, natural motion blur, realistic skin texture, physically accurate lighting.\n' +
    '[STYLE KEYWORDS] ' + KW.en;
  res.prompt = res.promptZh;

  // 字数上限自检（带货档 5-6 字/秒，红线每镜 ≤ 秒数×6）
  const chk = scenes.map(s => ({t: s.a + '-' + s.b + 's', n: s.vo.length, cap: (s.b - s.a) * 6, over: s.vo.length > (s.b - s.a) * 6}));
  const overN = chk.filter(x => x.over).length;
  res.checks = {rows: chk, over: overN, total: scenes.reduce((a, s) => a + s.vo.length, 0), durOk: scenes[scenes.length - 1].b === dur};
  res.checks.text = (overN ? overN + ' 个镜头台词超过每秒 6 字上限，模型会吞字，建议拆镜或删字：' + chk.filter(x => x.over).map(x => x.t).join('、')
      : '台词密度合格（前 6 字/秒上限内）') +
    '；时长加总 ' + (res.checks.durOk ? '对齐 ' + dur + ' 秒' : '没对上，请检查') +
    '；画面比例 ' + ar + '（' + PX + '）是工具参数，不写进提示词。';

  res.assets = '混剪素材需求单（放本机 mix_materials 目录，混剪直接吃）：\n' +
    (voice === 'none'
      ? '1) 不需要口播音频：全片走字幕 + 卡点 BGM，靠画面推进。\n'
      : '1) 口播音频：' + (voice === 'none' ? '' : '普通话' + VT) + '，约 ' + dur + ' 秒，逐句读下面的台词，语速偏快、不做播音腔。\n') +
    '2) 商品实拍：3-5 条，每条 2-4 秒，产品特写/手持/包装细节/膏体或材质近景，竖屏 ' + PX + '。\n' +
    '3) 使用场景：2-3 条，' + (cat === 'home' ? '厨房台面/灶台/油烟机' : cat === 'wear' ? '通勤/坐下/蹲起' : '梳妆台/通勤补涂') + '，每条 2-3 秒。\n' +
    '4) 对比镜头：1 组 before/after，同机位同光线。\n' +
    '5) BGM：轻快生活类，无人声，音量压到口播之下。\n' +
    '命名：' + (cat === 'beauty' ? 'lipstick' : cat === 'wear' ? 'tights' : 'cleaner') + '_01.mp4 顺延，按镜头顺序放。\n' +
    '输出：' + ar + '，' + PX + '，' + dur + ' 秒，成片 1 条 + 变体 2 条（换开头 3 秒）。\n' +
    '台词：\n' + scenes.map(s => '[' + s.a + '-' + s.b + 's] ' + s.vo).join('\n');
  return res;
}
function p3paint(){
  const s = P3SCRIPT; if (!s) return;
  $('#p3outsub').textContent = s.dur + ' 秒 ｜ ' + s.ar + ' ｜ ' + s.kindName;
  $('#p3titles').innerHTML = s.titles.map((t, i) => '<div class="p3t" data-t="' + esc(t) + '"><b>' + (i + 1) + '</b>' + esc(t) + '</div>').join('');
  $('#p3tb').innerHTML = '<tr><th style="white-space:nowrap">时间</th><th style="white-space:nowrap">画面</th><th>口播 / 台词</th><th style="white-space:nowrap">字幕</th></tr>' +
    s.scenes.map(x => '<tr><td class="num" style="white-space:nowrap">' + x.a + '-' + x.b + 's</td>' +
      '<td style="white-space:normal;color:var(--ink2)">' + esc(x.shot) + '</td>' +
      '<td style="white-space:normal">' + esc(x.vo) + '</td>' +
      '<td style="white-space:normal;color:var(--ink3)">' + esc(x.sub || '—') + '</td></tr>').join('');
  $('#p3meta').innerHTML = '<div style="font-size:12px;line-height:1.7;color:var(--ink2)">' +
    '<b style="color:var(--ink)">卖点</b>：' + esc(s.sells.join(' / ')) + '<br>' +
    '<b style="color:var(--ink)">CTA</b>：' + esc(s.cta) + '<br>' +
    '<b style="color:var(--ink)">话题</b>：' + esc(s.tags.join(' ')) + '</div>';
  $('#p3prompt').value = s.promptZh || s.prompt || '';
  $('#p3promptEn').value = s.promptEn || '';
  $('#p3assets').value = s.assets;
  if ($('#p3chk')){
    const c = s.checks || {rows: [], text: ''};
    const over = (c.rows || []).filter(x => x.over);
    $('#p3chk').innerHTML = '<b style="color:' + (over.length ? 'var(--bad)' : 'var(--ok)') + '">' + esc(c.text || '') + '</b>' +
      (over.length ? '<br>超字：' + over.map(x => x.t + '（' + x.n + '/' + x.cap + '）').join('、') : '');
  }
  $('#p3titles').querySelectorAll('.p3t').forEach(el => el.onclick = () => p3copy(el.dataset.t, '标题'));
}
function p3gen(){
  const p = P3ROWS[+$('#p3prod').value];
  if (!p){ toast('先选商品'); return; }
  const sells = ($('#p3sell').value || '').split('\n').map(x => x.trim()).filter(Boolean);
  P3SCRIPT = p3script(p, {dur: +$('#p3dur').value, ar: $('#p3ar').value, kind: $('#p3kind').value,
                          voice: $('#p3voice').value, sells: sells});
  $('#p3outCard').hidden = false;
  p3paint();
  toast('脚本已生成');
}
function p3copy(txt, what){
  if (!txt) return;
  const done = () => toast('已复制' + (what || ''));
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(txt).then(done).catch(() => p3copyFallback(txt, done));
  } else p3copyFallback(txt, done);
}
function p3copyFallback(txt, done){
  const ta = document.createElement('textarea');
  ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); done(); } catch (e) { toast('复制失败，手动选一下'); }
  document.body.removeChild(ta);
}
function p3readB64(file){
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onload = () => { const s = String(fr.result || ''); res(s.slice(s.indexOf(',') + 1)); };
    fr.onerror = () => rej(fr.error || new Error('读取失败'));
    fr.readAsDataURL(file);
  });
}
async function p3pickfile(){
  const btn = $('#p3pickFile'); if (!btn) return;
  const old = btn.textContent;
  btn.disabled = true;
  btn.textContent = '等你在弹窗里选…';
  try {
    const r = await fetch(BRIDGE + '/api/pickfile', {
      method: 'POST', headers: {'content-type': 'application/json'},
      body: JSON.stringify({title: '选择要上传的成片（mp4）', initial: $('#p3path').value || ''})
    }).then(x => x.json());
    if (r.ok && r.path){
      $('#p3path').value = r.path;
      if ($('#p3file')) $('#p3file').value = '';
      $('#p3upRes').innerHTML = '<b style="color:var(--ok)">已选</b> ' + esc(r.name || '') +
        ' ｜ ' + ((r.size || 0) / 1048576).toFixed(1) + 'M（桥直读，不走浏览器上传）';
      toast('成片路径已填入');
    } else {
      $('#p3upRes').innerHTML = '<b style="color:var(--bad)">' + esc(r.error || '没选到') + '</b>';
    }
  } catch (e) {
    $('#p3upRes').innerHTML = '<b style="color:var(--bad)">出错：' + esc(String(e && e.message || e)) + '</b>';
  }
  btn.disabled = false;
  btn.textContent = old;
}
async function p3upload(){
  const f = $('#p3file').files && $('#p3file').files[0];
  const pp = ($('#p3path').value || '').trim();
  if (!f && !pp){ toast('选一个文件，或者填成片在本机的路径'); return; }
  const prod = P3ROWS[+$('#p3prod').value];
  const btn = $('#p3upload');
  btn.disabled = true;
  $('#p3upRes').innerHTML = '<b style="color:var(--ink2)">上传中…' + (pp ? '（桥读本地文件）' : '（浏览器传文件）') + ' 大文件要等几十秒</b>';
  try {
    const body = {product: prod ? prod.name : ''};
    if (pp) body.path = pp;
    else { body.name = f.name; body.b64 = await p3readB64(f); }
    const r = await fetch(BRIDGE + '/api/video/upload', {
      method: 'POST', headers: {'content-type': 'application/json'},
      body: JSON.stringify(body)
    }).then(x => x.json());
    if (r.ok){
      $('#p3upRes').innerHTML = '<b style="color:var(--ok)">已进视频库</b> photo_id ' + esc(r.photo_id);
      toast('上传成功');
    } else {
      $('#p3upRes').innerHTML = '<b style="color:var(--bad)">没传上去</b> ' +
        esc(r.message || r.error || ('code ' + (r.code === undefined ? '?' : r.code)));
    }
  } catch (e) {
    $('#p3upRes').innerHTML = '<b style="color:var(--bad)">出错：' + esc(String(e && e.message || e)) + '</b>';
  }
  btn.disabled = false;
  p3vlog();
}
async function p3vlog(){
  const tb = $('#p3vlog'); if (!tb) return;
  try {
    const r = await fetch(BRIDGE + '/api/video/log?n=20').then(x => x.json());
    const rows = r.rows || [];
    if (!rows.length){
      tb.innerHTML = '<tr><td style="padding:10px 14px;font-size:12px;color:var(--ink3)">还没有上传过成片</td></tr>';
      return;
    }
    tb.innerHTML = '<tr><th style="white-space:nowrap">时间</th><th>商品</th><th style="white-space:nowrap">大小</th><th style="white-space:nowrap">photo_id</th><th style="white-space:nowrap">结果</th></tr>' +
      rows.map(x => '<tr><td class="num" style="white-space:nowrap;color:var(--ink2)">' + esc((x.t || '').slice(5)) + '</td>' +
        '<td style="white-space:normal">' + esc((x.product || x.name || '').slice(0, 18)) + '</td>' +
        '<td class="num" style="white-space:nowrap">' + ((x.size || 0) / 1048576).toFixed(1) + 'M</td>' +
        '<td class="num" style="white-space:nowrap">' + esc(x.photo_id || '—') + '</td>' +
        '<td style="white-space:nowrap;color:' + (x.photo_id ? 'var(--ok)' : 'var(--bad)') + '">' +
        (x.photo_id ? '成功' : esc((x.msg || '失败').slice(0, 20))) + '</td></tr>').join('');
  } catch (e) { tb.innerHTML = '<tr><td style="padding:10px 14px;font-size:12px;color:var(--ink3)">档案读不出来</td></tr>'; }
}
let P3JOB = '';
let _p3mixT = null;
async function p3mixinfo(){
  try {
    const r = await fetch(BRIDGE + '/api/mix/info').then(x => x.json());
    if ($('#p3mixDir') && !$('#p3mixDir').value) $('#p3mixDir').value = r.mat_dir || '';
    if ($('#p3mixSub')) $('#p3mixSub').textContent = r.ready
      ? ('MoneyPrinterTurbo 就绪 ｜ 素材 ' + (r.mats || 0) + ' 个')
      : 'MoneyPrinterTurbo 未就绪';
    const last = (r.rows || [])[0];
    if (last && last.status === 'running' && !P3JOB){ P3JOB = last.id; p3mixpoll(); }
  } catch (e) {}
  p3mixlog();
}
async function p3mixpick(){
  const btn = $('#p3mixPick'); if (!btn) return;
  const old = btn.textContent;
  btn.disabled = true;
  btn.textContent = '等你在弹窗里选…';
  if ($('#p3mixRes')) $('#p3mixRes').innerHTML = '<b style="color:var(--ink2)">系统选文件夹弹窗已弹出，没看到的话看任务栏或按 Alt+Tab</b>';
  try {
    const r = await fetch(BRIDGE + '/api/pickdir', {
      method: 'POST', headers: {'content-type': 'application/json'},
      body: JSON.stringify({title: '选择混剪素材目录（放 mp4 / jpg）', initial: $('#p3mixDir').value || ''})
    }).then(x => x.json());
    if (r.ok && r.path){
      $('#p3mixDir').value = r.path;
      if ($('#p3mixRes')) $('#p3mixRes').innerHTML = '<b style="color:var(--ok)">素材目录已切换</b>';
      toast('素材目录已切换');
      p3mixinfo();
    } else {
      if ($('#p3mixRes')) $('#p3mixRes').innerHTML = '<b style="color:var(--bad)">' + esc(r.error || '没选到') + '</b>';
    }
  } catch (e) {
    if ($('#p3mixRes')) $('#p3mixRes').innerHTML = '<b style="color:var(--bad)">出错：' + esc(String(e && e.message || e)) + '</b>';
  }
  btn.disabled = false;
  btn.textContent = old;
}
async function p3mixrun(){
  if (!P3SCRIPT){ toast('先生成脚本'); return; }
  const p = P3ROWS[+$('#p3prod').value];
  const script = P3SCRIPT.scenes.map(s => s.vo).filter(Boolean).join('，') + '。';
  const btn = $('#p3mixRun');
  btn.disabled = true;
  $('#p3mixRes').innerHTML = '<b style="color:var(--ink2)">提交渲染…</b>';
  try {
    const r = await fetch(BRIDGE + '/api/mix/start', {
      method: 'POST', headers: {'content-type': 'application/json'},
      body: JSON.stringify({script: script, product: p ? p.name : '', ar: P3SCRIPT.ar,
                            voice: $('#p3voice').value, clip: $('#p3mixClip').value,
                            subtitle: $('#p3mixSubOn').value, dir: $('#p3mixDir').value})
    }).then(x => x.json());
    if (!r.ok){
      $('#p3mixRes').innerHTML = '<b style="color:var(--bad)">' + esc(r.error || '没提交上') + '</b>';
      btn.disabled = false; return;
    }
    P3JOB = r.job.id;
    toast('开始出片，约 1-3 分钟');
    $('#p3mixRes').innerHTML = '<b style="color:var(--ink2)">渲染中…配音 → 字幕 → 拼素材</b>';
    p3mixpoll();
  } catch (e) {
    $('#p3mixRes').innerHTML = '<b style="color:var(--bad)">出错：' + esc(String(e && e.message || e)) + '</b>';
  }
  btn.disabled = false;
  p3mixlog();
}
function p3mixpoll(){
  clearTimeout(_p3mixT);
  if (!P3JOB) return;
  p3mixstatus();
  _p3mixT = setTimeout(p3mixpoll, 5000);
}
async function p3mixstatus(){
  try {
    const r = await fetch(BRIDGE + '/api/mix/status?id=' + encodeURIComponent(P3JOB)).then(x => x.json());
    if (!r.ok) return;
    const j = r.job || {};
    const lastline = ((r.tail || []).slice(-1)[0] || '').slice(0, 90);
    if (j.status === 'running'){
      $('#p3mixRes').innerHTML = '<b style="color:var(--ink2)">渲染中…</b> ' + esc(lastline);
    } else if (j.status === 'done'){
      $('#p3mixRes').innerHTML = '<b style="color:var(--ok)">出片完成</b> ' +
        ((j.size || 0) / 1048576).toFixed(1) + 'M ｜ 已填进上传路径';
      if ($('#p3path')) $('#p3path').value = j.out;
      clearTimeout(_p3mixT);
      toast('成片好了');
    } else if (j.status === 'fail'){
      $('#p3mixRes').innerHTML = '<b style="color:var(--bad)">渲染失败</b> ' + esc((j.error || '').slice(0, 120));
      clearTimeout(_p3mixT);
    }
    p3mixlog();
  } catch (e) {}
}
async function p3mixlog(){
  const tb = $('#p3mixLog'); if (!tb) return;
  try {
    const r = await fetch(BRIDGE + '/api/mix/list').then(x => x.json());
    const rows = r.rows || [];
    if (!rows.length){
      tb.innerHTML = '<tr><td style="padding:10px 14px;font-size:12px;color:var(--ink3)">还没有出过片</td></tr>';
      return;
    }
    const ST = {running: '渲染中', done: '完成', fail: '失败'};
    tb.innerHTML = '<tr><th style="white-space:nowrap">时间</th><th>商品</th><th style="white-space:nowrap">规格</th><th style="white-space:nowrap">大小</th><th style="white-space:nowrap">结果</th></tr>' +
      rows.map(x => '<tr><td class="num" style="white-space:nowrap;color:var(--ink2)">' + esc((x.t || '').slice(5)) + '</td>' +
        '<td style="white-space:normal">' + esc((x.product || '').slice(0, 16)) + '</td>' +
        '<td class="num" style="white-space:nowrap">' + esc((x.ar || '') + ' / ' + (x.clip || '') + 's') + '</td>' +
        '<td class="num" style="white-space:nowrap">' + ((x.size || 0) / 1048576).toFixed(1) + 'M</td>' +
        '<td style="white-space:nowrap;color:' + (x.status === 'done' ? 'var(--ok)' : x.status === 'fail' ? 'var(--bad)' : 'var(--ink2)') + '">' +
        (ST[x.status] || x.status || '—') + '</td></tr>').join('');
  } catch (e) { tb.innerHTML = '<tr><td style="padding:10px 14px;font-size:12px;color:var(--ink3)">任务表读不出来</td></tr>'; }
}
function p3full(){
  const s = P3SCRIPT; if (!s) return '';
  const lines = ['# ' + s.prod.name, '售价 ' + s.prod.price.toFixed(2) + ' ｜ 佣金 ' + (s.prod.comm || 0) + '% ｜ ' + s.dur + 's ｜ ' + s.ar + ' ｜ ' + s.kindName, '',
    '## 标题备选'];
  s.titles.forEach((t, i) => lines.push((i + 1) + '. ' + t));
  lines.push('', '## 分镜');
  s.scenes.forEach(x => lines.push('[' + x.a + '-' + x.b + 's] 画面：' + x.shot + ' ｜ 口播：' + x.vo + (x.sub ? ' ｜ 字幕：' + x.sub : '')));
  lines.push('', '## 卖点：' + s.sells.join(' / '), '## CTA：' + s.cta, '## 话题：' + s.tags.join(' '),
    '', '## AI 视频提示词（中文版）', s.promptZh || s.prompt || '',
    '', '## AI 视频提示词（英文版）', s.promptEn || '',
    (s.checks && s.checks.text ? '\n## 自检：' + s.checks.text : ''),
    '', '## 混剪素材需求单', s.assets);
  return lines.join('\n');
}


let P5ROWS = [];
function p5v(id, d){ const v = parseFloat($(id).value); return isNaN(v) ? d : v; }
function p5core(price, comm, fee, reb, f, b){
  const c = price * comm, fe = c * fee;
  const net = (c - fe) * (1 - f - b);
  const floor = net > 0 ? (price / net) / (1 + reb) : 0;
  return {c: c, fe: fe, net: net, floor: floor};
}
function p5open(){
  const el = $('#p5'); if (!el) return;
  setNav(4); el.classList.add('on'); document.body.style.overflow = 'hidden';
  p5load();
}
function p5close(){ $('#p5').classList.remove('on'); document.body.style.overflow = ''; }
function p5params(){
  return {fee: p5v('#p5fee', 0) / 100, reb: p5v('#p5reb', 0) / 100,
          f: p5v('#p5reff', 0) / 100, b: p5v('#p5refb', 0) / 100};
}
function p5calc(){
  const price = p5v('#p5price', 0), comm = p5v('#p5comm', 0) / 100;
  const pp = p5params(), want = p5v('#p5want', 0);
  const r = p5core(price, comm, pp.fee, pp.reb, pp.f, pp.b);
  const need = (r.net - want) > 0 ? (price / (r.net - want)) / (1 + pp.reb) : 0;
  const rows = [
    ['商品佣金（元/件）', r.c.toFixed(2)],
    ['平台扣点（元/件）', r.fe.toFixed(2)],
    ['净利润（元/件）', r.net.toFixed(2)],
    ['保本 ROI（不亏不赚）', r.net > 0 ? r.floor.toFixed(2) : '—'],
    ['每单想净赚 ' + want.toFixed(2) + ' 元，需要 ROI', need > 0 ? need.toFixed(2) : '净利不够，赚不到这个数']
  ];
  $('#p5out').innerHTML = rows.map((row, i) =>
    '<tr><td style="white-space:nowrap">' + esc(row[0]) + '</td><td class="num"' +
    (i === 3 ? ' style="font-weight:700;color:var(--ok)"' : '') + '>' + esc(row[1]) + '</td></tr>').join('');
  p5paint();
}
function p5f(v){ return v > 0 ? v.toFixed(2) : ''; }
function p5eff(p, pp){
  const r = p5core(p.price, p.comm / 100, pp.fee, pp.reb, pp.f, pp.b);
  const af = r.net > 0 ? r.floor : 0;
  const fl = p.ov.floor != null ? p.ov.floor : af;
  return {net: r.net, floor: fl, auto: af,
          red: p.ov.red != null ? p.ov.red : (fl > 0 ? fl * 0.85 : 0),
          bud: p.ov.bud != null ? p.ov.bud : (fl > 0 ? fl * 1.15 : 0)};
}
function p5reset(){
  P5ROWS.forEach(function(p){ p.ov = {floor: null, red: null, bud: null}; });
  p5paint(); toast('已恢复自动计算');
}
function p5paint(){
  if (!P5ROWS.length){
    $('#p5tab').innerHTML = '<tr><td style="padding:12px;color:var(--ink2)">没取到商品，先在「2 测品」刷新一下商品列表。</td></tr>';
    return;
  }
  const pp = p5params();
  const man = (p, k) => (p.ov[k] != null ? ' p5man' : '');
  $('#p5tab').innerHTML = '<tr><th style="white-space:normal">商品</th><th class="num">售价</th><th class="num">佣金%</th><th class="num">净利/件</th><th class="num">保本ROI</th><th class="num">红线</th><th class="num">加预算线</th></tr>' +
    P5ROWS.map((p, i) => {
      const e = p5eff(p, pp);
      const box = (k, val, extra) =>
        '<td class="num"><input class="cellin' + man(p, k) + '" data-i="' + i + '" data-k="' + k + '"' +
        ' value="' + p5f(val) + '" inputmode="decimal" style="width:58px' + (extra || '') + '"></td>';
      return '<tr><td style="white-space:normal">' + esc((p.name || '').slice(0, 14)) + '</td>' +
        '<td class="num" style="white-space:nowrap">' + p.price.toFixed(2) + '</td>' +
        '<td class="num"><input class="cellin' + (p.src === 'def' ? ' p5def' : '') + '" data-i="' + i +
        '" data-k="comm" value="' + p.comm + '" inputmode="decimal" style="width:52px"' +
        (p.src === 'def' ? ' title="选品池里没这个品，佣金率按 30% 估的，请手填"' : ' title="来自选品池"') + '></td>' +
        '<td class="num" style="white-space:nowrap">' + e.net.toFixed(2) + '</td>' +
        box('floor', e.floor, ';font-weight:700') + box('red', e.red) + box('bud', e.bud) + '</tr>';
    }).join('');
  $('#p5tab').querySelectorAll('input[data-k]').forEach(function(inp){
    inp.oninput = function(){
      const i = +inp.dataset.i, k = inp.dataset.k, row = P5ROWS[i];
      if (!row) return;
      const raw = String(inp.value).trim(), v = parseFloat(raw);
      if (k === 'comm'){
        if (isNaN(v)) return;
        row.comm = v;
      } else {
        row.ov[k] = (raw === '' || isNaN(v)) ? null : v;
        inp.classList.toggle('p5man', row.ov[k] != null);
        p5sync(row, inp.closest('tr'));
        return;
      }
      p5sync(row, inp.closest('tr'));
    };
  });
}
function p5sync(row, tr){
  if (!tr) return;
  const pp = p5params(), e = p5eff(row, pp), tds = tr.querySelectorAll('td');
  if (tds[3]) tds[3].textContent = e.net.toFixed(2);
  [['floor', 4], ['red', 5], ['bud', 6]].forEach(function(x){
    const box = tds[x[1]] && tds[x[1]].querySelector('input');
    if (box && row.ov[x[0]] == null) box.value = p5f(e[x[0]]);
  });
}
async function p5load(){
  p5calc();
  let snaps = [];
  try {
    const r = await fetch(BRIDGE + '/api/products').then(x => x.json());
    snaps = r.comm_snaps || [];
    P5ROWS = (r.products || []).map(p => {
      let cr = (p.comm && p.comm > 0) ? p.comm : p5commOf(p.product_id);
      return {id: p.product_id, name: p.title, price: p.price,
              comm: cr == null ? 30 : cr, src: cr == null ? 'def' : 'pick',
              from: p.comm_from || '',
              ov: {floor: null, red: null, bud: null}};
    });
  } catch (e) { P5ROWS = []; }
  if (P5ROWS.length){
    const hit = P5ROWS.filter(p => p.src === 'pick').length;
    $('#p5pn').textContent = P5ROWS.length + ' 个品类，佣金率带出 ' + hit + '/' + P5ROWS.length;
  } else $('#p5pn').textContent = '';
  p5paint();
}
function p5commOf(pid){
  try {
    const rows = (typeof DATA !== 'undefined' && DATA && DATA.p) ? DATA.p : [];
    const key = String(pid);
    for (let i = 0; i < rows.length; i++){
      if (String(rows[i][9]) === key){
        const v = parseFloat(rows[i][3]);
        if (!isNaN(v) && v > 0) return v;
      }
    }
  } catch (e) {}
  return null;
}
function p5apply(){
  const pp = p5params();
  const eff = P5ROWS.map(p => p5eff(p, pp)).filter(e => e.red > 0);
  if (!eff.length){ $('#p5applyRes').innerHTML = '<b style="color:var(--bad)">先在分品表里填佣金率或红线</b>'; return; }
  const red = Math.max.apply(null, eff.map(e => e.red));
  const bud = Math.max.apply(null, eff.map(e => e.bud));
  $('#p4tStop').value = red.toFixed(2);
  $('#p4tGood').value = bud.toFixed(2);
  $('#p4sStop').value = red.toFixed(2);
  $('#p4sTarget').value = bud.toFixed(2);
  $('#p5applyRes').innerHTML = '<b style="color:var(--ok)">已填入</b> 红线 ' + red.toFixed(2) +
    '、加预算线 ' + bud.toFixed(2) + '，回上一步点保存';
  toast('已填进考核方案，记得点保存');
}

function p4fill(cfg){
  if (!cfg) return;
  const set = (sel, v) => { const e = $(sel); if (e) e.value = v; };
  const t = cfg.test || cfg, s = cfg.scale || {};
  const nn = v => (v === undefined || v === null) ? '' : v;
  set('#p4tStage', nn(t.stage_days)); set('#p4tWin', nn(t.window_days));
  set('#p4tMin', nn(t.min_charge)); set('#p4tStop', nn(t.stop_roi));
  set('#p4tWatch', nn(t.watch_roi)); set('#p4tGood', nn(t.good_roi));
  set('#p4tPct', nn(t.scale_pct)); set('#p4tCap', nn(t.budget_cap));
  set('#p4tPromo', nn(t.promote_orders));
  set('#p4tAstop', t.auto_stop ? '1' : '0');
  set('#p4tAscale', t.auto_scale ? '1' : '0');
  set('#p4sWin', nn(s.window_days)); set('#p4sMin', nn(s.min_charge));
  set('#p4sStop', nn(s.stop_roi)); set('#p4sTarget', nn(s.target_roi));
  set('#p4sCpa', nn(s.cpa_cap)); set('#p4sDrop', nn(s.drop_pct));
  set('#p4sNotify', s.notify === false ? '0' : '1');
  set('#p4refresh', nn(cfg.refresh_min));
  set('#p4dry', cfg.dry_run ? '1' : '0');
  set('#p4fb', cfg.feishu_push === false ? '0' : '1');
}
function p4cfg(){
  const f = (sel, d) => { const v = parseFloat($(sel).value); return isNaN(v) ? d : v; };
  const i = (sel, d) => { const v = parseInt($(sel).value, 10); return isNaN(v) ? d : v; };
  return {
    test: {
      stage_days: i('#p4tStage', 2), window_days: i('#p4tWin', 2),
      min_charge: f('#p4tMin', 120), stop_roi: f('#p4tStop', 1),
      watch_roi: f('#p4tWatch', 1.8), good_roi: f('#p4tGood', 2.5),
      scale_pct: i('#p4tPct', 30), budget_cap: f('#p4tCap', 600),
      promote_orders: i('#p4tPromo', 10),
      auto_stop: $('#p4tAstop').value === '1',
      auto_scale: $('#p4tAscale').value === '1'
    },
    scale: {
      window_days: i('#p4sWin', 3), min_charge: f('#p4sMin', 300),
      stop_roi: f('#p4sStop', 1), target_roi: f('#p4sTarget', 2),
      cpa_cap: f('#p4sCpa', 60), drop_pct: i('#p4sDrop', 50),
      notify: $('#p4sNotify').value === '1'
    },
    refresh_min: i('#p4refresh', 30),
    dry_run: $('#p4dry').value === '1',
    feishu_push: $('#p4fb').value === '1'
  };
}

async function p4load(){
  const [k, m] = await Promise.all([
    fetch(BRIDGE + '/api/kpi/get').then(r => r.json()).catch(e => ({ok: false, error: e.message})),
    fetch(BRIDGE + '/api/monitor/last').then(r => r.json()).catch(() => ({ok: false}))
  ]);
  if (k.ok) p4fill(k.cfg);
  if (m && m.ok) p4render(m);
  else {
    $('#p4last').textContent='复盘数据尚未读取';
    $('#p4tab').innerHTML='<tr><td style="padding:14px;white-space:normal">'+esc((m && m.error) || '复盘服务暂不可用')+'。请在账号核验与任务页查看接入状态。</td></tr>';
    $('#p4acts').innerHTML='<tr><td style="padding:14px">未执行计划调整。</td></tr>';
    window.loadWorkbenchHistory();
  }
  const rm = (k.cfg && k.cfg.refresh_min) || 30;
  if (P4T) clearInterval(P4T);
  P4T = setInterval(() => { if ($('#p4').classList.contains('on')) p4load(); }, Math.max(5, rm) * 60000);
}

function p4render(m){
  const rows = m.rows || [];
  const acc = m.account || null;
  $('#p4last').textContent = m.ts ? ('最近一轮 ' + m.ts + (m.execute ? '（已执行）' : '（只判定）')) : '还没跑过';
  // 判定表
  if (!rows.length){
    $('#p4tab').innerHTML = '<tr><td style="padding:14px;color:var(--ink2);white-space:normal;line-height:1.7">' +
      (m.source === 'plan'
        ? '<b>计划维度查询成功，但当前没有可判定的计划花费明细。</b> ' + esc(m.note || '可能所选日期没有消耗；请核对日期和计划状态。')
        : '本轮未取得计划维度数据，未执行自动暂停或预算调整。原因：' + esc(m.note || '全站报表没有返回计划明细') + '。') + '</td></tr>';
  } else {
    const cls = j => (j || '').indexOf('预警') >= 0 ? 'bad'
      : (j === '建议停' || (j || '').indexOf('关注') >= 0 ? 'warn'
        : ((j || '').indexOf('达标') >= 0 || (j || '').indexOf('健康') >= 0 ? 'ok' : 'warn'));
    $('#p4tab').innerHTML = '<tr><th>计划名</th><th>阶段</th><th class="num">天数</th><th class="num">窗口</th><th class="num">花费</th><th class="num">GMV</th><th class="num">订单</th><th class="num">ROI</th><th>判定</th><th>依据与建议</th></tr>' +
      rows.map(r => {
        const st = r.stage === 'scale' ? '<span class="stg s">成熟期</span>' : '<span class="stg t">测品期</span>';
        const tip = esc(r.why || '') + (r.advice ? ' → ' + esc(r.advice) : '');
        return '<tr><td style="white-space:normal">' + esc(r.name || r.campaign_id) + '</td><td>' + st + '</td>' +
          '<td class="num">' + (r.days_run == null ? '—' : r.days_run) + '</td><td class="num">' + (r.win_days || '—') + '天</td>' +
          '<td class="num">' + (r.charge || 0) + '</td><td class="num">' + (r.gmv || 0) + '</td><td class="num">' + (r.orders || 0) + '</td><td class="num">' + (r.roi || 0) + '</td>' +
          '<td><span class="jd ' + cls(r.judge) + '">' + esc(r.judge) + '</span></td><td style="white-space:normal">' + tip + '</td></tr>';
      }).join('');
    const al = (m.alerts || []).length;
    if (al) $('#p4last').textContent += '｜成熟期预警 ' + al + ' 条';
  }

  // 动作与预警
  const acts = m.actions || [];
  const als = m.alerts || [];
  const push = m.push || {};
  let ptag = '';
  if (acts.length || als.length) ptag = push.ok ? ' · 已推飞书' + (push.at ? ' ' + push.at : '') : (' · 飞书推送失败：' + (push.error || push.err || '未知'));
  $('#p4actn').textContent = (acts.length ? ('处置 ' + acts.length + ' 条') : '') + (als.length ? ('｜预警 ' + als.length + ' 条') : '') + ptag;
  if (!acts.length && !als.length){
    $('#p4acts').innerHTML = '<tr><td style="padding:12px;color:var(--ink2)">本轮没有执行动作、也没有成熟期预警（' + (m.source === 'plan' ? '没到红线、也没达标' : '拿不到计划数据') + '）</td></tr>';
  } else {
    let html = '<tr><th>计划</th><th>类型</th><th>内容</th></tr>';
    html += acts.map(a => '<tr><td>' + esc(a.campaign_id) + '</td><td><span class="jd ok">自动处置</span></td>' +
      '<td style="white-space:normal">' + esc(a.act) + '：<span style="color:' + (a.ok ? 'var(--ok)' : 'var(--bad)') + '">' + esc(a.detail || (a.ok ? '成功' : '失败')) + '</span></td></tr>').join('');
    html += als.map(al => '<tr><td style="white-space:normal">' + esc((al.name || al.campaign_id).slice(0, 18)) + '</td>' +
      '<td><span class="jd warn">' + esc(al.grade) + '</span></td>' +
      '<td style="white-space:normal">' + esc(al.why) + '<br><span style="color:var(--ink2)">建议：' + esc(al.advice) + '</span></td></tr>').join('');
    $('#p4acts').innerHTML = html;
  }
  window.loadWorkbenchHistory();
}


async function p4run(execute){
  $('#p4Run').disabled = true;
  const old = $('#p4Run').textContent;
  $('#p4Run').textContent = '跑着呢…';
  const r = await fetch(BRIDGE + '/api/monitor/run', {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({execute: !!execute})
  }).then(x => x.json()).catch(e => ({ok: false, error: e.message}));
  $('#p4Run').disabled = false; $('#p4Run').textContent = old;
  if (!r.ok){ toast('跑失败：' + (r.error || '连不上桥')); return; }
  p4render(r);
  toast(r.source === 'plan'
    ? ('跑完：' + (r.rows.length) + ' 个计划，执行 ' + (r.actions || []).length + ' 条')
    : (r.source === 'account' ? '没有逐计划报表结果，本轮未执行调整；请查看返回原因' : '计划报表请求未完成，本轮未执行调整；请稍后重试或查看返回码'));
}

if ($('#p4Close')) $('#p4Close').onclick = p4close;
if ($('#p4Calc')) $('#p4Calc').onclick = p5open;
if ($('#p5Close')) $('#p5Close').onclick = p5close;
if ($('#p5Apply')) $('#p5Apply').onclick = p5apply;
['#p5price', '#p5comm', '#p5fee', '#p5reb', '#p5reff', '#p5refb', '#p5want'].forEach(function(s){
  const e = $(s); if (e) e.oninput = p5calc;
});
if ($('#p4Reload')) $('#p4Reload').onclick = p4load;
if ($('#p4Run')) $('#p4Run').onclick = () => {
  const c = p4cfg();
  if (c.auto_stop || c.auto_scale){
    if (!confirm('这会按考核方案真改计划：\n· 自动暂停达到了「' + c.stop_roi + '」红线的投放中计划\n· 给达标计划加预算到不超 ' + c.budget_cap + ' 元\n\n确定执行？')) return;
  }
  p4run(true);
};
if ($('#p4Save')) $('#p4Save').onclick = async () => {
  const r = await fetch(BRIDGE + '/api/kpi/set', {
    method: 'POST', headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(p4cfg())
  }).then(x => x.json()).catch(e => ({ok: false, error: e.message}));
  if (r.ok){ p4fill(r.cfg); $('#p4saveRes').innerHTML = '<b style="color:var(--ok)">已保存</b> 下一轮按新阈值判定'; toast('考核方案已保存'); }
  else $('#p4saveRes').innerHTML = '<b style="color:var(--bad)">保存失败：' + esc(r.error || '') + '</b>';
};
</script>
<script>
(function(){
 const hint='请先完成执行电脑连接、身份核验及业务适配';
 const unavailable=['shelfBtn','p2OpenShelf','p2go','p3mixRun','p3mixPick','p4Run','p4Save'];
 document.addEventListener('click',e=>{if(e.target.closest('#p2plans button,'+unavailable.map(id=>'#'+id).join(','))){e.preventDefault();e.stopImmediatePropagation();toast(hint);}},true);
 unavailable.forEach(id=>{const el=$('#'+id);if(el){el.disabled=true;el.title=hint;}});
 ['p4tAstop','p4tAscale','p4sNotify','p4fb'].forEach(id=>{const el=$('#'+id);if(el){el.value='0';el.disabled=true;}});
 $('#p4dry').value='1';$('#p4dry').disabled=true;
 $('#p4hisTip').textContent='执行记录只属于当前工作区。外部消息推送尚未配置。';
 async function loginStates(){const el=document.getElementById('onlineExecutionState');try{const r=await fetch('/workbench/api/execution');if(r.status===401){window.openOnlineAccount();return;}if(!r.ok)throw Error();const j=await r.json();el.textContent=j.online?'执行电脑在线 · 账号与业务就绪情况请查看任务结果':j.paired?'执行电脑离线 · 账号任务等待电脑恢复':'尚未连接执行电脑';}catch(e){el.textContent='请登录工作台账号后连接真实业务数据';}}
 loginStates();setInterval(()=>{if(!document.hidden)loginStates()},10000);window.addEventListener('focus',loginStates);
 startBridge=async()=>{window.openOnlineAccount();};
 const chip=$('#bridgeChip');if(chip)chip.onclick=()=>{window.openOnlineAccount();};
 ['shelfBtn','next','p2OpenShelf','p2go'].forEach(id=>{const el=$('#'+id);if(el){el.disabled=true;el.title=hint;}});
 document.querySelectorAll('.st').forEach(el=>{el.removeAttribute('aria-disabled');el.title='查看此步骤；实际任务以接入状态为准';});
})();
</script><script>
window.addEventListener('workbench-session',e=>{
 P2ROI_KEY='ai-toushou-plan-roi-v2:'+e.detail.workspace;
 P2R={categories:{},products:{},fee:30,rebate:15};
 try{const saved=JSON.parse(localStorage.getItem(P2ROI_KEY)||'null');if(saved)Object.assign(P2R,saved);}catch(_){}
 // Report rendering and session invalidation are handled by report.js.
});
</script><script src="./pages-video.js?v=0ef58a5bf657"></script></body>
</html>

