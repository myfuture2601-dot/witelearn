// Утилиты
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

const formatPercent = n => `${Math.round(n)}%`;
const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function filterByTopic(topic){
  return topic==='all' ? TASKS : TASKS.filter(t=>t.topic===topic);
}

// Анимационные утилиты
function forceReflow(el){ void el.offsetWidth; }
function playAnimation(el, className){
  el.classList.remove(className);
  forceReflow(el);
  el.classList.add(className);
}
function animateNumber(el, to, duration=800, formatter=(n)=>String(Math.round(n))){
  if(prefersReducedMotion){ el.textContent = formatter(to); return; }
  const from = 0;
  const start = performance.now();
  function frame(now){
    const progress = Math.min((now - start) / duration, 1);
    const value = from + (to - from) * progress;
    el.textContent = formatter(value);
    if(progress < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// Навигация
const navToggle = $('.nav-toggle');
const menu = $('#menu');
function toggleMenuOverlay(isOpen){
  let overlay = document.querySelector('.menu-overlay');
  if(isOpen){
    if(!overlay){
      overlay = document.createElement('div');
      overlay.className = 'menu-overlay';
      overlay.addEventListener('click', ()=>{
        menu.classList.remove('open');
        navToggle.setAttribute('aria-expanded','false');
        toggleMenuOverlay(false);
      });
      document.body.appendChild(overlay);
    }
  } else if(overlay){
    overlay.remove();
  }
}

navToggle.addEventListener('click',()=>{
  const expanded = navToggle.getAttribute('aria-expanded')==='true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  menu.classList.toggle('open');
  toggleMenuOverlay(menu.classList.contains('open'));
});

// Закрытие мобильного меню по клику вне и по ESC
document.addEventListener('click', (e)=>{
  if(menu.classList.contains('open')){
    const inside = e.target.closest('#menu, .nav-toggle');
    if(!inside){
      menu.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
      toggleMenuOverlay(false);
    }
  }
});
document.addEventListener('keydown', (e)=>{
  if(e.key==='Escape' && menu.classList.contains('open')){
    menu.classList.remove('open');
    navToggle.setAttribute('aria-expanded','false');
    toggleMenuOverlay(false);
  }
});

// Год
$('#year').textContent = new Date().getFullYear();

// Статистика
animateNumber($('#total-q'), TASKS.length, 600, n=>String(Math.round(n)));
const BEST_KEY = 'olymp_best_percent';
function getBest(){ return Number(localStorage.getItem(BEST_KEY) || 0); }
function setBest(v){ localStorage.setItem(BEST_KEY, String(v)); }
animateNumber($('#best-score'), getBest(), 800, n=>formatPercent(n));

// Тренировка
let idxSeq = 0;
let currentTask = null;

function renderTask(task, prefix='q'){
  const card = $('#card');
  card.classList.remove('hidden');
  playAnimation(card, 'animate-in');
  $(`#${prefix}-topic`).textContent = labelTopic(task.topic);
  $(`#${prefix}-type`).textContent = task.type==='mc' ? 'Тест' : 'Ввод';
  $(`#${prefix}-text`).textContent = task.question;
  // Clear
  const choicesWrap = $(`#${prefix}-choices`);
  const inputWrap = $(`#${prefix}-input-wrap`);
  choicesWrap.innerHTML = '';
  const fbEl = $('#feedback');
  fbEl.textContent = '';
  fbEl.className = 'feedback';
  $('#solution-text').textContent = '';
  // Fill
  if(task.type==='mc' && task.choices){
    inputWrap.classList.add('hidden');
    const opts = shuffle(task.choices);
    opts.forEach(c=>{
      const label = document.createElement('label');
      label.className = 'choice';
      const radio = document.createElement('input');
      radio.type='radio'; radio.name='ans';
      radio.value=c;
      const span = document.createElement('span');
      span.textContent=c;
      label.append(radio, span);
      choicesWrap.append(label);
    });
  } else {
    inputWrap.classList.remove('hidden');
    $(`#${prefix}-input`).value='';
    $(`#${prefix}-input`).focus();
  }
}

function labelTopic(t){
  return {
    systems:'Системы счисления',
    logic:'Булева логика',
    math:'Математика',
    algorithms:'Алгоритмы',
    word:'Логические задачи',
    excel:'Excel / ИТ',
    python:'Python'
  }[t] || 'Тема';
}

function pickTask(mode='random'){
  const topic = $('#topic-select').value;
  const pool = filterByTopic(topic);
  if(pool.length===0) return null;
  if(mode==='sequential'){
    const t = pool[idxSeq % pool.length];
    idxSeq++;
    return t;
  }
  return pool[Math.floor(Math.random()*pool.length)];
}

$('#new-question').addEventListener('click',()=>{
  currentTask = pickTask($('#order-select').value);
  if(currentTask) renderTask(currentTask);
});

$('#reset-progress').addEventListener('click',()=>{
  localStorage.removeItem(BEST_KEY);
  $('#best-score').textContent = formatPercent(getBest());
  alert('Прогресс сброшен.');
});

$('#check').addEventListener('click', function() {
  if(!currentTask) return;
  const fb = $('#feedback');
  let ok = false, user='';
  if(currentTask.type==='mc'){
    const sel = $$('input[name="ans"]:checked')[0];
    if(!sel){ fb.textContent='Выбери ответ.'; return; }
    user = sel.value;
    ok = String(user).trim() === String(currentTask.answer).trim();
    // подсветим
    $$('.choice').forEach(ch=>{
      const val = ch.querySelector('input').value;
      ch.classList.toggle('correct', val===currentTask.answer);
      if(sel && ch.contains(sel) && !ok) ch.classList.add('wrong');
    });
  } else {
    user = $('#q-input').value.trim();
    ok = normalize(user) === normalize(currentTask.answer);
  }
  fb.textContent = ok ? 'Правильно ✅' : `Неправильно ❌  (ответ: ${currentTask.answer})`;
  fb.classList.toggle('ok', ok);
  fb.classList.toggle('bad', !ok);
  playAnimation(fb, 'flash');
  $('#solution-text').textContent = currentTask.solution || '';
  
  // Обновляем прогресс по теме
  updateTopicProgress(currentTask.topic, ok);
});

$('#show-solution').addEventListener('click',()=>{
  if(currentTask){
    $('#solution-text').textContent = currentTask.solution || '—';
  }
});
$('#next').addEventListener('click',()=>$('#new-question').click());

function normalize(s){
  // приведение к стандарту: запятые/точки, пробелы, регистр
  return String(s).toLowerCase().replace(/\s+/g,'').replace(/,/g,'.');
}

// Экзамен
let exam = null; // {list, idx, correct, timer, leftSec, answers[]}

function startExam(){
  const topic = $('#exam-topic').value;
  const pool = filterByTopic(topic);
  if(pool.length===0){
    alert('Нет задач по выбранной теме. Выберите другую.');
    return;
  }
  const list = shuffle(pool).slice(0, Math.min(10, pool.length));
  exam = { list, idx:0, correct:0, leftSec: 15*60, timer:null, answers:[] };
  $('#exam-result').classList.add('hidden');
  $('#exam-panel').classList.remove('hidden');
  renderExamQuestion();
  if(exam.timer) clearInterval(exam.timer);
  exam.timer = setInterval(()=>{
    exam.leftSec--;
    if(exam.leftSec<=0){ finishExam(); return; }
    $('#exam-timer').textContent = toMMSS(exam.leftSec);
    updateExamProgress();
  }, 1000);
  $('#exam-timer').textContent = toMMSS(exam.leftSec);
  updateExamProgress();
}
function toMMSS(s){
  const m = Math.floor(s/60), ss = s%60;
  return `${String(m).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
}

function renderExamQuestion(){
  const t = exam.list[exam.idx];
  $('#exam-idx').textContent = exam.idx+1;
  $('#ex-topic').textContent = labelTopic(t.topic);
  $('#ex-type').textContent = t.type==='mc' ? 'Тест' : 'Ввод';
  $('#ex-text').textContent = t.question;
  const wrap = $('#ex-choices');
  wrap.innerHTML='';
  $('#ex-feedback').textContent='';
  const inputWrap = $('#ex-input-wrap');
  if(t.type==='mc' && t.choices){
    inputWrap.classList.add('hidden');
    shuffle(t.choices).forEach((c,i)=>{
      const label = document.createElement('label');
      label.className = 'choice';
      const radio = document.createElement('input');
      radio.type='radio'; radio.name='ex'; radio.value=c;
      const span = document.createElement('span'); span.textContent=c;
      label.append(radio, span); wrap.append(label);
      label.style.animation = `fadeUp .28s var(--ease-out) both`;
      label.style.animationDelay = `${i*40}ms`;
    });
  } else {
    inputWrap.classList.remove('hidden');
    $('#ex-input').value='';
    $('#ex-input').focus();
  }
  playAnimation($('#exam-card'), 'animate-in');
}

function checkExam(){
  const t = exam.list[exam.idx];
  let ok=false, user='';
  if(t.type==='mc'){
    const sel = $$('input[name="ex"]:checked')[0];
    if(!sel){ alert('Выбери ответ'); return; }
    user = sel.value;
    ok = String(user).trim() === String(t.answer).trim();
  } else {
    user = $('#ex-input').value.trim();
    ok = normalize(user) === normalize(t.answer);
  }
  exam.answers.push({q:t.question, user, correct: t.answer, ok, solution: t.solution});
  if(ok) exam.correct++;
  $('#ex-feedback').textContent = ok ? 'Принято ✅' : 'Ок. Ответ записан.';
  playAnimation($('#ex-feedback'), 'flash');
}

function nextExam(){
  if(exam.idx < exam.list.length-1){
    exam.idx++;
    renderExamQuestion();
  } else {
    finishExam();
  }
}

function finishExam(){
  if(exam?.timer){ clearInterval(exam.timer); exam.timer = null; }
  $('#exam-panel').classList.add('hidden');
  const percent = (exam.correct / exam.list.length) * 100;
  $('#exam-correct').textContent = exam.correct;
  $('#exam-percent').textContent = formatPercent(percent);
  const prevBest = getBest();
  const isBest = percent > prevBest;
  if(isBest) {
    setBest(percent);
    createConfetti(); // Запускаем конфетти при новом рекорде!
  }
  $('#best-score').textContent = formatPercent(getBest());
  $('#best-note').classList.toggle('hidden', !isBest);
  updateExamProgress();
  // Разбор
  const review = exam.answers.map((a,i)=>{
    const cls = a.ok ? 'ok' : 'bad';
    return `<div class="card" style="margin:8px 0;">
      <strong>${i+1}.</strong> ${a.q}<br/>
      <span class="${cls}">Ваш ответ: ${a.user || '—'}</span> · Правильно: <strong>${a.correct}</strong><br/>
      <em>${a.solution || ''}</em>
    </div>`;
  }).join('');
  $('#exam-review').innerHTML = review;
  $('#exam-result').classList.remove('hidden');
}

$('#start-exam').addEventListener('click', startExam);
$('#ex-check').addEventListener('click', checkExam);
$('#ex-next').addEventListener('click', nextExam);
$('#exam-again').addEventListener('click',()=>{
  $('#exam-result').classList.add('hidden');
  startExam();
});

// Закрытие меню при переходе по якорным ссылкам
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{
  if(menu.classList.contains('open')){
    menu.classList.remove('open');
    navToggle.setAttribute('aria-expanded','false');
    toggleMenuOverlay(false);
  }
}));

// Enter для отправки ответа
const qInput = $('#q-input');
if(qInput){ qInput.addEventListener('keydown', e=>{ if(e.key==='Enter') $('#check').click(); }); }
const exInput = $('#ex-input');
if(exInput){ exInput.addEventListener('keydown', e=>{ if(e.key==='Enter') $('#ex-check').click(); }); }

// Риппл на кликах по кнопкам и вариантам (без доп. обработчиков на каждый элемент)
document.addEventListener('click', (e)=>{
  const target = e.target.closest('.btn, .choice');
  if(!target) return;
  const rect = target.getBoundingClientRect();
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  ripple.style.left = `${e.clientX - rect.left}px`;
  ripple.style.top = `${e.clientY - rect.top}px`;
  target.appendChild(ripple);
  setTimeout(()=>ripple.remove(), 650);
}, {capture:true});

// Reveal при скролле
const io = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(en.isIntersecting){
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  });
}, {threshold:.08});
$$('.info, .stat, .card').forEach(el=>{
  el.classList.add('reveal');
  io.observe(el);
});

// Параллакс геро-арт
const heroImg = document.querySelector('.hero-art img');
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(heroImg && !reduceMotion){
  window.addEventListener('scroll', ()=>{
    const y = Math.min(window.scrollY, 400);
    heroImg.style.transform = `translateY(${y*0.05}px)`;
  }, {passive:true});
}

// Прогресс-бар экзамена по времени
const examTimerWrap = document.querySelector('.exam-bar');
if(examTimerWrap && !document.querySelector('.exam-progress')){
  const bar = document.createElement('div');
  bar.className = 'exam-progress';
  examTimerWrap.appendChild(bar);
}
function updateExamProgress(){
  const bar = document.querySelector('.exam-progress');
  if(!bar || !exam) return;
  const total = exam.list.length ? 15*60 : 1; // 15 минут
  const left = exam.leftSec || 0;
  const width = Math.max(0, Math.min(100, 100 - (left/total)*100));
  bar.style.width = `${width}%`;
}

// Система тем
const THEME_KEY = 'olymp_theme';
const themeToggle = $('#theme-toggle');
let currentTheme = localStorage.getItem(THEME_KEY) || 'dark';

function setTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_KEY, theme);
  themeToggle.textContent = theme === 'dark' ? '🌙' : '☀️';
}

function toggleTheme() {
  setTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

// Инициализация темы
setTheme(currentTheme);
themeToggle.addEventListener('click', toggleTheme);

// Система прогресса по темам
const PROGRESS_KEY = 'olymp_topic_progress';
function getTopicProgress() {
  return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
}

function updateTopicProgress(topic, correct) {
  const progress = getTopicProgress();
  if (!progress[topic]) {
    progress[topic] = { total: 0, correct: 0 };
  }
  progress[topic].total++;
  if (correct) progress[topic].correct++;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  renderTopicProgress();
}

function renderTopicProgress() {
  const progress = getTopicProgress();
  const topics = ['systems', 'logic', 'math', 'algorithms', 'word', 'excel', 'python'];
  
  topics.forEach(topic => {
    const item = document.querySelector(`[data-topic="${topic}"]`);
    if (!item) return;
    
    const topicProgress = progress[topic] || { total: 0, correct: 0 };
    const fill = item.querySelector('.progress-fill');
    const text = item.querySelector('.progress-text');
    
    if (topicProgress.total > 0) {
      const percent = (topicProgress.correct / topicProgress.total) * 100;
      fill.style.width = `${percent}%`;
      text.textContent = `${topicProgress.correct}/${topicProgress.total}`;
    } else {
      fill.style.width = '0%';
      text.textContent = '0/0';
    }
  });
}

// Конфетти при рекорде
function createConfetti() {
  const colors = ['#7AA2FF', '#3EE0C4', '#FF6B6B', '#22C55E', '#F59E0B'];
  const pieces = 50;
  
  for (let i = 0; i < pieces; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = Math.random() * 10 + 5 + 'px';
    confetti.style.height = Math.random() * 10 + 5 + 'px';
    confetti.style.animationDelay = Math.random() * 2 + 's';
    confetti.style.animationDuration = Math.random() * 2 + 3 + 's';
    
    document.body.appendChild(confetti);
    
    setTimeout(() => confetti.remove(), 5000);
  }
}



// Инициализация прогресса при загрузке
renderTopicProgress();
