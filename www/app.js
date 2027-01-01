"use strict";
/* JobProof — offline job photo evidence book.
   Cold start first: first screen renders from local state only.
   IAP / GPS / network-ish work is lazy and failure-tolerant. */

/* ---------------- i18n ---------------- */
var STR = {
  en: {
    tagline:"Job photo evidence & client reports", settings:"Settings",
    payTitle:"Unlock JobProof",
    payBody:"Free version keeps up to 3 jobs. One payment unlocks everything, forever — no subscription, no account.",
    payF1:"Unlimited jobs", payF2:"Your company name & logo on PDF reports",
    payF3:"All future updates included", restore:"Restore purchase", unlock:"Unlock", later:"Maybe later",
    searchPh:"Search client or address…", newJob:"+ New job",
    noJobs:"No jobs yet.\nTap “+ New job”, then photograph the site before, during and after the work.",
    freeLeft:function(n){return "Free version: "+n+" of 3 jobs used";},
    unlocked:"Unlocked — unlimited jobs",
    active:"In progress", done:"Completed", photos:function(n){return n+" photo"+(n===1?"":"s");},
    client:"Client name", address:"Site address", status:"Status", save:"Save", cancel:"Cancel",
    jobTitleNew:"New job", jobTitleEdit:"Edit job", edit:"Edit", del:"Delete job",
    delJobQ:"Delete this job and all its photos? This cannot be undone.",
    back:"← Jobs", created:"Created",
    takePhoto:"📷 Take photo", addPhotos:"Add from gallery",
    renameGroup:"Rename", addGroup:"+ Add group",
    groupName:"Group name", defaultGroups:["Before","During","After"],
    report:"📄 Client PDF report", exportZip:"Export ZIP (photos + report)",
    signTitle:"Client signature", signHint:"Ask the client to sign below. It is added to the PDF report.",
    clear:"Clear", undo:"Undo", saveSig:"Save signature", signed:"Signed", resign:"Re-sign",
    note:"Photo note", notePh:"e.g. Existing crack on north wall, before we started",
    annotate:"Annotate", delPhoto:"Delete photo", close:"Close",
    annoTitle:"Annotate photo", arrow:"Arrow", circle:"Circle", saveAnno:"Save annotation",
    annoHint:"Drag on the photo to draw. The original photo is kept; the annotated copy is used in reports.",
    takenAt:"Taken", gps:"GPS",
    setTitle:"Settings", company:"Company name (report header)", logo:"Company logo",
    chooseLogo:"Choose logo", removeLogo:"Remove logo",
    brandLocked:"Custom report header is part of the unlock.",
    gpsToggle:"Record GPS location with photos (optional)",
    gpsHint:"Off by default. When on, each photo tries to save coordinates; if location is unavailable the photo is still saved.",
    backup:"Backup", exportBackup:"Export full backup file", importBackup:"Import backup file",
    backupHint:"One file with all jobs and photos. Keep it somewhere safe; importing replaces current data.",
    importQ:"Importing replaces ALL current jobs and photos. Continue?",
    about:"About", aboutBody:"JobProof works fully offline. No account, no ads, no tracking. Your photos never leave this device unless you share them.",
    unlockBtn:"Unlock unlimited jobs", restoreBtn:"Restore purchase",
    needUnlockJobs:"Free version is limited to 3 jobs. Unlock for unlimited jobs.",
    saved:"Saved", deleted:"Deleted", photoAdded:function(n){return n+" photo(s) added";},
    working:"Working…", reportReady:"Report ready", zipReady:"ZIP ready", backupReady:"Backup ready",
    imported:"Backup imported", importBad:"That file is not a JobProof backup.",
    sigSaved:"Signature saved", annoSaved:"Annotation saved",
    buyInApp:"Purchases are available in the app from Google Play / App Store.",
    buyOk:"Unlocked — unlimited jobs. Thank you!",
    buyPending:"Purchase finished but entitlement not confirmed yet — tap Restore purchase.",
    buyCancel:"Purchase cancelled.", buyFail:"Purchase failed: ",
    restoreOk:"Purchase restored — unlimited jobs.",
    restoreNone:"No previous purchase found for this account.",
    restoreFail:"Restore failed: ",
    noPhotos:"No photos in this group yet.",
    reportOf:"Job photo report", clientLbl:"Client", addressLbl:"Site", dateLbl:"Report date",
    sigLbl:"Client signature", sigDateLbl:"Date", noSig:"(not signed)",
    pageLbl:function(a,b){return "Page "+a+" / "+b;}
  },
  zh: {
    tagline:"工地照片证据本与客户报告", settings:"设置",
    payTitle:"解锁 JobProof",
    payBody:"免费版最多保留 3 个工地。一次付费永久解锁全部功能——无订阅、无账号。",
    payF1:"工地数量不限", payF2:"PDF 报告带你的公司名与 Logo",
    payF3:"包含后续所有更新", restore:"恢复购买", unlock:"解锁", later:"以后再说",
    searchPh:"搜索客户或地址…", newJob:"+ 新建工地",
    noJobs:"还没有工地。\n点「+ 新建工地」，然后按开工前/施工中/完工拍照留证。",
    freeLeft:function(n){return "免费版：已用 "+n+" / 3 个工地";},
    unlocked:"已解锁——工地不限",
    active:"进行中", done:"已完工", photos:function(n){return n+" 张照片";},
    client:"客户名", address:"工地地址", status:"状态", save:"保存", cancel:"取消",
    jobTitleNew:"新建工地", jobTitleEdit:"编辑工地", edit:"编辑", del:"删除工地",
    delJobQ:"删除这个工地和它的全部照片？此操作不可恢复。",
    back:"← 工地列表", created:"创建于",
    takePhoto:"📷 拍照", addPhotos:"从相册添加",
    renameGroup:"改名", addGroup:"+ 添加分组",
    groupName:"分组名", defaultGroups:["开工前","施工中","完工"],
    report:"📄 客户 PDF 报告", exportZip:"导出 ZIP（照片+报告）",
    signTitle:"客户签字", signHint:"请客户在下方签字，将加入 PDF 报告末尾。",
    clear:"清空", undo:"撤销", saveSig:"保存签字", signed:"已签字", resign:"重新签字",
    note:"照片备注", notePh:"例如：开工前北墙已有裂缝",
    annotate:"标注", delPhoto:"删除照片", close:"关闭",
    annoTitle:"标注照片", arrow:"箭头", circle:"圈选", saveAnno:"保存标注",
    annoHint:"在照片上拖动绘制。原图保留，报告中使用标注版。",
    takenAt:"拍摄于", gps:"GPS",
    setTitle:"设置", company:"公司名（报告抬头）", logo:"公司 Logo",
    chooseLogo:"选择 Logo", removeLogo:"移除 Logo",
    brandLocked:"自定义报告抬头包含在解锁版中。",
    gpsToggle:"拍照时记录 GPS 位置（可选）",
    gpsHint:"默认关闭。开启后每张照片尝试保存坐标；定位不可用时照片照常保存。",
    backup:"备份", exportBackup:"导出整库备份文件", importBackup:"导入备份文件",
    backupHint:"一个文件包含全部工地和照片，请妥善保管；导入会替换当前数据。",
    importQ:"导入将替换当前全部工地和照片，继续？",
    about:"关于", aboutBody:"JobProof 完全离线运行。无账号、无广告、无追踪。照片只保存在本机，除非你主动分享。",
    unlockBtn:"解锁无限工地", restoreBtn:"恢复购买",
    needUnlockJobs:"免费版限 3 个工地，解锁后不限。",
    saved:"已保存", deleted:"已删除", photoAdded:function(n){return "已添加 "+n+" 张照片";},
    working:"处理中…", reportReady:"报告已生成", zipReady:"ZIP 已生成", backupReady:"备份已生成",
    imported:"备份已导入", importBad:"这不是 JobProof 备份文件。",
    sigSaved:"签字已保存", annoSaved:"标注已保存",
    buyInApp:"购买功能在 Google Play / App Store 版 App 内可用。",
    buyOk:"已解锁——工地不限，谢谢！",
    buyPending:"购买完成但权益尚未确认，请点「恢复购买」。",
    buyCancel:"购买已取消。", buyFail:"购买失败：",
    restoreOk:"购买已恢复——工地不限。",
    restoreNone:"此账号没有找到之前的购买记录。",
    restoreFail:"恢复失败：",
    noPhotos:"这个分组还没有照片。",
    reportOf:"工地照片报告", clientLbl:"客户", addressLbl:"工地", dateLbl:"报告日期",
    sigLbl:"客户签字", sigDateLbl:"日期", noSig:"（未签字）",
    pageLbl:function(a,b){return "第 "+a+" / "+b+" 页";}
  }
};
var lang = "en";
try { lang = localStorage.getItem("jobproof.lang") || ((navigator.language||"").indexOf("zh")===0 ? "zh" : "en"); } catch(e){}
function t(k){ var v = STR[lang][k]; return v == null ? (STR.en[k] == null ? k : STR.en[k]) : v; }
function applyStaticI18n(){
  document.querySelectorAll("[data-i]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i")); });
  document.getElementById("langBtn").textContent = lang === "en" ? "中文" : "EN";
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
}

/* ---------------- state ---------------- */
var FREE_JOBS = 3;
var PRODUCT_ID = "com.zuime.jobproof.unlock";
var UNLOCK_KEY = "jobproof.unlocked";
var state = { v:1, jobs:[], settings:{ company:"", logo:null, gps:false } };
var view = { name:"list", jobId:null, query:"" };
var pendingGroupId = null;

function uid(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,9); }
function isUnlocked(){ try { return localStorage.getItem(UNLOCK_KEY) === "1"; } catch(e){ return false; } }
function setUnlocked(v){ try { v ? localStorage.setItem(UNLOCK_KEY,"1") : localStorage.removeItem(UNLOCK_KEY); } catch(e){} }
function jobById(id){ return state.jobs.find(function(j){return j.id===id;}) || null; }
function photoCount(job){ return job.groups.reduce(function(n,g){return n+g.photos.length;},0); }

/* IndexedDB key-value store (photos as data URLs inside state JSON).
   Falls back to localStorage if IDB is unavailable. */
var idb = null;
function openDb(){
  return new Promise(function(resolve){
    try {
      var req = indexedDB.open("jobproof", 1);
      req.onupgradeneeded = function(){ req.result.createObjectStore("kv"); };
      req.onsuccess = function(){ idb = req.result; resolve(true); };
      req.onerror = function(){ resolve(false); };
    } catch(e){ resolve(false); }
  });
}
function dbGet(key){
  return new Promise(function(resolve){
    if (!idb) { try { resolve(localStorage.getItem("jobproof."+key)); } catch(e){ resolve(null); } return; }
    try {
      var tx = idb.transaction("kv","readonly").objectStore("kv").get(key);
      tx.onsuccess = function(){ resolve(tx.result == null ? null : tx.result); };
      tx.onerror = function(){ resolve(null); };
    } catch(e){ resolve(null); }
  });
}
var saveTimer = null;
function persist(){
  clearTimeout(saveTimer);
  saveTimer = setTimeout(function(){
    var raw = JSON.stringify(state);
    if (!idb) { try { localStorage.setItem("jobproof.state", raw); } catch(e){ toast("Storage full", true); } return; }
    try {
      var tx = idb.transaction("kv","readwrite").objectStore("kv").put(raw, "state");
      tx.onerror = function(){ toast("Save failed", true); };
    } catch(e){}
  }, 150);
}
function loadState(){
  return openDb().then(function(){ return dbGet("state"); }).then(function(raw){
    if (raw) { try { var s = JSON.parse(raw); if (s && s.v === 1 && Array.isArray(s.jobs)) state = s; } catch(e){} }
    if (!state.settings) state.settings = { company:"", logo:null, gps:false };
  }).catch(function(){});
}

/* ---------------- utils ---------------- */
function $(id){ return document.getElementById(id); }
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g, function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var toastTimer = null;
function toast(msg, isErr){
  var el = $("toast"); el.textContent = msg;
  el.className = isErr ? "err" : ""; el.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ el.style.display = "none"; }, 2600);
}
function fmtDate(ts){
  var d = new Date(ts);
  function p(n){ return (n<10?"0":"")+n; }
  return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+" "+p(d.getHours())+":"+p(d.getMinutes());
}
function fmtDay(ts){ return fmtDate(ts).slice(0,10); }
function dataUrlToBytes(u){
  var b64 = u.split(",")[1] || "";
  var bin = atob(b64), out = new Uint8Array(bin.length);
  for (var i=0;i<bin.length;i++) out[i] = bin.charCodeAt(i);
  return out;
}
function bytesToB64(bytes){
  var s = "", CH = 0x8000;
  for (var i=0;i<bytes.length;i+=CH) s += String.fromCharCode.apply(null, bytes.subarray(i,i+CH));
  return btoa(s);
}
function safeName(s){ return String(s||"job").replace(/[^\w\- ]+/g,"").trim().replace(/\s+/g,"-").slice(0,40) || "job"; }

/* CRC32 + store-only ZIP writer (no compression; photos are JPEG) */
var CRC_TABLE = null;
function crc32(bytes){
  if (!CRC_TABLE) {
    CRC_TABLE = new Int32Array(256);
    for (var n=0;n<256;n++){ var c=n; for (var k=0;k<8;k++) c = (c&1) ? (0xEDB88320 ^ (c>>>1)) : (c>>>1); CRC_TABLE[n]=c; }
  }
  var crc = -1;
  for (var i=0;i<bytes.length;i++) crc = (crc>>>8) ^ CRC_TABLE[(crc ^ bytes[i]) & 0xFF];
  return (crc ^ -1) >>> 0;
}
function makeZip(files){ /* files: [{name, bytes:Uint8Array}] -> Uint8Array */
  var enc = new TextEncoder(), chunks = [], central = [], offset = 0;
  var now = new Date();
  var dosTime = ((now.getHours()&31)<<11) | ((now.getMinutes()&63)<<5) | ((Math.floor(now.getSeconds()/2))&31);
  var dosDate = (((Math.max(0,now.getFullYear()-1980))&127)<<9) | (((now.getMonth()+1)&15)<<5) | (now.getDate()&31);
  files.forEach(function(f){
    var nameB = enc.encode(f.name), crc = crc32(f.bytes), size = f.bytes.length;
    var lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0,0x04034b50,true); lh.setUint16(4,20,true); lh.setUint16(6,0x0800,true);
    lh.setUint16(8,0,true); lh.setUint16(10,dosTime,true); lh.setUint16(12,dosDate,true);
    lh.setUint32(14,crc,true); lh.setUint32(18,size,true); lh.setUint32(22,size,true);
    lh.setUint16(26,nameB.length,true); lh.setUint16(28,0,true);
    chunks.push(new Uint8Array(lh.buffer), nameB, f.bytes);
    var ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0,0x02014b50,true); ch.setUint16(4,20,true); ch.setUint16(6,20,true);
    ch.setUint16(8,0x0800,true); ch.setUint16(10,0,true);
    ch.setUint16(12,dosTime,true); ch.setUint16(14,dosDate,true);
    ch.setUint32(16,crc,true); ch.setUint32(20,size,true); ch.setUint32(24,size,true);
    ch.setUint16(28,nameB.length,true); ch.setUint32(42,offset,true);
    central.push(new Uint8Array(ch.buffer), nameB);
    offset += 30 + nameB.length + size;
  });
  var centralSize = central.reduce(function(n,c){return n+c.length;},0);
  var end = new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  end.setUint16(8,files.length,true); end.setUint16(10,files.length,true);
  end.setUint32(12,centralSize,true); end.setUint32(16,offset,true);
  var all = chunks.concat(central, [new Uint8Array(end.buffer)]);
  var total = all.reduce(function(n,c){return n+c.length;},0);
  var out = new Uint8Array(total), pos = 0;
  all.forEach(function(c){ out.set(c,pos); pos += c.length; });
  return out;
}

/* Save/share bytes: native Filesystem+Share in app, browser download on web. */
function saveBytes(bytes, name, mime){
  var Cap = window.Capacitor, plugins = Cap && Cap.Plugins;
  if (Cap && Cap.isNativePlatform && Cap.isNativePlatform() && plugins && plugins.Filesystem && plugins.Share) {
    return plugins.Filesystem.writeFile({ path:name, data:bytesToB64(bytes), directory:"CACHE" })
      .then(function(w){ return plugins.Share.share({ title:name, url:w.uri }); });
  }
  var blob = new Blob([bytes], { type: mime || "application/octet-stream" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
  return Promise.resolve();
}

/* ---------------- rendering ---------------- */
function openSheet(html){ $("sheetBody").innerHTML = html; $("sheetModal").classList.add("open"); }
function closeSheet(){ $("sheetModal").classList.remove("open"); $("sheetBody").innerHTML = ""; }

function render(){
  applyStaticI18n();
  if (view.name === "detail" && jobById(view.jobId)) renderDetail();
  else { view.name = "list"; renderList(); }
}

function renderList(){
  var fab = $("fab");
  fab.textContent = t("newJob"); fab.style.display = "block";
  fab.onclick = function(){
    if (!isUnlocked() && state.jobs.length >= FREE_JOBS) { toast(t("needUnlockJobs"), true); openPaywall(); return; }
    jobForm(null);
  };
  var q = view.query.trim().toLowerCase();
  var jobs = state.jobs.filter(function(j){
    return !q || (j.client+" "+j.address).toLowerCase().indexOf(q) >= 0;
  }).slice().sort(function(a,b){ return b.createdAt - a.createdAt; });
  var html = '<div class="card"><input type="search" id="q" placeholder="'+esc(t("searchPh"))+'" value="'+esc(view.query)+'">'
    + '<div class="mut" style="margin-top:8px">'
    + (isUnlocked() ? '<span class="badge">'+esc(t("unlocked"))+'</span>'
                    : '<span class="badge free">'+esc(t("freeLeft")(state.jobs.length))+'</span>')
    + '</div></div>';
  if (!jobs.length) html += '<div class="card empty">'+esc(t("noJobs")).replace(/\n/g,"<br>")+'</div>';
  jobs.forEach(function(j){
    html += '<div class="card job" data-job="'+j.id+'"><div class="row"><h3 class="grow">'+esc(j.client||"—")+'</h3>'
      + '<span class="badge'+(j.status==="done"?" done":"")+'">'+esc(j.status==="done"?t("done"):t("active"))+'</span></div>'
      + (j.address ? '<div class="mut">'+esc(j.address)+'</div>' : '')
      + '<div class="mut">'+esc(t("created"))+' '+fmtDay(j.createdAt)+' · '+esc(t("photos")(photoCount(j)))
      + (j.signature ? ' · ✍ '+esc(t("signed")) : '') + '</div></div>';
  });
  $("app").innerHTML = html;
  $("q").addEventListener("input", function(e){
    view.query = e.target.value;
    var pos = e.target.selectionStart;
    renderList();
    var q2 = $("q"); q2.focus(); try { q2.setSelectionRange(pos,pos); } catch(err){}
  });
  document.querySelectorAll("[data-job]").forEach(function(el){
    el.addEventListener("click", function(){ view = { name:"detail", jobId:el.getAttribute("data-job"), query:view.query }; render(); window.scrollTo(0,0); });
  });
}

function jobForm(job){
  var isNew = !job;
  openSheet('<h2>'+esc(isNew?t("jobTitleNew"):t("jobTitleEdit"))+'</h2>'
    + '<label class="f">'+esc(t("client"))+'</label><input type="text" id="jfClient" value="'+esc(job?job.client:"")+'">'
    + '<label class="f">'+esc(t("address"))+'</label><input type="text" id="jfAddr" value="'+esc(job?job.address:"")+'">'
    + '<label class="f">'+esc(t("status"))+'</label><select id="jfStatus">'
    + '<option value="active"'+(job&&job.status==="active"?" selected":"")+'>'+esc(t("active"))+'</option>'
    + '<option value="done"'+(job&&job.status==="done"?" selected":"")+'>'+esc(t("done"))+'</option></select>'
    + '<div class="row" style="margin-top:16px"><button id="jfCancel">'+esc(t("cancel"))+'</button>'
    + '<button id="jfSave" class="primary grow">'+esc(t("save"))+'</button></div>'
    + (isNew ? '' : '<hr><button id="jfDel" class="danger" style="width:100%">'+esc(t("del"))+'</button>'));
  $("jfCancel").onclick = closeSheet;
  $("jfSave").onclick = function(){
    var client = $("jfClient").value.trim(), addr = $("jfAddr").value.trim(), st = $("jfStatus").value;
    if (isNew) {
      var j = { id:uid(), client:client, address:addr, status:st, createdAt:Date.now(), signature:null, sigAt:null,
        groups: t("defaultGroups").map(function(n){ return { id:uid(), name:n, photos:[] }; }) };
      state.jobs.push(j); persist(); closeSheet();
      view = { name:"detail", jobId:j.id, query:view.query }; render();
    } else {
      job.client = client; job.address = addr; job.status = st;
      persist(); closeSheet(); render(); toast(t("saved"));
    }
  };
  if (!isNew) $("jfDel").onclick = function(){
    if (!confirm(t("delJobQ"))) return;
    state.jobs = state.jobs.filter(function(j){ return j.id !== job.id; });
    persist(); closeSheet(); view.name = "list"; render(); toast(t("deleted"));
  };
  setTimeout(function(){ var i = $("jfClient"); if (i) i.focus(); }, 60);
}

function renderDetail(){
  var job = jobById(view.jobId);
  var fab = $("fab"); fab.style.display = "none";
  var html = '<div class="row" style="margin-bottom:10px"><button id="backBtn">'+esc(t("back"))+'</button>'
    + '<span class="grow"></span><button id="editBtn">'+esc(t("edit"))+'</button></div>'
    + '<div class="card"><div class="row"><h3 class="grow" style="margin:0;font-size:19px">'+esc(job.client||"—")+'</h3>'
    + '<span class="badge'+(job.status==="done"?" done":"")+'">'+esc(job.status==="done"?t("done"):t("active"))+'</span></div>'
    + (job.address ? '<div class="mut">'+esc(job.address)+'</div>' : '')
    + '<div class="mut">'+esc(t("created"))+' '+fmtDay(job.createdAt)+' · '+esc(t("photos")(photoCount(job)))+'</div>'
    + '<div class="row" style="margin-top:12px"><button id="repBtn" class="primary grow">'+esc(t("report"))+'</button>'
    + '<button id="zipBtn" class="grow">'+esc(t("exportZip"))+'</button></div></div>';
  job.groups.forEach(function(g){
    html += '<h2 class="sec"><span class="grow">'+esc(g.name)+' <span class="mut">('+g.photos.length+')</span></span>'
      + '<button data-rename="'+g.id+'" style="font-size:13px;padding:5px 10px">'+esc(t("renameGroup"))+'</button></h2>'
      + '<div class="row"><button class="primary" data-cam="'+g.id+'">'+esc(t("takePhoto"))+'</button>'
      + '<button data-gal="'+g.id+'">'+esc(t("addPhotos"))+'</button></div>';
    if (!g.photos.length) html += '<p class="mut">'+esc(t("noPhotos"))+'</p>';
    else {
      html += '<div class="grid">';
      g.photos.forEach(function(p){
        html += '<div class="thumb" data-photo="'+g.id+':'+p.id+'"><img src="'+(p.annotated||p.img)+'" alt="">'
          + (p.note ? '<span class="dot"></span>' : '')
          + '<span class="ts">'+fmtDate(p.at)+'</span></div>';
      });
      html += '</div>';
    }
  });
  html += '<div class="row" style="margin-top:16px"><button id="addGroupBtn">'+esc(t("addGroup"))+'</button></div>'
    + '<div class="card" style="margin-top:16px"><div class="row"><b class="grow">'+esc(t("signTitle"))+'</b>'
    + (job.signature ? '<span class="badge">✍ '+esc(t("signed"))+' '+fmtDay(job.sigAt||job.createdAt)+'</span>' : '')
    + '</div>'
    + (job.signature ? '<img src="'+job.signature+'" style="max-width:100%;max-height:110px;margin-top:8px" alt="">' : '')
    + '<div class="row" style="margin-top:10px"><button id="signBtn" class="primary grow">'
    + esc(job.signature ? t("resign") : t("signTitle")) + '</button></div></div>';
  $("app").innerHTML = html;
  $("backBtn").onclick = function(){ view.name = "list"; render(); };
  $("editBtn").onclick = function(){ jobForm(job); };
  $("repBtn").onclick = function(){ busyExport(function(){ return buildReport(job); }, "reportReady"); };
  $("zipBtn").onclick = function(){ busyExport(function(){ return buildZip(job); }, "zipReady"); };
  $("signBtn").onclick = function(){ signSheet(job); };
  $("addGroupBtn").onclick = function(){ groupForm(job, null); };
  document.querySelectorAll("[data-cam]").forEach(function(el){
    el.onclick = function(){ pendingGroupId = el.getAttribute("data-cam"); $("camInput").click(); };
  });
  document.querySelectorAll("[data-gal]").forEach(function(el){
    el.onclick = function(){ pendingGroupId = el.getAttribute("data-gal"); $("galInput").click(); };
  });
  document.querySelectorAll("[data-rename]").forEach(function(el){
    el.onclick = function(){
      var g = job.groups.find(function(x){ return x.id === el.getAttribute("data-rename"); });
      if (g) groupForm(job, g);
    };
  });
  document.querySelectorAll("[data-photo]").forEach(function(el){
    el.onclick = function(){
      var parts = el.getAttribute("data-photo").split(":");
      var g = job.groups.find(function(x){ return x.id === parts[0]; });
      var p = g && g.photos.find(function(x){ return x.id === parts[1]; });
      if (g && p) photoSheet(job, g, p);
    };
  });
}

function groupForm(job, group){
  openSheet('<h2>'+esc(group ? t("renameGroup") : t("addGroup"))+'</h2>'
    + '<label class="f">'+esc(t("groupName"))+'</label><input type="text" id="gfName" value="'+esc(group?group.name:"")+'">'
    + '<div class="row" style="margin-top:16px"><button id="gfCancel">'+esc(t("cancel"))+'</button>'
    + '<button id="gfSave" class="primary grow">'+esc(t("save"))+'</button></div>');
  $("gfCancel").onclick = closeSheet;
  $("gfSave").onclick = function(){
    var name = $("gfName").value.trim(); if (!name) return;
    if (group) group.name = name;
    else job.groups.push({ id:uid(), name:name, photos:[] });
    persist(); closeSheet(); render();
  };
}

/* ---------------- photos ---------------- */
function fileToPhoto(file){
  return new Promise(function(resolve, reject){
    var url = URL.createObjectURL(file);
    var img = new Image();
    img.onload = function(){
      URL.revokeObjectURL(url);
      var MAX = 1600, w = img.naturalWidth, h = img.naturalHeight;
      var scale = Math.min(1, MAX / Math.max(w,h));
      var c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(w*scale)); c.height = Math.max(1, Math.round(h*scale));
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = function(){ URL.revokeObjectURL(url); reject(new Error("bad image")); };
    img.src = url;
  });
}
function currentGps(){
  if (!state.settings.gps || !navigator.geolocation) return Promise.resolve(null);
  return new Promise(function(resolve){
    var done = false;
    var timer = setTimeout(function(){ if (!done){ done = true; resolve(null); } }, 4000);
    try {
      navigator.geolocation.getCurrentPosition(function(pos){
        if (done) return; done = true; clearTimeout(timer);
        resolve({ lat:+pos.coords.latitude.toFixed(6), lng:+pos.coords.longitude.toFixed(6) });
      }, function(){ if (!done){ done = true; clearTimeout(timer); resolve(null); } },
      { timeout:3500, maximumAge:60000 });
    } catch(e){ clearTimeout(timer); resolve(null); }
  });
}
function addFilesToGroup(job, groupId, files){
  var g = job.groups.find(function(x){ return x.id === groupId; });
  if (!g || !files.length) return;
  toast(t("working"));
  currentGps().then(function(gps){
    var chain = Promise.resolve(), added = 0;
    Array.prototype.forEach.call(files, function(f){
      chain = chain.then(function(){
        return fileToPhoto(f).then(function(dataUrl){
          g.photos.push({ id:uid(), img:dataUrl, annotated:null, note:"", at:Date.now(), gps:gps });
          added++;
        }).catch(function(){});
      });
    });
    return chain.then(function(){
      persist(); render(); toast(t("photoAdded")(added));
    });
  });
}

function photoSheet(job, group, photo){
  openSheet('<h2>'+esc(group.name)+'</h2>'
    + '<img src="'+(photo.annotated||photo.img)+'" style="width:100%;border-radius:12px" alt="">'
    + '<p class="mut">'+esc(t("takenAt"))+' '+fmtDate(photo.at)
    + (photo.gps ? ' · '+esc(t("gps"))+' '+photo.gps.lat+', '+photo.gps.lng : '') + '</p>'
    + '<label class="f">'+esc(t("note"))+'</label>'
    + '<textarea id="phNote" rows="2" placeholder="'+esc(t("notePh"))+'">'+esc(photo.note||"")+'</textarea>'
    + '<div class="row" style="margin-top:12px"><button id="phAnno">'+esc(t("annotate"))+'</button>'
    + '<button id="phDel" class="danger">'+esc(t("delPhoto"))+'</button>'
    + '<span class="grow"></span><button id="phClose">'+esc(t("close"))+'</button>'
    + '<button id="phSave" class="primary">'+esc(t("save"))+'</button></div>');
  $("phClose").onclick = closeSheet;
  $("phSave").onclick = function(){
    photo.note = $("phNote").value.trim(); persist(); closeSheet(); render(); toast(t("saved"));
  };
  $("phDel").onclick = function(){
    group.photos = group.photos.filter(function(p){ return p.id !== photo.id; });
    persist(); closeSheet(); render(); toast(t("deleted"));
  };
  $("phAnno").onclick = function(){ photo.note = $("phNote").value.trim(); persist(); annotateSheet(job, group, photo); };
}

/* Annotation: arrow / circle drawn on overlay canvas, flattened copy saved.
   Original photo is always retained. */
function annotateSheet(job, group, photo){
  openSheet('<h2>'+esc(t("annoTitle"))+'</h2><p class="mut">'+esc(t("annoHint"))+'</p>'
    + '<div id="annoWrap"><img id="annoImg" src="'+photo.img+'" alt=""><canvas id="annoCv"></canvas></div>'
    + '<div class="row" style="margin-top:12px"><div class="seg grow">'
    + '<button id="annoArrow" class="on">'+esc(t("arrow"))+'</button>'
    + '<button id="annoCircle">'+esc(t("circle"))+'</button></div>'
    + '<button id="annoUndo">'+esc(t("undo"))+'</button><button id="annoClear">'+esc(t("clear"))+'</button></div>'
    + '<div class="row" style="margin-top:12px"><button id="annoCancel">'+esc(t("cancel"))+'</button>'
    + '<button id="annoSave" class="primary grow">'+esc(t("saveAnno"))+'</button></div>');
  var img = $("annoImg"), cv = $("annoCv"), shapes = [], mode = "arrow", cur = null;
  function sizeCanvas(){
    cv.width = img.clientWidth * 2; cv.height = img.clientHeight * 2;
    drawShapes();
  }
  function drawShapes(){
    var x = cv.getContext("2d");
    x.clearRect(0,0,cv.width,cv.height);
    x.strokeStyle = "#ff3b30"; x.fillStyle = "#ff3b30";
    x.lineWidth = Math.max(4, cv.width/140); x.lineCap = "round";
    shapes.concat(cur ? [cur] : []).forEach(function(s){
      if (s.type === "circle") {
        x.beginPath();
        x.ellipse((s.x1+s.x2)/2*cv.width, (s.y1+s.y2)/2*cv.height,
          Math.abs(s.x2-s.x1)/2*cv.width, Math.abs(s.y2-s.y1)/2*cv.height, 0, 0, Math.PI*2);
        x.stroke();
      } else {
        var x1=s.x1*cv.width, y1=s.y1*cv.height, x2=s.x2*cv.width, y2=s.y2*cv.height;
        x.beginPath(); x.moveTo(x1,y1); x.lineTo(x2,y2); x.stroke();
        var ang = Math.atan2(y2-y1, x2-x1), L = Math.max(18, cv.width/28);
        x.beginPath(); x.moveTo(x2,y2);
        x.lineTo(x2 - L*Math.cos(ang-0.45), y2 - L*Math.sin(ang-0.45));
        x.lineTo(x2 - L*Math.cos(ang+0.45), y2 - L*Math.sin(ang+0.45));
        x.closePath(); x.fill();
      }
    });
  }
  if (img.complete) sizeCanvas(); else img.onload = sizeCanvas;
  function pos(e){
    var r = cv.getBoundingClientRect();
    return { x:(e.clientX-r.left)/r.width, y:(e.clientY-r.top)/r.height };
  }
  cv.addEventListener("pointerdown", function(e){
    e.preventDefault(); cv.setPointerCapture(e.pointerId);
    var p = pos(e); cur = { type:mode, x1:p.x, y1:p.y, x2:p.x, y2:p.y };
  });
  cv.addEventListener("pointermove", function(e){
    if (!cur) return; var p = pos(e); cur.x2 = p.x; cur.y2 = p.y; drawShapes();
  });
  function end(){ if (cur){ shapes.push(cur); cur = null; drawShapes(); } }
  cv.addEventListener("pointerup", end);
  cv.addEventListener("pointercancel", end);
  $("annoArrow").onclick = function(){ mode="arrow"; $("annoArrow").classList.add("on"); $("annoCircle").classList.remove("on"); };
  $("annoCircle").onclick = function(){ mode="circle"; $("annoCircle").classList.add("on"); $("annoArrow").classList.remove("on"); };
  $("annoUndo").onclick = function(){ shapes.pop(); drawShapes(); };
  $("annoClear").onclick = function(){ shapes = []; drawShapes(); };
  $("annoCancel").onclick = function(){ photoSheet(job, group, photo); };
  $("annoSave").onclick = function(){
    var base = new Image();
    base.onload = function(){
      var c = document.createElement("canvas");
      c.width = base.naturalWidth; c.height = base.naturalHeight;
      var x = c.getContext("2d");
      x.drawImage(base, 0, 0);
      x.strokeStyle = "#ff3b30"; x.fillStyle = "#ff3b30";
      x.lineWidth = Math.max(4, c.width/140); x.lineCap = "round";
      shapes.forEach(function(s){
        if (s.type === "circle") {
          x.beginPath();
          x.ellipse((s.x1+s.x2)/2*c.width, (s.y1+s.y2)/2*c.height,
            Math.abs(s.x2-s.x1)/2*c.width, Math.abs(s.y2-s.y1)/2*c.height, 0, 0, Math.PI*2);
          x.stroke();
        } else {
          var x1=s.x1*c.width, y1=s.y1*c.height, x2=s.x2*c.width, y2=s.y2*c.height;
          x.beginPath(); x.moveTo(x1,y1); x.lineTo(x2,y2); x.stroke();
          var ang = Math.atan2(y2-y1, x2-x1), L = Math.max(18, c.width/28);
          x.beginPath(); x.moveTo(x2,y2);
          x.lineTo(x2 - L*Math.cos(ang-0.45), y2 - L*Math.sin(ang-0.45));
          x.lineTo(x2 - L*Math.cos(ang+0.45), y2 - L*Math.sin(ang+0.45));
          x.closePath(); x.fill();
        }
      });
      photo.annotated = shapes.length ? c.toDataURL("image/jpeg", 0.85) : null;
      persist(); closeSheet(); render(); toast(t("annoSaved"));
    };
    base.src = photo.img;
  };
}

/* Signature pad — adapted from 签章 Seal & Sign stroke capture. */
function signSheet(job){
  openSheet('<h2>'+esc(t("signTitle"))+'</h2><p class="mut">'+esc(t("signHint"))+'</p>'
    + '<canvas class="pad" id="sigPad"></canvas>'
    + '<div class="row" style="margin-top:12px"><button id="sigUndo">'+esc(t("undo"))+'</button>'
    + '<button id="sigClear">'+esc(t("clear"))+'</button><span class="grow"></span>'
    + '<button id="sigCancel">'+esc(t("cancel"))+'</button>'
    + '<button id="sigSave" class="primary">'+esc(t("saveSig"))+'</button></div>');
  var c = $("sigPad"), strokes = [], cur = null;
  var dpr = window.devicePixelRatio || 1;
  function size(){
    var r = c.getBoundingClientRect();
    c.width = Math.round(r.width*dpr); c.height = Math.round(r.height*dpr);
    redraw();
  }
  function redraw(){
    var x = c.getContext("2d");
    x.clearRect(0,0,c.width,c.height);
    x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = "#17202a"; x.lineWidth = 2.4*dpr;
    strokes.forEach(function(s){
      x.beginPath();
      s.forEach(function(p,i){ i ? x.lineTo(p.x,p.y) : x.moveTo(p.x,p.y); });
      x.stroke();
    });
  }
  function pos(e){
    var r = c.getBoundingClientRect();
    return { x:(e.clientX-r.left)*c.width/r.width, y:(e.clientY-r.top)*c.height/r.height };
  }
  c.addEventListener("pointerdown", function(e){
    e.preventDefault(); c.setPointerCapture(e.pointerId);
    cur = [pos(e)]; strokes.push(cur);
  });
  c.addEventListener("pointermove", function(e){ if (cur){ cur.push(pos(e)); redraw(); } });
  function end(){ cur = null; }
  c.addEventListener("pointerup", end);
  c.addEventListener("pointercancel", end);
  size();
  $("sigUndo").onclick = function(){ strokes.pop(); redraw(); };
  $("sigClear").onclick = function(){ strokes = []; redraw(); };
  $("sigCancel").onclick = closeSheet;
  $("sigSave").onclick = function(){
    if (!strokes.length) { closeSheet(); return; }
    var minX=1e9,minY=1e9,maxX=0,maxY=0;
    strokes.forEach(function(s){ s.forEach(function(p){
      minX=Math.min(minX,p.x); minY=Math.min(minY,p.y);
      maxX=Math.max(maxX,p.x); maxY=Math.max(maxY,p.y);
    });});
    var pad = 20;
    minX=Math.max(0,minX-pad); minY=Math.max(0,minY-pad);
    maxX=Math.min(c.width,maxX+pad); maxY=Math.min(c.height,maxY+pad);
    var out = document.createElement("canvas");
    out.width = Math.max(1,maxX-minX); out.height = Math.max(1,maxY-minY);
    out.getContext("2d").drawImage(c, minX, minY, out.width, out.height, 0, 0, out.width, out.height);
    job.signature = out.toDataURL("image/png");
    job.sigAt = Date.now();
    persist(); closeSheet(); render(); toast(t("sigSaved"));
  };
}

/* ---------------- export: timestamp burn, PDF, ZIP, backup ---------------- */
function burnTimestamp(photo){
  return new Promise(function(resolve){
    var img = new Image();
    img.onload = function(){
      var c = document.createElement("canvas");
      c.width = img.naturalWidth; c.height = img.naturalHeight;
      var x = c.getContext("2d");
      x.drawImage(img, 0, 0);
      var label = fmtDate(photo.at) + (photo.gps ? "  " + photo.gps.lat + ", " + photo.gps.lng : "");
      var fs = Math.max(22, Math.round(c.width/34));
      x.font = "600 " + fs + "px sans-serif";
      var tw = x.measureText(label).width, pad = Math.round(fs*0.55);
      x.fillStyle = "rgba(0,0,0,0.55)";
      x.fillRect(c.width - tw - pad*2, c.height - fs - pad*2, tw + pad*2, fs + pad*2);
      x.fillStyle = "#fff"; x.textBaseline = "middle";
      x.fillText(label, c.width - tw - pad, c.height - fs/2 - pad + 1);
      resolve(c.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = function(){ resolve(photo.annotated || photo.img); };
    img.src = photo.annotated || photo.img;
  });
}

/* PDF text: pdf-lib standard fonts are Latin-only. Non-Latin text (e.g.
   Chinese client names) is rendered to a PNG via canvas and embedded,
   so reports never break on CJK input. */
function textImage(text, px, weight, color){
  var c = document.createElement("canvas");
  var x = c.getContext("2d");
  var font = (weight||"400") + " " + px + "px sans-serif";
  x.font = font;
  c.width = Math.max(2, Math.ceil(x.measureText(text).width) + 8);
  c.height = Math.ceil(px * 1.35);
  x = c.getContext("2d");
  x.font = font; x.fillStyle = color || "#17202a"; x.textBaseline = "middle";
  x.fillText(text, 2, c.height/2);
  return c.toDataURL("image/png");
}
function isLatin(s){ return /^[\x00-\x7F]*$/.test(s || ""); }

function buildReportBytes(job){
  var PDFLib = window.PDFLib;
  if (!PDFLib) return Promise.reject(new Error("pdf-lib missing"));
  var brand = isUnlocked() ? (state.settings.company || "") : "";
  var logo = isUnlocked() ? state.settings.logo : null;
  return PDFLib.PDFDocument.create().then(function(doc){
    return doc.embedFont(PDFLib.StandardFonts.Helvetica).then(function(font){
      return doc.embedFont(PDFLib.StandardFonts.HelveticaBold).then(function(bold){
        var W = 595, H = 842, M = 42; /* A4 pt */
        var ink = PDFLib.rgb(0.09,0.13,0.16), mut = PDFLib.rgb(0.41,0.44,0.48), acc = PDFLib.rgb(0.04,0.43,0.31);
        function drawText(page, text, x, y, size, f, color){
          if (!text) return Promise.resolve(0);
          if (isLatin(text)) {
            page.drawText(text, { x:x, y:y, size:size, font:f||font, color:color||ink });
            return Promise.resolve((f||font).widthOfTextAtSize(text, size));
          }
          var px = Math.round(size*3);
          return doc.embedPng(dataUrlToBytes(textImage(text, px, (f===bold?"700":"400"),
            color===mut ? "#68707a" : color===acc ? "#0b6e4f" : "#17202a")))
            .then(function(im){
              var w = im.width/3, h = im.height/3;
              page.drawImage(im, { x:x, y:y - h*0.28, width:w, height:h });
              return w;
            });
        }
        function header(page, pageNo, pageTotal){
          var jobs = [];
          page.drawRectangle({ x:0, y:H-54, width:W, height:54, color:PDFLib.rgb(0.09,0.13,0.16) });
          jobs.push(drawText(page, brand || "JobProof", M, H-36, 16, bold, PDFLib.rgb(1,1,1)));
          jobs.push(drawText(page, t("pageLbl")(pageNo, pageTotal), W-M-70, H-36, 9, font, PDFLib.rgb(0.78,0.81,0.84)));
          if (logo) {
            jobs.push(doc.embedPng(dataUrlToBytes(logo)).then(function(im){
              var h = 34, w = im.width * h / im.height;
              if (w > 130) { w = 130; h = im.height * w / im.width; }
              page.drawImage(im, { x:W-M-w, y:H-44, width:w, height:h });
            }).catch(function(){}));
          }
          return Promise.all(jobs);
        }
        /* plan pages: cover + photo pages (2 photos/page) */
        var flat = [];
        job.groups.forEach(function(g){ g.photos.forEach(function(p){ flat.push({ g:g, p:p }); }); });
        var photoPages = Math.max(1, Math.ceil(flat.length/2));
        var total = 1 + photoPages;
        var chain = Promise.resolve();
        /* cover */
        chain = chain.then(function(){
          var page = doc.addPage([W,H]);
          return header(page, 1, total).then(function(){
            var y = H - 130, steps = [];
            steps.push(function(){ return drawText(page, t("reportOf"), M, y, 26, bold); });
            y -= 46;
            [[t("clientLbl"), job.client||"—"], [t("addressLbl"), job.address||"—"],
             [t("dateLbl"), fmtDay(Date.now())], [t("created"), fmtDay(job.createdAt)],
             [t("status"), job.status==="done" ? t("done") : t("active")]].forEach(function(row){
              (function(label, val, yy){
                steps.push(function(){
                  return drawText(page, label, M, yy, 11, font, mut).then(function(){
                    return drawText(page, val, M+110, yy, 13, bold);
                  });
                });
              })(row[0], row[1], y);
              y -= 30;
            });
            y -= 16;
            steps.push(function(){ return drawText(page, t("photos")(flat.length), M, y, 12, font, mut); });
            y -= 40;
            job.groups.forEach(function(g){
              (function(gg, yy){
                steps.push(function(){
                  return drawText(page, "• " + gg.name + " (" + gg.photos.length + ")", M, yy, 12, font);
                });
              })(g, y);
              y -= 24;
            });
            return steps.reduce(function(pr, fn){ return pr.then(fn); }, Promise.resolve());
          });
        });
        /* photo pages */
        for (var pi = 0; pi < photoPages; pi++) {
          (function(pi){
            chain = chain.then(function(){
              var page = doc.addPage([W,H]);
              return header(page, pi+2, total).then(function(){
                var items = flat.slice(pi*2, pi*2+2);
                if (!items.length) return drawText(page, t("noPhotos"), M, H-140, 12, font, mut);
                var slotH = (H - 54 - 30) / 2;
                var seq = Promise.resolve();
                items.forEach(function(item, idx){
                  seq = seq.then(function(){
                    var top = H - 54 - idx*slotH;
                    return drawText(page, item.g.name + " · " + fmtDate(item.p.at)
                        + (item.p.gps ? " · " + item.p.gps.lat + ", " + item.p.gps.lng : ""),
                        M, top - 24, 11, bold, acc)
                      .then(function(){ return burnTimestamp(item.p); })
                      .then(function(burned){ return doc.embedJpg(dataUrlToBytes(burned)); })
                      .then(function(im){
                        var maxW = W - M*2, maxH = slotH - 78;
                        var sc = Math.min(maxW/im.width, maxH/im.height);
                        var w = im.width*sc, h = im.height*sc;
                        page.drawImage(im, { x:M + (maxW-w)/2, y:top - 34 - h, width:w, height:h });
                        if (item.p.note) return drawText(page, item.p.note, M, top - 34 - h - 18, 11, font);
                      });
                  });
                });
                /* signature on last photo page */
                if (pi === photoPages - 1) {
                  seq = seq.then(function(){
                    var y = 92, steps = [];
                    page.drawLine({ start:{x:M,y:y+34}, end:{x:W-M,y:y+34},
                      thickness:0.7, color:PDFLib.rgb(0.85,0.83,0.79) });
                    steps.push(function(){ return drawText(page, t("sigLbl"), M, y+14, 11, font, mut); });
                    steps.push(function(){ return drawText(page, t("sigDateLbl") + ": " + (job.sigAt ? fmtDay(job.sigAt) : "—"), W-M-150, y+14, 11, font, mut); });
                    if (job.signature) {
                      steps.push(function(){
                        return doc.embedPng(dataUrlToBytes(job.signature)).then(function(im){
                          var h = 44, w = im.width * h / im.height;
                          if (w > 240) { w = 240; h = im.height * w / im.width; }
                          page.drawImage(im, { x:M+90, y:y-6, width:w, height:h });
                        }).catch(function(){});
                      });
                    } else {
                      steps.push(function(){ return drawText(page, t("noSig"), M+90, y+14, 11, font, mut); });
                    }
                    return steps.reduce(function(pr, fn){ return pr.then(fn); }, Promise.resolve());
                  });
                }
                return seq;
              });
            });
          })(pi);
        }
        return chain.then(function(){ return doc.save(); });
      });
    });
  });
}
function buildReport(job){
  return buildReportBytes(job).then(function(bytes){
    return saveBytes(bytes, "JobProof-" + safeName(job.client) + "-" + fmtDay(Date.now()) + ".pdf", "application/pdf");
  });
}
function buildZip(job){
  return buildReportBytes(job).then(function(pdfBytes){
    var files = [{ name:"report.pdf", bytes:pdfBytes }];
    var seq = Promise.resolve();
    job.groups.forEach(function(g, gi){
      g.photos.forEach(function(p, idx){
        seq = seq.then(function(){
          return burnTimestamp(p).then(function(burned){
            files.push({ name: safeName(g.name) + "/" + (idx+1) + "-" + fmtDate(p.at).replace(/[: ]/g,"-") + ".jpg",
              bytes: dataUrlToBytes(burned) });
            files.push({ name: safeName(g.name) + "/original-" + (idx+1) + ".jpg",
              bytes: dataUrlToBytes(p.img) });
          });
        });
      });
    });
    return seq.then(function(){
      var zip = makeZip(files);
      return saveBytes(zip, "JobProof-" + safeName(job.client) + "-" + fmtDay(Date.now()) + ".zip", "application/zip");
    });
  });
}
function busyExport(fn, okKey){
  toast(t("working"));
  Promise.resolve().then(fn).then(function(){ toast(t(okKey)); })
    .catch(function(err){ toast(String(err && err.message ? err.message : err), true); });
}
function exportBackup(){
  var payload = { app:"jobproof", v:1, exportedAt:new Date().toISOString(), state:state };
  var bytes = new TextEncoder().encode(JSON.stringify(payload));
  return saveBytes(bytes, "JobProof-backup-" + fmtDay(Date.now()) + ".json", "application/json");
}
function importBackup(file){
  return file.text().then(function(raw){
    var data = JSON.parse(raw);
    if (!data || data.app !== "jobproof" || !data.state || !Array.isArray(data.state.jobs))
      throw new Error(t("importBad"));
    if (!confirm(t("importQ"))) return false;
    state = data.state;
    if (!state.settings) state.settings = { company:"", logo:null, gps:false };
    persist(); view = { name:"list", jobId:null, query:"" }; render();
    toast(t("imported"));
    return true;
  }).catch(function(err){
    if (err && err.message === t("importBad")) toast(t("importBad"), true);
    else if (err instanceof SyntaxError) toast(t("importBad"), true);
    else toast(String(err && err.message ? err.message : err), true);
  });
}

/* ---------------- settings ---------------- */
function settingsSheet(){
  var s = state.settings, un = isUnlocked();
  openSheet('<h2>'+esc(t("setTitle"))+'</h2>'
    + '<div class="mut">'+(un ? esc(t("unlocked")) : esc(t("freeLeft")(state.jobs.length)))+'</div>'
    + (un ? '' : '<div class="row" style="margin-top:10px"><button id="setUnlock" class="primary grow">'+esc(t("unlockBtn"))+'</button>'
        + '<button id="setRestore">'+esc(t("restoreBtn"))+'</button></div>')
    + '<hr><label class="f">'+esc(t("company"))+'</label>'
    + '<input type="text" id="setCompany" value="'+esc(s.company||"")+'" '+(un?"":"disabled")+'>'
    + '<label class="f">'+esc(t("logo"))+'</label>'
    + (s.logo ? '<img src="'+s.logo+'" style="max-height:56px;display:block;margin-bottom:8px" alt="">' : '')
    + '<div class="row"><button id="setLogo" '+(un?"":"disabled")+'>'+esc(t("chooseLogo"))+'</button>'
    + (s.logo ? '<button id="setLogoDel">'+esc(t("removeLogo"))+'</button>' : '') + '</div>'
    + (un ? '' : '<p class="mut">'+esc(t("brandLocked"))+'</p>')
    + '<hr><label class="switch"><input type="checkbox" id="setGps" '+(s.gps?"checked":"")+'>'
    + '<span>'+esc(t("gpsToggle"))+'</span></label><p class="mut">'+esc(t("gpsHint"))+'</p>'
    + '<hr><b>'+esc(t("backup"))+'</b><p class="mut">'+esc(t("backupHint"))+'</p>'
    + '<div class="row"><button id="setExport" class="grow">'+esc(t("exportBackup"))+'</button>'
    + '<button id="setImport" class="grow">'+esc(t("importBackup"))+'</button></div>'
    + '<hr><b>'+esc(t("about"))+'</b><p class="mut">'+esc(t("aboutBody"))+'</p>'
    + '<div class="row" style="margin-top:12px"><button id="setClose" class="primary grow">'+esc(t("close"))+'</button></div>');
  $("setClose").onclick = function(){
    if (un) { state.settings.company = $("setCompany").value.trim(); persist(); }
    closeSheet(); render();
  };
  if (!un) {
    $("setUnlock").onclick = function(){ closeSheet(); openPaywall(); };
    $("setRestore").onclick = function(){ restoreUnlock(); };
  } else {
    $("setLogo").onclick = function(){ $("logoInput").click(); };
    if (s.logo) $("setLogoDel").onclick = function(){
      state.settings.logo = null; persist(); settingsSheet();
    };
  }
  $("setGps").onchange = function(e){ state.settings.gps = !!e.target.checked; persist(); };
  $("setExport").onclick = function(){ busyExport(exportBackup, "backupReady"); };
  $("setImport").onclick = function(){ $("importInput").click(); };
}

/* ---------------- IAP (lazy, failure-tolerant; pattern from Fillable PDF) ---------------- */
function iapPlugin(){
  var Cap = window.Capacitor;
  if (Cap && Cap.isNativePlatform && Cap.isNativePlatform() &&
      Cap.Plugins && Cap.Plugins.NativePurchases) return Cap.Plugins.NativePurchases;
  return null;
}
function ownsUnlock(purchases){
  return (purchases || []).some(function(p){ return p && p.productIdentifier === PRODUCT_ID; });
}
function refreshEntitlement(){
  var iap = iapPlugin();
  if (!iap) return Promise.resolve(isUnlocked());
  return iap.getPurchases({ productType:"inapp" }).then(function(res){
    var owned = ownsUnlock(res && res.purchases);
    setUnlocked(owned);
    return owned;
  }).catch(function(){ return isUnlocked(); });
}
function loadPrice(){
  var iap = iapPlugin();
  if (!iap) return;
  iap.getProducts({ productIdentifiers:[PRODUCT_ID], productType:"inapp" })
    .then(function(res){
      var p = res && res.products && res.products[0];
      if (p && p.priceString) {
        $("payPrice").textContent = p.priceString;
        $("payUpgrade").textContent = t("unlock") + " · " + p.priceString;
      }
    }).catch(function(){});
}
function openPaywall(){
  applyStaticI18n();
  $("payModal").classList.add("open");
  loadPrice(); refreshEntitlement().then(function(owned){
    if (owned) { $("payModal").classList.remove("open"); render(); }
  });
}
function buyUnlock(){
  var iap = iapPlugin();
  if (!iap) { toast(t("buyInApp"), true); return; }
  var btn = $("payUpgrade"); btn.disabled = true;
  iap.purchaseProduct({ productIdentifier:PRODUCT_ID, productType:"inapp", isConsumable:false })
    .then(function(){ return refreshEntitlement(); })
    .then(function(owned){
      btn.disabled = false;
      if (owned) { $("payModal").classList.remove("open"); render(); toast(t("buyOk")); }
      else toast(t("buyPending"), true);
    }).catch(function(err){
      btn.disabled = false;
      var msg = err && err.message ? err.message : String(err);
      toast(/cancel/i.test(msg) ? t("buyCancel") : t("buyFail") + msg, !/cancel/i.test(msg));
    });
}
function restoreUnlock(){
  var iap = iapPlugin();
  if (!iap) { toast(t("buyInApp"), true); return; }
  iap.restorePurchases().then(function(){ return refreshEntitlement(); })
    .then(function(owned){
      if (owned) { $("payModal").classList.remove("open"); closeSheet(); render(); toast(t("restoreOk")); }
      else toast(t("restoreNone"), true);
    }).catch(function(err){
      toast(t("restoreFail") + (err && err.message ? err.message : err), true);
    });
}

/* ---------------- init ---------------- */
function init(){
  applyStaticI18n();
  render(); /* first screen immediately, empty state; data fills in async */
  loadState().then(function(){ render(); });
  $("langBtn").onclick = function(){
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem("jobproof.lang", lang); } catch(e){}
    render();
  };
  $("setBtn").onclick = settingsSheet;
  $("sheetModal").addEventListener("click", function(e){ if (e.target === $("sheetModal")) closeSheet(); });
  $("payClose").onclick = function(){ $("payModal").classList.remove("open"); };
  $("payUpgrade").onclick = buyUnlock;
  $("payRestore").onclick = restoreUnlock;
  function onFiles(input){
    var job = jobById(view.jobId);
    if (job && pendingGroupId && input.files && input.files.length)
      addFilesToGroup(job, pendingGroupId, input.files);
    input.value = "";
  }
  $("camInput").addEventListener("change", function(){ onFiles($("camInput")); });
  $("galInput").addEventListener("change", function(){ onFiles($("galInput")); });
  $("logoInput").addEventListener("change", function(){
    var f = $("logoInput").files && $("logoInput").files[0];
    $("logoInput").value = "";
    if (!f) return;
    fileToPhoto(f).then(function(dataUrl){
      /* logo: keep PNG-ish small copy via JPEG data URL is fine for PDF embedJpg path fallback;
         store as-is and embedPng only if png, else convert */
      var img = new Image();
      img.onload = function(){
        var c = document.createElement("canvas");
        var scale = Math.min(1, 400 / Math.max(img.naturalWidth, img.naturalHeight));
        c.width = Math.max(1, Math.round(img.naturalWidth*scale));
        c.height = Math.max(1, Math.round(img.naturalHeight*scale));
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        state.settings.logo = c.toDataURL("image/png");
        persist(); settingsSheet();
      };
      img.src = dataUrl;
    }).catch(function(){});
  });
  $("importInput").addEventListener("change", function(){
    var f = $("importInput").files && $("importInput").files[0];
    $("importInput").value = "";
    if (f) { closeSheet(); importBackup(f); }
  });
  /* Entitlement re-check: delayed + guarded, never blocks or crashes startup. */
  setTimeout(function(){ try { refreshEntitlement().then(function(){ render(); }); } catch(e){} }, 3000);
}
if (typeof document !== "undefined" && document.getElementById("app")) init();

/* Node test hooks (ignored in browser) */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { crc32:crc32, makeZip:makeZip, safeName:safeName,
    dataUrlToBytes:dataUrlToBytes, bytesToB64:bytesToB64, isLatin:isLatin, fmtDate:fmtDate,
    buildReportBytes:buildReportBytes,
    __setState:function(s){ state = s; }, __setLang:function(l){ lang = l; } };
}
