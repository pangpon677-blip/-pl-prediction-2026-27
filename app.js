const TEAMS = ["Arsenal", "Aston Villa", "Bournemouth", "Brentford", "Brighton & Hove Albion", "Chelsea", "Crystal Palace", "Everton", "Fulham", "Leeds United", "Liverpool", "Manchester City", "Manchester United", "Newcastle United", "Nottingham Forest", "Sunderland", "Tottenham Hotspur", "Coventry City", "Ipswich Town", "Hull City"];
const DEMO_KEY='pl_prediction_demo_data';
const APPS_SCRIPT_URL='https://script.google.com/macros/s/AKfycbwWEZZ_VBYdArFYctZSKVf1u-JIPEt6ePzEaiInmNBARRyAG_1QQoZtviLQUCYU8vt-5w/exec'; // ใส่ Google Apps Script Web App URL ตรงนี้เมื่อพร้อม

function teamOptions(allowBlank=true){
  return (allowBlank?'<option value="">เลือกทีม</option>':'')+TEAMS.map(t=>`<option value="${t}">${t}</option>`).join('');
}
function initPredict(){
  const support=document.querySelector('#supportedTeam');
  if(!support)return;
  support.insertAdjacentHTML('beforeend', teamOptions(false));
  const list=document.querySelector('#rankList');
  for(let i=1;i<=20;i++) list.insertAdjacentHTML('beforeend', `<div class="rank-row"><div class="rank-no">${String(i).padStart(2,'0')}</div><select class="rank-select" data-rank="${i}" required>${teamOptions()}</select></div>`);
  document.querySelectorAll('.rank-select').forEach(s=>s.addEventListener('change',updateRankState));
  updateRankState();
  document.querySelector('#predictionForm').addEventListener('submit',submitPrediction);
}
function updateRankState(){
  const selects=[...document.querySelectorAll('.rank-select')], chosen=selects.map(s=>s.value).filter(Boolean);
  const unique=new Set(chosen);
  document.querySelector('#counter').textContent=`${chosen.length} / 20`;
  selects.forEach(s=>[...s.options].forEach(o=>{o.disabled=!!o.value && chosen.includes(o.value) && o.value!==s.value}));
  if(chosen.length===20 && unique.size===20) document.querySelector('#counter').style.background='#e8f8eb';
}
async function submitPrediction(e){
  e.preventDefault(); const error=document.querySelector('#error'); error.textContent='';
  const ranks=[...document.querySelectorAll('.rank-select')].map(s=>s.value);
  if(ranks.some(v=>!v)||new Set(ranks).size!==20){error.textContent='กรุณาเลือกทีมให้ครบ 20 อันดับ และห้ามเลือกทีมซ้ำ';return;}
  const data={id:crypto.randomUUID(),timestamp:new Date().toISOString(),realName:document.querySelector('#realName').value.trim(),nickname:document.querySelector('#nickname').value.trim(),supportedTeam:document.querySelector('#supportedTeam').value,ranks};
  if(!data.realName||!data.nickname||!data.supportedTeam){error.textContent='กรุณากรอกข้อมูลให้ครบ';return;}
  const saved=JSON.parse(localStorage.getItem(DEMO_KEY)||'[]'); saved.push(data); localStorage.setItem(DEMO_KEY,JSON.stringify(saved));
  if(APPS_SCRIPT_URL){
    try{await fetch(APPS_SCRIPT_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(data)});}catch(_e){}
  }
  localStorage.setItem('last_prediction',JSON.stringify(data)); location.href='result.html';
}
function initResult(){
  const data=JSON.parse(localStorage.getItem('last_prediction')||'null'); if(!data){location.href='predict.html';return;}
  document.querySelector('#outName').textContent=data.realName; document.querySelector('#outNick').textContent=`“${data.nickname}”`;
  document.querySelector('#outSupport').textContent=`ทีมที่เชียร์ • ${data.supportedTeam}`;
  document.querySelector('#outRanks').innerHTML=data.ranks.map((t,i)=>`<div class="rank-out"><b>${String(i+1).padStart(2,'0')}</b><span>${t}</span></div>`).join('');
  document.querySelector('#saveBtn').onclick=async()=>{
    if(window.html2canvas){const c=await html2canvas(document.querySelector('#card'));const a=document.createElement('a');a.download='PL-Prediction-2026-27.png';a.href=c.toDataURL();a.click();}
    else alert('ใช้ Screenshot ของหน้าจอนี้เพื่อบันทึก Prediction Card ได้เลย');
  };
}
function initAdmin(){
  document.querySelector('#loginBtn')?.addEventListener('click',()=>{
    const u=document.querySelector('#adminUser').value,p=document.querySelector('#adminPass').value;
    // Demo credentials: admin / PL2026
    if(u==='admin'&&p==='PL2026'){document.querySelector('#loginBox').hidden=true;document.querySelector('#dashboard').hidden=false;renderAdmin();}
    else document.querySelector('#loginError').textContent='Username หรือ Password ไม่ถูกต้อง';
  });
  document.querySelector('#refreshBtn')?.addEventListener('click',renderAdmin);
  document.querySelector('#showAccuracy')?.addEventListener('click',()=>document.querySelector('#accuracy').textContent='รอผลจริง');
}
function renderAdmin(){
  const data=JSON.parse(localStorage.getItem(DEMO_KEY)||'[]'); document.querySelector('#totalCount').textContent=data.length;
  document.querySelector('#tableBody').innerHTML=data.map((d,i)=>`<tr><td>${i+1}</td><td>${d.realName}</td><td>${d.nickname}</td><td>${d.supportedTeam}</td><td>${new Date(d.timestamp).toLocaleString('th-TH')}</td><td>${d.ranks[0]}</td><td>${d.ranks[1]}</td><td>${d.ranks[2]}</td></tr>`).join('')||'<tr><td colspan="8">ยังไม่มีข้อมูล</td></tr>';
}
if(location.pathname.endsWith('predict.html')) initPredict();
if(location.pathname.endsWith('result.html')) initResult();
if(location.pathname.endsWith('admin.html')) initAdmin();
