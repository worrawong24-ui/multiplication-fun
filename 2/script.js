/* ═══════════════════════════════════════════
   สูตรคูณสนุก — Premium Kids Learning App
   Main Script
   ═══════════════════════════════════════════ */

'use strict';

// ─── DATA ────────────────────────────────────
const COLORS = [
  '#FF8FAB','#FF9F6B','#FFD060','#72D272',
  '#5EC4C4','#6BAED4','#9B7EE8','#E87EB8',
  '#E8784E','#50BFA8','#C080E8','#E87878'
];
const LIGHT = [
  '#FFE8F0','#FFF2E8','#FFFBE0','#E8FAE8',
  '#E0FAF8','#E0EEFA','#F0EAFF','#FFE8F5',
  '#FFF0EA','#E0FFF8','#F5E8FF','#FFE8E8'
];
const MASCOTS = ['🐱','🐶','🐸','🐰','🐼','🦊','🐨','🐯','🦁','🐮','🐧','🐻'];
const NAMES   = ['หนึ่ง','สอง','สาม','สี่','ห้า','หก','เจ็ด','แปด','เก้า','สิบ','สิบเอ็ด','สิบสอง'];
const TIPS = [
  'คูณด้วย 1 ได้ตัวเดิมเสมอ!',
  'คูณด้วย 2 = บวกตัวเองอีกครั้ง!',
  'แม่ 3: ลอง 2× แล้วบวก 1× อีกที!',
  'แม่ 4 = คูณ 2 แล้วคูณ 2 อีกที!',
  'แม่ 5: คูณ 10 แล้วหาร 2!',
  'แม่ 6: ผลลัพธ์สลับลงท้ายสวย!',
  'แม่ 7: ฝึกบ่อย ๆ แล้วจำได้เร็ว!',
  'แม่ 8 = คูณ 2 สามครั้งติดกัน!',
  'แม่ 9: ลองใช้นิ้วมือทั้งสิบช่วย!',
  'แม่ 10: เติมเลข 0 ต่อท้ายเลย!',
  'แม่ 11: 11×2=22, 11×3=33 สวยมาก!',
  'แม่ 12 = แม่ 10 + แม่ 2 รวมกัน!',
];
const PRAISE_OK   = ['✅ เก่งมากเลย! 🎉','✅ ยอดเยี่ยม! 🌟','✅ เจ๋งสุด! 👏','✅ สุดยอด! 🏆','✅ ถูกต้อง! 🎊'];
const PRAISE_FAIL = '❌ ผิด! คำตอบที่ถูกคือ';
const QUIZ_SAYS_START = ['มาลองทายกันเลย! 🎉','พร้อมแล้วใช่ไหม? 🌟','คิดดี ๆ นะ! 🧠','เชื่อใจตัวเอง! 💪'];
const QUIZ_SAYS_OK    = ['เก่งมากเลย! 🥰','เยี่ยมมาก! 🎉','ถูกต้องเลย! 🌟','สุดยอด! 🏆'];
const QUIZ_SAYS_FAIL  = ['ไม่เป็นไรนะ! 💪','ลองใหม่ได้เลย! 🌸','ค่อย ๆ ฝึก! 🐰','เดี๋ยวก็ทำได้! 💫'];

const ACHIEVEMENTS = [
  { id:'first',   icon:'🎒', name:'เริ่มต้นแล้ว!',   desc:'เรียนครั้งแรก',        cond: s => s.totalAnswered >= 1 },
  { id:'10ok',    icon:'⭐', name:'10 ถูก!',          desc:'ตอบถูก 10 ข้อ',        cond: s => s.totalCorrect  >= 10 },
  { id:'50ok',    icon:'🌟', name:'50 ถูก!',          desc:'ตอบถูก 50 ข้อ',        cond: s => s.totalCorrect  >= 50 },
  { id:'streak3', icon:'🔥', name:'3 ข้อติด!',        desc:'ตอบถูก 3 ข้อติดกัน',   cond: s => s.streak        >= 3 },
  { id:'streak5', icon:'💥', name:'5 ข้อติด!',        desc:'ตอบถูก 5 ข้อติดกัน',   cond: s => s.streak        >= 5 },
  { id:'all12',   icon:'🏆', name:'ครบทุกแม่!',       desc:'เรียนครบทั้ง 12 แม่',  cond: s => s.tablesVisited.size >= 12 },
  { id:'star6',   icon:'🌈', name:'6 ดาว!',           desc:'สะสม 6 ดาว',           cond: s => s.stars         >= 6 },
  { id:'star12',  icon:'👑', name:'12 ดาว!',          desc:'สะสมครบ 12 ดาว',       cond: s => s.stars         >= 12 },
];

const TABLES = Array.from({length:12},(_,i)=>i+1);

// ─── STATE ───────────────────────────────────
const state = {
  curTable:    1,
  qFilter:     0,       // 0 = all tables
  correct:     0,
  wrong:       0,
  qNum:        1,
  streak:      0,
  answered:    false,
  correctAns:  0,
  stars:       0,
  totalCorrect:  0,
  totalAnswered: 0,
  tablesVisited: new Set(),
  unlockedAchieves: new Set(),
  soundOn: true,
  darkMode: false,
};

// ─── HELPERS ─────────────────────────────────
function ri(a,b){ return Math.floor(Math.random()*(b-a+1))+a; }
function rand(arr){ return arr[ri(0,arr.length-1)]; }
function el(id){ return document.getElementById(id); }

// ─── SCREEN NAVIGATION ───────────────────────
function showScreen(id){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  el(id).classList.add('active');
  window.scrollTo(0,0);
}
function goHome()   { showScreen('scr-welcome'); }
function goLearn()  { showScreen('scr-learn'); buildLearnScreen(); }
function goQuiz()   { showScreen('scr-quiz'); resetQuiz(); newQuestion(); }
function goAll()    { showScreen('scr-all'); buildAllScreen(); }
function goAchieve(){ showScreen('scr-achieve'); buildAchieveScreen(); }

// ─── SETTINGS ────────────────────────────────
function toggleSound(){
  state.soundOn = !state.soundOn;
  el('sound-btn').textContent = state.soundOn ? '🔊' : '🔇';
}
function toggleDark(){
  state.darkMode = !state.darkMode;
  document.body.classList.toggle('dark', state.darkMode);
  el('dark-btn').textContent = state.darkMode ? '☀️' : '🌙';
}

// ─── SIMPLE SOUND (Web Audio) ─────────────────
let audioCtx = null;
function getAudio(){ if(!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)(); return audioCtx; }
function beep(freq=440,dur=0.1,type='sine',vol=0.15){
  if(!state.soundOn) return;
  try{
    const ctx=getAudio(), osc=ctx.createOscillator(), g=ctx.createGain();
    osc.type=type; osc.frequency.value=freq;
    g.gain.setValueAtTime(vol,ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime+dur);
  }catch(e){}
}
function playCorrect(){ beep(660,0.08,'sine'); setTimeout(()=>beep(880,0.12,'sine'),90); }
function playWrong()  { beep(220,0.2,'sawtooth',0.1); }

// ─── CONFETTI ────────────────────────────────
function launchConfetti(){
  const layer = el('confetti-layer');
  layer.innerHTML = '';
  const colors = ['#FF79B0','#B06EFF','#FFD060','#6BAED4','#72D272','#FF9F6B'];
  for(let i=0;i<60;i++){
    const c = document.createElement('div');
    c.className = 'confetto';
    c.style.cssText = `
      left:${ri(0,100)}%;
      background:${colors[i%colors.length]};
      width:${ri(7,13)}px; height:${ri(9,15)}px;
      border-radius:${ri(2,6)}px;
      animation-duration:${(ri(14,26)/10)}s;
      animation-delay:${ri(0,8)/10}s;
    `;
    layer.appendChild(c);
  }
  setTimeout(()=>{ layer.innerHTML=''; }, 3200);
}

// ─── WELCOME SCREEN ───────────────────────────
function buildWelcome(){
  const cont = el('quick-pick');
  cont.innerHTML = TABLES.map(n=>`
    <div class="qp-btn" onclick="selTableAndLearn(${n})"
      style="background:${COLORS[n-1]};font-size:${n>9?14:17}px">
      <span>${MASCOTS[n-1]}</span>
      <span class="qp-sub">แม่ ${n}</span>
    </div>`).join('');
}
function selTableAndLearn(n){
  state.curTable = n;
  goLearn();
}

// ─── LEARN SCREEN ─────────────────────────────
function buildLearnScreen(){
  buildTableSelectGrid();
  buildSideCards();
  renderTableDisplay();
}

function buildTableSelectGrid(){
  const cont = el('table-select-grid');
  cont.innerHTML = TABLES.map(n=>`
    <button class="ts-btn${n===state.curTable?' active':''}"
      onclick="selTable(${n})"
      style="${n===state.curTable?'background:'+COLORS[n-1]+';':''}"
    >${MASCOTS[n-1]} ${n}</button>`).join('');
}

function selTable(n){
  state.curTable = n;
  state.tablesVisited.add(n);
  buildTableSelectGrid();
  buildSideCards();
  renderTableDisplay();
  checkAchievements();
}

function buildSideCards(){
  const n = state.curTable, c = COLORS[n-1];

  // mascot bubble
  const bubbles = [
    `มาเรียนแม่ ${n} กันเลย! 🌟`,
    `แม่ ${n} ไม่ยากเลย! 💪`,
    `${MASCOTS[n-1]} พร้อมแล้ว!`,
    `ท่องให้คล่องนะ! 📖`,
  ];
  el('mascot-bubble').textContent = rand(bubbles);

  // stars
  const track = el('stars-track');
  track.innerHTML = Array.from({length:12},(_,i)=>
    `<span class="star-dot${i<state.stars?' lit':''}">⭐</span>`
  ).join('');
  el('stars-count-lbl').textContent = `${state.stars} / 12 ดาว`;

  // tip
  el('tip-body').textContent = TIPS[n-1];
  el('tip-example').textContent = `${n} × 5 = ${n*5}`;
  el('tip-card').style.borderColor = c+'88';
}

function renderTableDisplay(){
  const n = state.curTable, c = COLORS[n-1], lc = LIGHT[n-1];
  el('tdc-icon').textContent  = MASCOTS[n-1];
  el('tdc-title').textContent = `แม่ ${n} (${NAMES[n-1]})`;
  el('tdc-sub').textContent   = `สูตรคูณ ${n}×1 จนถึง ${n}×12`;
  el('tdc-title').style.color = c;

  const header = el('tdc-header');
  header.style.background = lc;
  header.style.borderRadius = '16px 16px 0 0';
  header.style.margin = '-1.5rem -1.5rem 1.25rem';
  header.style.padding = '1.5rem';
  header.style.borderBottom = `2px dashed ${c}44`;

  const rows = Array.from({length:12},(_,i)=>{
    const b=i+1, ans=n*b;
    return `<div class="tdc-row pop-in"
      onmouseover="this.style.borderColor='${c}'"
      onmouseout="this.style.borderColor='var(--border)'">
      <div class="tdc-badge" style="background:${c}">${b}</div>
      <span class="tdc-lhs">${n} × ${b}</span>
      <span class="tdc-eq">=</span>
      <span class="tdc-ans" style="color:${c}">${ans}</span>
    </div>`;
  }).join('');

  const cont = el('tdc-rows');
  cont.innerHTML = rows;
  cont.classList.remove('pop-in');
  void cont.offsetWidth;
  cont.classList.add('pop-in');
}

// ─── QUIZ SCREEN ──────────────────────────────
function buildQuizFilters(){
  const cont = el('quiz-filter-btns');
  const allActive = state.qFilter===0;
  const allBtn = `<button class="qf-btn${allActive?' active':''}"
    onclick="setQFilter(0)"
    style="${allActive?'background:linear-gradient(135deg,#B06EFF,#FF79B0);':''}"
    >🎲 ทุกแม่</button>`;
  const btns = TABLES.map(n=>{
    const active = state.qFilter===n;
    return `<button class="qf-btn${active?' active':''}"
      onclick="setQFilter(${n})"
      style="${active?'background:'+COLORS[n-1]+';':''}"
      >${MASCOTS[n-1]} แม่ ${n}</button>`;
  }).join('');
  cont.innerHTML = allBtn + btns;
}

function setQFilter(n){
  state.qFilter = n;
  resetQuiz();
  buildQuizFilters();
  newQuestion();
}

function resetQuiz(){
  state.correct   = 0;
  state.wrong     = 0;
  state.qNum      = 1;
  state.streak    = 0;
  state.answered  = false;
  updateQuizStats();
  buildQuizFilters();
  el('btn-next').style.display = 'none';
  el('qcard-fb').textContent   = '';
  el('qcard-fb').className     = 'qcard-feedback';
}

function newQuestion(){
  state.answered = false;
  el('qcard-fb').textContent = '';
  el('qcard-fb').className   = 'qcard-feedback';
  el('btn-next').style.display = 'none';

  const mat = state.qFilter===0 ? ri(1,12) : state.qFilter;
  const b   = ri(1,12);
  state.correctAns = mat * b;

  el('qcard-q').textContent      = `${mat} × ${b} = ?`;
  el('qcard-mascot').textContent = MASCOTS[mat-1];
  el('qcard-say').textContent    = rand(QUIZ_SAYS_START);

  // build choices
  const choices = new Set([state.correctAns]);
  let tries=0;
  while(choices.size<4 && tries<200){
    const w = ri(1,12)*ri(1,12); if(w!==state.correctAns) choices.add(w); tries++;
  }
  const arr = [...choices].sort(()=>Math.random()-0.5);
  el('qcard-choices').innerHTML = arr.map(c=>
    `<button class="choice-btn" onclick="checkAnswer(this,${c},${state.correctAns})">${c}</button>`
  ).join('');

  // animate card
  const card = el('quiz-card');
  card.classList.remove('pop-in'); void card.offsetWidth; card.classList.add('pop-in');
}

function checkAnswer(btn, chosen, correct){
  if(state.answered) return;
  state.answered = true;
  state.totalAnswered++;

  document.querySelectorAll('.choice-btn').forEach(b=>{
    b.disabled = true;
    if(parseInt(b.textContent)===correct) b.classList.add('correct');
  });

  const fb = el('qcard-fb');
  if(chosen===correct){
    btn.classList.add('correct');
    fb.textContent = rand(PRAISE_OK);
    fb.className   = 'qcard-feedback ok';
    state.correct++;
    state.totalCorrect++;
    state.streak++;

    // stars: every 3 correct = +1 star
    if(state.totalCorrect % 3 === 0 && state.stars < 12){
      state.stars++;
      if(document.getElementById('stars-track')) buildSideCards();
    }

    playCorrect();
    if(state.streak>=3) launchConfetti();
    el('qcard-mascot').textContent = '🥳';
    el('qcard-say').textContent    = rand(QUIZ_SAYS_OK);

  } else {
    btn.classList.add('wrong');
    fb.textContent = `${PRAISE_FAIL} ${correct}`;
    fb.className   = 'qcard-feedback fail';
    state.wrong++;
    state.streak = 0;
    playWrong();
    el('qcard-mascot').textContent = '😅';
    el('qcard-say').textContent    = rand(QUIZ_SAYS_FAIL);
  }

  updateQuizStats();
  checkAchievements();

  el('btn-next').style.display = 'inline-block';
}

function nextQ(){
  state.qNum++;
  updateQuizStats();
  newQuestion();
}

function updateQuizStats(){
  el('qc-ok').textContent  = state.correct;
  el('qc-no').textContent  = state.wrong;
  el('qc-n').textContent   = state.qNum;
  const total = state.correct + state.wrong;
  el('qc-pct').textContent = total>0 ? Math.round(state.correct/total*100)+'%' : '–';

  // progress bar: up to 20 questions = 100%
  const pct = Math.min((state.qNum-1)/20*100, 100);
  el('prog-fill').style.width = pct+'%';
}

// ─── ALL SCREEN ───────────────────────────────
function buildAllScreen(){
  const wrap = el('all-content');
  wrap.innerHTML = TABLES.map(n=>{
    const c  = COLORS[n-1];
    const lc = LIGHT[n-1];
    const rows = Array.from({length:12},(_,i)=>{
      const b=i+1;
      return `<div class="all-row"
        onmouseover="this.style.borderColor='${c}'"
        onmouseout="this.style.borderColor='var(--border)'">
        <span style="color:var(--text2);font-weight:500">${n} × ${b}</span>
        <span class="all-ans" style="color:${c}">${n*b}</span>
      </div>`;
    }).join('');
    return `<div class="all-block">
      <div class="all-block-title">
        <span style="font-size:24px">${MASCOTS[n-1]}</span>
        <span class="all-badge" style="background:${c}">แม่ ${n} (${NAMES[n-1]})</span>
      </div>
      <div class="all-rows-grid">${rows}</div>
    </div>`;
  }).join('');
}

// ─── ACHIEVEMENT SCREEN ───────────────────────
function checkAchievements(){
  ACHIEVEMENTS.forEach(a=>{
    if(!state.unlockedAchieves.has(a.id) && a.cond(state)){
      state.unlockedAchieves.add(a.id);
      showAchievementToast(a);
    }
  });
}

function showAchievementToast(a){
  const toast = document.createElement('div');
  toast.style.cssText = `
    position:fixed;bottom:24px;right:24px;z-index:9998;
    background:linear-gradient(135deg,#B06EFF,#FF79B0);
    color:white;border-radius:18px;padding:14px 22px;
    font-family:'Kanit',sans-serif;font-size:17px;font-weight:700;
    box-shadow:0 8px 28px rgba(176,110,255,0.45);
    display:flex;align-items:center;gap:10px;
    animation:popIn 0.3s ease;
  `;
  toast.innerHTML = `<span style="font-size:28px">${a.icon}</span><div>${a.name}<div style="font-size:13px;font-weight:500;opacity:0.85">${a.desc}</div></div>`;
  document.body.appendChild(toast);
  setTimeout(()=>{ toast.style.opacity='0'; toast.style.transition='opacity 0.5s'; setTimeout(()=>toast.remove(),500); }, 3000);
}

function buildAchieveScreen(){
  const wrap = el('achieve-wrap');
  wrap.innerHTML = ACHIEVEMENTS.map(a=>{
    const unlocked = state.unlockedAchieves.has(a.id);
    return `<div class="achieve-card${unlocked?'':' locked'}">
      <span class="achieve-icon">${a.icon}</span>
      <div class="achieve-name">${a.name}</div>
      <div class="achieve-desc">${unlocked ? a.desc : '🔒 ยังไม่ได้รับ'}</div>
    </div>`;
  }).join('');
}

// ─── INIT ─────────────────────────────────────
function init(){
  buildWelcome();
  buildQuizFilters();

  // pre-visit table 1
  state.tablesVisited.add(1);
}

document.addEventListener('DOMContentLoaded', init);
