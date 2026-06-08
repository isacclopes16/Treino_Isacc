/* ══════════════════════════════════════════
   HÍBRIDO TRAINER — app.js
   Local-first (localStorage) + Supabase ready
   Isacc Lopes — Porto Franco, MA
══════════════════════════════════════════ */

'use strict';

/* ─── SUPABASE CONFIG ─── */
const SUPABASE_URL = 'https://wjsnzadamzikmclofzib.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indqc256YWRhbXppa21jbG9memliIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MDg2MzEzMCwiZXhwIjoyMDk2NDM5MTMwfQ.vCjuS_Tw_tAdxX6RaP2mRMKMfBnhFCqv9tpqow4Hb2U';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const SUPABASE_READY = true;

/* ─────────────────────────────────────────────────────────────────
   DADOS INICIAIS — Rotinas do Isacc (Hevy)
───────────────────────────────────────────────────────────────── */
const ROUTINES = [
  {
    id: 'segunda-superiores',
    name: 'Segunda — Superiores',
    day: 1, // 0=Dom, 1=Seg...
    color: '#c8f135',
    exercises: [
      { id: 'crucifixo-reto-halter',    name: 'Crucifixo Reto (Halter)',           muscle: 'PEITO',    sets: 3, reps: '8-10' },
      { id: 'supino-declinado-maquina', name: 'Supino Declinado (Máquina)',        muscle: 'PEITO',    sets: 3, reps: '7-15' },
      { id: 'puxada-alta-polia',        name: 'Puxada Alta na Polia (Máquina)',    muscle: 'DORSAIS',  sets: 4, reps: '6-12' },
      { id: 'remada-sentada-v',         name: 'Remada Sentada Pegada em V (Cabo)', muscle: 'DORSAIS',  sets: 4, reps: '8-12' },
      { id: 'elevacao-lateral-halter',  name: 'Elevação Lateral (Halter)',         muscle: 'OMBROS',   sets: 3, reps: '8-10' },
      { id: 'rosca-direta-polia',       name: 'Rosca Direta na Polia',             muscle: 'BÍCEPS',   sets: 3, reps: '12' },
      { id: 'puxada-triceps',           name: 'Puxada de Tríceps',                 muscle: 'TRÍCEPS',  sets: 3, reps: '8-12' },
      { id: 'simulador-escadas',        name: 'Simulador De Escadas',              muscle: 'CARDIO',   sets: 1, reps: '5min' },
      { id: 'maquina-fundos-sentado',   name: 'Máquina De Fundos Sentado',         muscle: 'TRÍCEPS',  sets: 3, reps: '10-12' },
    ]
  },
  {
    id: 'terca-inferiores',
    name: 'Terça — Inferiores',
    day: 2,
    color: '#39d353',
    exercises: [
      { id: 'cadeira-extensora',         name: 'Cadeira Extensora (Máquina)',        muscle: 'QUADRÍCEPS', sets: 3, reps: '7-12' },
      { id: 'leg-press-45',              name: 'Leg Press 45° (Máquina)',            muscle: 'QUADRÍCEPS', sets: 3, reps: '8-15' },
      { id: 'flexao-pernas-pe',          name: 'Flexão de Pernas em Pé',            muscle: 'ISQUIOS',    sets: 3, reps: '12' },
      { id: 'elevacao-pelvica-barra',    name: 'Elevação Pélvica (Barra)',           muscle: 'GLÚTEOS',    sets: 3, reps: '7-12' },
      { id: 'panturrilha-maquina',       name: 'Elevação de Panturrilha (Máquina)', muscle: 'PANTURRILHA',sets: 2, reps: '4-12' },
      { id: 'esteira-terca',             name: 'Esteira',                            muscle: 'CARDIO',     sets: 1, reps: '5min' },
      { id: 'hiperextensao-lombar',      name: 'Hiperextensão Lombar Com Peso',     muscle: 'LOMBAR',     sets: 3, reps: '5-12' },
    ]
  },
  {
    id: 'quinta-superiores',
    name: 'Quinta — Superiores',
    day: 4,
    color: '#c8f135',
    exercises: [
      { id: 'supino-halter',             name: 'Supino (Halter)',                    muscle: 'PEITO',    sets: 3, reps: '10-12' },
      { id: 'puxada-triangulo',          name: 'Puxada Alta — Pegada Triângulo',     muscle: 'DORSAIS',  sets: 3, reps: '6-12' },
      { id: 'puxada-alta-cabo',          name: 'Puxada Alta No Cabo',                muscle: 'DORSAIS',  sets: 3, reps: '12' },
      { id: 'elevacao-lateral-cabo',     name: 'Elevação Lateral Unilateral (Cabo)', muscle: 'OMBROS',   sets: 3, reps: '10-15' },
      { id: 'rosca-direta-polia-quinta', name: 'Rosca Direta na Polia',              muscle: 'BÍCEPS',   sets: 3, reps: '10-12' },
      { id: 'rosca-concentrada',         name: 'Rosca Concentrada (Halter)',          muscle: 'BÍCEPS',   sets: 3, reps: '12' },
      { id: 'triceps-polia-corda',       name: 'Tríceps na Polia com Corda',         muscle: 'TRÍCEPS',  sets: 3, reps: '10-12' },
      { id: 'overhead-triceps',          name: 'Overhead Triceps Extension (Cable)', muscle: 'TRÍCEPS',  sets: 3, reps: '8-12' },
      { id: 'crucifixo-voador',          name: 'Crucifixo no Voador (Máquina)',      muscle: 'PEITO',    sets: 3, reps: '12' },
      { id: 'esteira-quinta',            name: 'Esteira',                             muscle: 'CARDIO',   sets: 1, reps: '5min' },
      { id: 'rosca-punho',               name: 'Rosca de Punho (Halter)',             muscle: 'ANTEBRAÇO',sets: 3, reps: '12-15' },
    ]
  },
  {
    id: 'sexta-inferiores',
    name: 'Sexta — Inferiores',
    day: 5,
    color: '#39d353',
    exercises: [
      { id: 'esteira-sexta',             name: 'Esteira',                             muscle: 'CARDIO',     sets: 1, reps: '5min' },
      { id: 'mesa-flexora',              name: 'Mesa Flexora (Máquina)',               muscle: 'ISQUIOS',    sets: 3, reps: '10-12' },
      { id: 'cadeira-flexora',           name: 'Cadeira Flexora (Máquina)',            muscle: 'ISQUIOS',    sets: 3, reps: '12' },
      { id: 'cadeira-adutora',           name: 'Cadeira Adutora (Máquina)',            muscle: 'ADUTORES',   sets: 3, reps: '12' },
      { id: 'pontapes-elastico',         name: 'Pontapés Traseiros Com Elástico',     muscle: 'GLÚTEOS',    sets: 3, reps: '12' },
      { id: 'elevacao-pelvica-barra2',   name: 'Elevação Pélvica (Barra)',            muscle: 'GLÚTEOS',    sets: 3, reps: '12' },
      { id: 'hiperextensao-lombar2',     name: 'Hiperextensão Lombar Com Peso',       muscle: 'LOMBAR',     sets: 2, reps: '5-12' },
      { id: 'panturrilha-pe-maquina',    name: 'Elevação Unilateral de Panturrilha', muscle: 'PANTURRILHA',sets: 3, reps: '12' },
      { id: 'rosca-scott-sexta',         name: 'Rosca Scott (Máquina)',               muscle: 'BÍCEPS',     sets: 2, reps: '7-12' },
      { id: 'joelhos-barras-paralelas',  name: 'Levantamento De Joelhos Nas Barras', muscle: 'ABDOMINAIS', sets: 3, reps: '12' },
    ]
  }
];

/* Library of exercises for "add custom" */
const EXERCISE_LIBRARY = [
  { id: 'agachamento-livre',     name: 'Agachamento Livre',           muscle: 'QUADRÍCEPS' },
  { id: 'terra',                 name: 'Levantamento Terra',           muscle: 'POSTERIOR' },
  { id: 'supino-barra',          name: 'Supino Reto (Barra)',          muscle: 'PEITO' },
  { id: 'desenvolvimento-barra', name: 'Desenvolvimento (Barra)',      muscle: 'OMBROS' },
  { id: 'barra-fixa',            name: 'Barra Fixa',                   muscle: 'DORSAIS' },
  { id: 'flexao-solo',           name: 'Flexão no Solo',               muscle: 'PEITO' },
  { id: 'abdominal-crunch',      name: 'Abdominal Crunch',             muscle: 'ABDOMINAIS' },
  { id: 'prancha',               name: 'Prancha',                      muscle: 'CORE' },
  { id: 'hip-thrust',            name: 'Hip Thrust',                   muscle: 'GLÚTEOS' },
  { id: 'stiff',                 name: 'Stiff (Halter)',                muscle: 'ISQUIOS' },
  { id: 'arnold-press',          name: 'Arnold Press',                  muscle: 'OMBROS' },
  { id: 'face-pull',             name: 'Face Pull',                    muscle: 'OMBROS' },
  { id: 'triceps-testa',         name: 'Tríceps Testa (Barra W)',      muscle: 'TRÍCEPS' },
  { id: 'mergulho-banco',        name: 'Mergulho entre Bancos',        muscle: 'TRÍCEPS' },
  { id: 'remada-barra',          name: 'Remada Curvada (Barra)',       muscle: 'DORSAIS' },
  { id: 'leg-press-unilateral',  name: 'Leg Press Unilateral',         muscle: 'QUADRÍCEPS' },
  { id: 'cadeira-abdutora',      name: 'Cadeira Abdutora',             muscle: 'ABDUTORES' },
  { id: 'rosca-martelo',         name: 'Rosca Martelo',                muscle: 'BÍCEPS' },
  { id: 'passada',               name: 'Passada (Avanço)',             muscle: 'QUADRÍCEPS' },
  { id: 'hack-squat',            name: 'Hack Squat',                   muscle: 'QUADRÍCEPS' },
];

/* ─────────────────────────────────────────────────────────────────
   STATE
───────────────────────────────────────────────────────────────── */
const state = {
  activeWorkout: null,  // { routineId, name, startedAt, exercises: [{...exerciseData, sets:[{weight,reps,isPR}]}] }
  timerInterval: null,
  currentExerciseIndex: null, // for set modal
  editingSet: null,           // { exIdx, setIdx } or null for new set
  detailWorkout: null,        // for modal-detail
};

/* ─────────────────────────────────────────────────────────────────
   STORAGE HELPERS
───────────────────────────────────────────────────────────────── */
function getHistory() {
  try { return JSON.parse(localStorage.getItem('hb_history') || '[]'); } catch { return []; }
}
function saveHistory(arr) { localStorage.setItem('hb_history', JSON.stringify(arr)); }

function getPRs() {
  try { return JSON.parse(localStorage.getItem('hb_prs') || '{}'); } catch { return {}; }
}
function savePRs(obj) { localStorage.setItem('hb_prs', JSON.stringify(obj)); }

// Get best set for an exercise
function getExercisePR(exerciseId) {
  const prs = getPRs();
  return prs[exerciseId] || null; // { weight, reps, volume, date }
}

function updatePR(exerciseId, weight, reps) {
  const prs = getPRs();
  const vol = weight * reps;
  const current = prs[exerciseId];
  let isNew = false;
  if (!current || vol > current.volume || (vol === current.volume && weight > current.weight)) {
    prs[exerciseId] = { weight, reps, volume: vol, date: new Date().toISOString() };
    savePRs(prs);
    isNew = true;
  }
  return isNew;
}

/* ─────────────────────────────────────────────────────────────────
   UTILS
───────────────────────────────────────────────────────────────── */
const DAY_NAMES = ['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const DAY_FULL  = ['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const MONTHS    = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];

function fmtDate(iso) {
  const d = new Date(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
function fmtTime(iso) {
  const d = new Date(iso);
  return d.toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' });
}
function fmtDuration(ms) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const h = Math.floor(m / 60);
  return h > 0 ? `${h}h ${m % 60}min` : `${m}min`;
}
function totalVolume(workout) {
  return workout.exercises.reduce((total, ex) =>
    total + ex.sets.reduce((s, set) => s + (set.weight * set.reps), 0), 0);
}
function totalSets(workout) {
  return workout.exercises.reduce((t, ex) => t + ex.sets.length, 0);
}
function totalPRs(workout) {
  return workout.exercises.reduce((t, ex) => t + ex.sets.filter(s => s.isPR).length, 0);
}
function getUniqueMuscles(workout) {
  const muscles = new Set();
  workout.exercises.forEach(ex => { if (ex.muscle) muscles.add(ex.muscle); });
  return [...muscles];
}

function showToast(msg, duration = 2200) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), duration);
}

function getRoutineForDay(dayNum) {
  return ROUTINES.find(r => r.day === dayNum) || null;
}

/* ─────────────────────────────────────────────────────────────────
   NAVIGATION
───────────────────────────────────────────────────────────────── */
function showView(id) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const el = document.getElementById('view-' + id);
  if (el) { el.classList.add('active'); el.scrollTop = 0; }
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.view === id);
  });
}

/* ─────────────────────────────────────────────────────────────────
   DASHBOARD
───────────────────────────────────────────────────────────────── */
function renderDashboard() {
  // Date in topbar
  const now = new Date();
  document.getElementById('topbar-date').textContent =
    `${DAY_FULL[now.getDay()].toUpperCase()}, ${now.getDate()} ${MONTHS[now.getMonth()].toUpperCase()}`;

  // Today card
  const todayRoutine = getRoutineForDay(now.getDay());
  document.getElementById('today-day-name').textContent = DAY_FULL[now.getDay()].toUpperCase();
  if (todayRoutine) {
    document.getElementById('today-workout-name').textContent = todayRoutine.name;
    document.getElementById('today-meta').textContent =
      `${todayRoutine.exercises.length} exercícios · est. ~${todayRoutine.exercises.reduce((a, e) => a + e.sets, 0) * 2.5 | 0}min`;
    document.getElementById('btn-start-workout').textContent = 'INICIAR TREINO';
    document.getElementById('btn-start-workout').dataset.routineId = todayRoutine.id;
  } else {
    document.getElementById('today-workout-name').textContent = 'DIA DE DESCANSO';
    document.getElementById('today-meta').textContent = 'Recuperação ativa · Corrida Z2';
    document.getElementById('btn-start-workout').textContent = 'TREINO MANUAL';
    document.getElementById('btn-start-workout').dataset.routineId = '';
  }

  // Week strip
  const strip = document.getElementById('week-strip');
  const hist  = getHistory();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0,0,0,0);
  strip.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    const isToday = d.toDateString() === now.toDateString();
    const hasWorkout = hist.some(w => {
      const wd = new Date(w.startedAt);
      return wd.toDateString() === d.toDateString();
    });
    const routine = getRoutineForDay(d.getDay());
    const chip = document.createElement('div');
    chip.className = `day-chip${isToday ? ' today' : ''}${hasWorkout ? ' has-workout' : ''}${!routine && !isToday ? ' rest' : ''}`;
    chip.innerHTML = `<span class="day-abbr">${DAY_NAMES[d.getDay()]}</span>
      ${d.getDate()}
      <div class="day-dot"></div>`;
    strip.appendChild(chip);
  }

  // Week stats
  const weekWorkouts = hist.filter(w => new Date(w.startedAt) >= startOfWeek);
  document.getElementById('ws-trainings').textContent = weekWorkouts.length;
  const weekVol = weekWorkouts.reduce((t, w) => t + totalVolume(w), 0);
  document.getElementById('ws-volume').textContent = weekVol >= 1000
    ? (weekVol / 1000).toFixed(1) + 'k' : weekVol.toFixed(0);
  const weekPRs = weekWorkouts.reduce((t, w) => t + totalPRs(w), 0);
  document.getElementById('ws-prs').textContent = weekPRs;

  // Last workout
  const lastCard = document.getElementById('last-workout-card');
  if (hist.length === 0) {
    lastCard.className = 'activity-card-placeholder';
    lastCard.innerHTML = '<span>Nenhum treino registrado ainda. Bora! 🐊</span>';
  } else {
    const last = hist[hist.length - 1];
    lastCard.className = '';
    lastCard.innerHTML = renderActivityCardHTML(last);
    lastCard.querySelector('.activity-card').addEventListener('click', () => openDetail(last));
  }

  // PR list
  renderPRs();
}

function renderActivityCardHTML(w) {
  const dur = fmtDuration(new Date(w.finishedAt) - new Date(w.startedAt));
  const vol = totalVolume(w);
  const sets = totalSets(w);
  const prs  = totalPRs(w);
  const exPreview = w.exercises.slice(0, 3).map(e => e.name).join(' · ');
  return `<div class="activity-card">
    <div class="ac-header">
      <div>
        <div class="ac-name">${w.name}</div>
        <div class="ac-date">${fmtDate(w.startedAt)} ${fmtTime(w.startedAt)}</div>
      </div>
    </div>
    <div class="ac-stats">
      <div class="ac-stat"><span class="ac-stat-val">${dur}</span><span class="ac-stat-lbl">DURAÇÃO</span></div>
      <div class="ac-stat"><span class="ac-stat-val">${vol >= 1000 ? (vol/1000).toFixed(1)+'k' : vol.toFixed(0)}</span><span class="ac-stat-lbl">KG TOTAL</span></div>
      <div class="ac-stat"><span class="ac-stat-val">${sets}</span><span class="ac-stat-lbl">SÉRIES</span></div>
    </div>
    <div class="ac-exercises">${exPreview}${w.exercises.length > 3 ? ` +${w.exercises.length - 3} mais` : ''}</div>
    ${prs > 0 ? `<div class="ac-pr-badge">🏆 ${prs} PR${prs > 1 ? 's' : ''} novos</div>` : ''}
  </div>`;
}

function renderPRs() {
  const prs = getPRs();
  const el  = document.getElementById('pr-list');
  const entries = Object.entries(prs);
  if (entries.length === 0) {
    el.innerHTML = '<div style="grid-column:1/-1;color:var(--text3);font-size:13px;text-align:center;padding:16px">Nenhum PR ainda. Complete seu primeiro treino!</div>';
    return;
  }
  // Get exercise name from library + routines
  function getExName(id) {
    for (const r of ROUTINES) {
      const ex = r.exercises.find(e => e.id === id);
      if (ex) return ex.name;
    }
    const lib = EXERCISE_LIBRARY.find(e => e.id === id);
    return lib ? lib.name : id;
  }
  el.innerHTML = entries.slice(-8).reverse().map(([id, pr]) => `
    <div class="pr-card">
      <div class="pr-exercise">${getExName(id)}</div>
      <div class="pr-val">${pr.weight}kg</div>
      <div class="pr-lbl">× ${pr.reps} REP${pr.reps > 1 ? 'S' : ''}</div>
    </div>
  `).join('');
}

/* ─────────────────────────────────────────────────────────────────
   START WORKOUT
───────────────────────────────────────────────────────────────── */
function startWorkout(routineId) {
  let routine = ROUTINES.find(r => r.id === routineId);
  if (!routine) {
    // Manual start — show picker
    openWorkoutPicker();
    return;
  }
  beginWorkout(routine);
}

function beginWorkout(routine) {
  state.activeWorkout = {
    routineId: routine.id,
    name: routine.name,
    startedAt: new Date().toISOString(),
    finishedAt: null,
    exercises: routine.exercises.map(ex => ({
      ...ex,
      sets: [],
      defaultReps: parseInt(ex.reps) || 12,
    }))
  };
  document.getElementById('active-workout-name').textContent = routine.name;
  renderExerciseList();
  startTimer();
  showView('workout');
  closeAllModals();
}

/* ─────────────────────────────────────────────────────────────────
   TIMER
───────────────────────────────────────────────────────────────── */
function startTimer() {
  clearInterval(state.timerInterval);
  const startedAt = new Date(state.activeWorkout.startedAt);
  state.timerInterval = setInterval(() => {
    const elapsed = Date.now() - startedAt;
    const m = Math.floor(elapsed / 60000);
    const s = Math.floor((elapsed % 60000) / 1000);
    document.getElementById('workout-timer').textContent =
      `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  }, 1000);
}

/* ─────────────────────────────────────────────────────────────────
   EXERCISE LIST
───────────────────────────────────────────────────────────────── */
function renderExerciseList() {
  const container = document.getElementById('exercise-list');
  const aw = state.activeWorkout;
  container.innerHTML = '';
  aw.exercises.forEach((ex, exIdx) => {
    const card = document.createElement('div');
    card.className = 'exercise-card';
    card.dataset.exIdx = exIdx;

    const setsHTML = ex.sets.length > 0
      ? `<table class="sets-table">
          <thead><tr><th>#</th><th>PESO</th><th>REPS</th><th>VOL</th><th></th></tr></thead>
          <tbody>
            ${ex.sets.map((set, si) => `
              <tr data-ex="${exIdx}" data-set="${si}">
                <td>${si + 1}</td>
                <td>${set.weight}kg ${set.isPR ? '<span class="set-pr">PR🏆</span>' : ''}</td>
                <td>${set.reps}</td>
                <td>${(set.weight * set.reps).toFixed(0)}</td>
                <td><button class="btn-delete-set" data-ex="${exIdx}" data-set="${si}">✕</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>`
      : '<p style="font-size:12px;color:var(--text3);margin-bottom:10px">Nenhuma série ainda</p>';

    const pr = getExercisePR(ex.id);
    const prHint = pr ? `<span style="font-size:10px;color:var(--text2)">PR atual: ${pr.weight}kg × ${pr.reps}</span>` : '';

    card.innerHTML = `
      <div class="ex-card-header">
        <div>
          <div class="ex-card-name">${ex.name}</div>
          <div class="ex-card-muscle">${ex.muscle}</div>
        </div>
        ${prHint}
      </div>
      <div class="ex-card-body">
        ${setsHTML}
        <button class="btn-add-set" data-ex="${exIdx}">+ ADICIONAR SÉRIE</button>
      </div>
    `;

    container.appendChild(card);
  });

  // Events
  container.querySelectorAll('.btn-add-set').forEach(btn => {
    btn.addEventListener('click', e => openSetModal(parseInt(e.currentTarget.dataset.ex)));
  });
  container.querySelectorAll('.btn-delete-set').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      deleteSet(parseInt(e.currentTarget.dataset.ex), parseInt(e.currentTarget.dataset.set));
    });
  });
}

function deleteSet(exIdx, setIdx) {
  state.activeWorkout.exercises[exIdx].sets.splice(setIdx, 1);
  renderExerciseList();
}

/* ─────────────────────────────────────────────────────────────────
   SET MODAL
───────────────────────────────────────────────────────────────── */
function openSetModal(exIdx) {
  state.currentExerciseIndex = exIdx;
  const ex = state.activeWorkout.exercises[exIdx];
  document.getElementById('modal-set-title').textContent = ex.name.toUpperCase();

  // Pre-fill from last set of this exercise
  const lastSet = ex.sets[ex.sets.length - 1];
  const pr = getExercisePR(ex.id);
  if (lastSet) {
    document.getElementById('set-weight').value = lastSet.weight;
    document.getElementById('set-reps').value   = lastSet.reps;
  } else {
    document.getElementById('set-weight').value = pr ? pr.weight : 0;
    document.getElementById('set-reps').value   = ex.defaultReps || 12;
  }

  document.getElementById('set-prev-info').textContent =
    pr ? `PR: ${pr.weight}kg × ${pr.reps}reps (vol: ${pr.volume})` : 'Sem PR registrado';

  document.getElementById('modal-set').classList.remove('hidden');
}

function confirmSet() {
  const weight = parseFloat(document.getElementById('set-weight').value) || 0;
  const reps   = parseInt(document.getElementById('set-reps').value)    || 1;
  const exIdx  = state.currentExerciseIndex;
  const ex     = state.activeWorkout.exercises[exIdx];

  const isPR = updatePR(ex.id, weight, reps);
  ex.sets.push({ weight, reps, isPR, timestamp: new Date().toISOString() });

  closeAllModals();
  renderExerciseList();
  renderPRs();

  if (isPR && weight > 0) showToast(`🏆 Novo PR! ${weight}kg × ${reps} reps`);
  else showToast(`✓ Série ${ex.sets.length} registrada`);
}

/* ─────────────────────────────────────────────────────────────────
   FINISH WORKOUT
───────────────────────────────────────────────────────────────── */
function finishWorkout() {
  clearInterval(state.timerInterval);
  const aw = state.activeWorkout;
  aw.finishedAt = new Date().toISOString();

  // Remove exercises with no sets
  aw.exercises = aw.exercises.filter(ex => ex.sets.length > 0);

  if (aw.exercises.length === 0) {
    showToast('Nenhuma série registrada!');
    return;
  }

  // Save
  const hist = getHistory();
  hist.push({ ...aw });
  saveHistory(hist);

  // Supabase sync (when ready)
  if (SUPABASE_READY) syncWorkoutToSupabase(aw);

  // Show summary
  showSummaryCard(aw);
  state.activeWorkout = null;
  renderDashboard();
}

/* ─────────────────────────────────────────────────────────────────
   SUMMARY CARD
───────────────────────────────────────────────────────────────── */
function showSummaryCard(w) {
  const dur    = fmtDuration(new Date(w.finishedAt) - new Date(w.startedAt));
  const vol    = totalVolume(w);
  const sets   = totalSets(w);
  const prs    = totalPRs(w);
  const date   = fmtDate(w.startedAt);
  const muscles = getUniqueMuscles(w);

  document.getElementById('sc-date').textContent        = date;
  document.getElementById('sc-workout-name').textContent = w.name;
  document.getElementById('sc-duration').textContent     = dur;
  document.getElementById('sc-volume').textContent       = vol >= 1000 ? (vol/1000).toFixed(1)+'k kg' : vol.toFixed(0)+' kg';
  document.getElementById('sc-sets').textContent         = sets;
  document.getElementById('sc-prs').textContent          = prs;

  document.getElementById('sc-exercises').innerHTML =
    w.exercises.map(ex => {
      const best = ex.sets.reduce((b, s) => (s.weight*s.reps > b.weight*b.reps ? s : b), ex.sets[0]);
      return `<div>▸ <strong>${ex.name}</strong> — ${ex.sets.length} séries · melhor ${best.weight}kg×${best.reps}</div>`;
    }).join('');

  document.getElementById('sc-muscles').innerHTML =
    muscles.map(m => `<span class="sc-muscle-tag">${m}</span>`).join('');

  showView('summary');
}

/* ─────────────────────────────────────────────────────────────────
   HISTORY
───────────────────────────────────────────────────────────────── */
function renderHistory() {
  const hist = getHistory().slice().reverse();
  const container = document.getElementById('history-list');
  if (hist.length === 0) {
    container.innerHTML = '<div class="activity-card-placeholder">Nenhum treino ainda. Vai lá! 🐊</div>';
    return;
  }
  container.innerHTML = hist.map(w => renderActivityCardHTML(w)).join('');
  container.querySelectorAll('.activity-card').forEach((card, i) => {
    card.addEventListener('click', () => openDetail(hist[i]));
  });
}

/* ─────────────────────────────────────────────────────────────────
   DETAIL MODAL
───────────────────────────────────────────────────────────────── */
function openDetail(w) {
  state.detailWorkout = w;
  document.getElementById('detail-title').textContent = w.name;
  const dur = fmtDuration(new Date(w.finishedAt) - new Date(w.startedAt));
  const vol = totalVolume(w);
  const body = document.getElementById('detail-body');
  body.innerHTML = `
    <div style="display:flex;gap:16px;margin-bottom:16px">
      <div><div style="font-family:var(--font-title);font-size:22px;color:var(--accent)">${dur}</div><div style="font-size:10px;color:var(--text3);letter-spacing:2px">DURAÇÃO</div></div>
      <div><div style="font-family:var(--font-title);font-size:22px;color:var(--accent)">${vol.toFixed(0)}</div><div style="font-size:10px;color:var(--text3);letter-spacing:2px">KG TOTAL</div></div>
      <div><div style="font-family:var(--font-title);font-size:22px;color:var(--accent)">${totalPRs(w)}</div><div style="font-size:10px;color:var(--text3);letter-spacing:2px">PRs</div></div>
    </div>
    ${w.exercises.map(ex => `
      <div class="detail-ex">
        <div class="detail-ex-name">${ex.name}</div>
        ${ex.sets.map((s, i) => `
          <div class="detail-set-row">
            <span style="color:var(--text3)">${i+1}</span>
            <span>${s.weight} kg</span>
            <span>× ${s.reps} reps</span>
            <span>${(s.weight*s.reps).toFixed(0)} kg vol</span>
            ${s.isPR ? '<span class="pr-badge">🏆 PR</span>' : ''}
          </div>
        `).join('')}
      </div>
    `).join('')}
  `;
  document.getElementById('modal-detail').classList.remove('hidden');
}

/* ─────────────────────────────────────────────────────────────────
   WORKOUT PICKER MODAL
───────────────────────────────────────────────────────────────── */
function openWorkoutPicker() {
  const list = document.getElementById('workout-picker-list');
  list.innerHTML = ROUTINES.map(r => `
    <div class="picker-item" data-id="${r.id}">
      <div>
        <div class="picker-item-name">${r.name}</div>
        <div class="picker-item-meta">${r.exercises.length} exercícios · ${DAY_FULL[r.day]}</div>
      </div>
      <span class="picker-item-arrow">›</span>
    </div>
  `).join('');
  list.querySelectorAll('.picker-item').forEach(item => {
    item.addEventListener('click', () => {
      const r = ROUTINES.find(x => x.id === item.dataset.id);
      if (r) beginWorkout(r);
    });
  });
  document.getElementById('modal-picker').classList.remove('hidden');
}

/* ─────────────────────────────────────────────────────────────────
   ADD EXERCISE MODAL
───────────────────────────────────────────────────────────────── */
function openAddExercise() {
  document.getElementById('exercise-search').value = '';
  renderExerciseSearchList('');
  document.getElementById('modal-add-ex').classList.remove('hidden');
}

function renderExerciseSearchList(query) {
  const q = query.toLowerCase();
  // Combine routine exercises + library
  const all = [];
  const seen = new Set();
  ROUTINES.forEach(r => r.exercises.forEach(ex => {
    if (!seen.has(ex.id)) { seen.add(ex.id); all.push(ex); }
  }));
  EXERCISE_LIBRARY.forEach(ex => {
    if (!seen.has(ex.id)) { seen.add(ex.id); all.push(ex); }
  });
  const filtered = q ? all.filter(e => e.name.toLowerCase().includes(q) || e.muscle.toLowerCase().includes(q)) : all;
  const list = document.getElementById('exercise-search-list');
  list.innerHTML = filtered.slice(0, 30).map(ex => `
    <div class="picker-item" data-id="${ex.id}" data-name="${ex.name}" data-muscle="${ex.muscle}">
      <div>
        <div class="picker-item-name">${ex.name}</div>
        <div class="picker-item-meta">${ex.muscle}</div>
      </div>
      <span class="picker-item-arrow">+</span>
    </div>
  `).join('');
  list.querySelectorAll('.picker-item').forEach(item => {
    item.addEventListener('click', () => {
      state.activeWorkout.exercises.push({
        id: item.dataset.id,
        name: item.dataset.name,
        muscle: item.dataset.muscle,
        sets: [],
        defaultReps: 12,
      });
      closeAllModals();
      renderExerciseList();
      showToast(`${item.dataset.name} adicionado`);
    });
  });
}

/* ─────────────────────────────────────────────────────────────────
   DOWNLOAD CARD (html2canvas not available — fallback)
───────────────────────────────────────────────────────────────── */
function downloadCard() {
  // When html2canvas is available, uncomment below:
  // html2canvas(document.getElementById('share-card'), {backgroundColor: null}).then(canvas => {
  //   const a = document.createElement('a'); a.download = 'treino.png'; a.href = canvas.toDataURL(); a.click();
  // });
  showToast('💡 Tire um print da tela para salvar!', 3000);
}

/* ─────────────────────────────────────────────────────────────────
   SUPABASE SYNC (template — preencher quando conectar)
───────────────────────────────────────────────────────────────── */
async function syncWorkoutToSupabase(workout) {
  if (!SUPABASE_READY) return;

  const payload = {
    user_id: 'isacc',
    routine_id: workout.routineId,
    name: workout.name,
    started_at: workout.startedAt,
    finished_at: workout.finishedAt,
    exercises: workout.exercises,
    total_volume: totalVolume(workout),
    total_sets: totalSets(workout),
    total_prs: totalPRs(workout)
  };

  const { error } = await supabaseClient
    .from('workouts')
    .insert(payload);

  if (error) {
    console.error('Erro ao salvar no Supabase:', error);
    showToast('Salvou no celular, mas falhou no Supabase');
    return;
  }

  showToast('Treino salvo no Supabase ✅');
};


/* ─────────────────────────────────────────────────────────────────
   CLOSE MODALS
───────────────────────────────────────────────────────────────── */
function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
}

/* ─────────────────────────────────────────────────────────────────
   INIT
───────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // Splash → App
  setTimeout(() => {
    document.getElementById('splash').classList.add('fade-out');
    setTimeout(() => {
      document.getElementById('app').classList.remove('hidden');
      renderDashboard();
    }, 400);
  }, 1600);

  // ── NAV ──
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.view;
      if (v === 'workout-picker') { openWorkoutPicker(); return; }
      if (v === 'history') { renderHistory(); showView('history'); return; }
      if (v === 'dashboard') { renderDashboard(); showView('dashboard'); return; }
    });
  });

  // ── TODAY START BUTTON ──
  document.getElementById('btn-start-workout').addEventListener('click', e => {
    startWorkout(e.currentTarget.dataset.routineId);
  });

  // ── BACK BUTTONS ──
  document.getElementById('btn-back-workout').addEventListener('click', () => {
    if (!confirm('Sair do treino? O progresso não será salvo.')) return;
    clearInterval(state.timerInterval);
    state.activeWorkout = null;
    showView('dashboard');
  });
  document.getElementById('btn-back-history').addEventListener('click', () => showView('dashboard'));
  document.getElementById('btn-back-summary').addEventListener('click', () => { showView('dashboard'); renderDashboard(); });

  // ── FINISH WORKOUT ──
  document.getElementById('btn-finish-workout').addEventListener('click', finishWorkout);

  // ── ADD EXERCISE ──
  document.getElementById('btn-add-exercise').addEventListener('click', openAddExercise);

  // ── CONFIRM SET ──
  document.getElementById('btn-confirm-set').addEventListener('click', confirmSet);

  // ── NUM BUTTONS ──
  document.querySelectorAll('.num-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const delta    = parseFloat(btn.dataset.delta);
      const input    = document.getElementById(targetId);
      const val      = parseFloat(input.value) + delta;
      input.value    = Math.max(0, val);
    });
  });

  // ── MODAL CLOSE BUTTONS ──
  document.getElementById('close-picker').addEventListener('click', closeAllModals);
  document.getElementById('close-set').addEventListener('click', closeAllModals);
  document.getElementById('close-add-ex').addEventListener('click', closeAllModals);
  document.getElementById('close-detail').addEventListener('click', closeAllModals);

  // ── MODAL OVERLAY CLICK TO CLOSE ──
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => { if (e.target === overlay) closeAllModals(); });
  });

  // ── HISTORY TOP BUTTON ──
  document.getElementById('btn-history-top').addEventListener('click', () => {
    renderHistory(); showView('history');
  });

  // ── DETAIL → SHARE ──
  document.getElementById('btn-detail-share').addEventListener('click', () => {
    closeAllModals();
    showSummaryCard(state.detailWorkout);
  });

  // ── DOWNLOAD CARD ──
  document.getElementById('btn-download-card').addEventListener('click', downloadCard);
  document.getElementById('btn-copy-card').addEventListener('click', downloadCard);

  // ── EXERCISE SEARCH ──
  document.getElementById('exercise-search').addEventListener('input', e => {
    renderExerciseSearchList(e.target.value);
  });

  // ── WORKOUT PICKER NAV BUTTON ──
  // (handled in nav-btn loop above)

});
