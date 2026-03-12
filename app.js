/* =========================================================
   RailViz – DBMS Project Frontend Logic
   Data mirrors the tables defined in tables_dbms.sql
   ========================================================= */

'use strict';

// ─── DATA (mirrors SQL inserts) ───────────────────────────────────

const STATIONS = {
  10: { id: 10, name: 'Madras Station',   city: 'Chennai',   platforms: 16 },
  20: { id: 20, name: 'Hyd East',         city: 'Hyderabad', platforms: 18 },
  30: { id: 30, name: 'Bangalore West',   city: 'Bangalore', platforms: 23 },
  40: { id: 40, name: 'NDL Station',      city: 'Delhi',     platforms: 17 },
  50: { id: 50, name: 'Kolkata City',     city: 'Kolkata',   platforms: 10 }
};

const TRAINS = [
  { id: 1001, name: 'Konark Express',      type: 'Express',   seats: 1300 },
  { id: 1002, name: 'Visakha Express',     type: 'Express',   seats: 1200 },
  { id: 1003, name: 'Vande Bharat',        type: 'AC',        seats: 1300 },
  { id: 1004, name: 'Yaswantpur Express',  type: 'Express',   seats: 1100 },
  { id: 1005, name: 'Falaknuma',           type: 'Intercity', seats: 1400 }
];

// Timing – station_id, Train_id, arrival, departure, platform
const TIMING = [
  /* ── Train 1001 – Nov 20 ─ */
  { sid:10, tid:1001, arr:'2024-11-20 08:00', dep:'2024-11-20 08:05', plat:1 },
  { sid:20, tid:1001, arr:'2024-11-20 08:30', dep:'2024-11-20 08:35', plat:2 },
  { sid:30, tid:1001, arr:'2024-11-20 09:00', dep:'2024-11-20 09:05', plat:3 },
  { sid:40, tid:1001, arr:'2024-11-20 09:30', dep:'2024-11-20 09:35', plat:1 },
  { sid:50, tid:1001, arr:'2024-11-20 10:00', dep:null,               plat:4 },
  /* ── Train 1002 – Nov 20 ─ */
  { sid:10, tid:1002, arr:'2024-11-20 07:30', dep:'2024-11-20 07:35', plat:1 },
  { sid:20, tid:1002, arr:'2024-11-20 08:00', dep:'2024-11-20 08:05', plat:2 },
  { sid:30, tid:1002, arr:'2024-11-20 08:30', dep:'2024-11-20 08:35', plat:3 },
  { sid:40, tid:1002, arr:'2024-11-20 09:00', dep:'2024-11-20 09:05', plat:1 },
  { sid:50, tid:1002, arr:'2024-11-20 09:30', dep:null,               plat:4 },
  /* ── Train 1003 – Nov 20 ─ */
  { sid:10, tid:1003, arr:'2024-11-20 06:00', dep:'2024-11-20 06:05', plat:2 },
  { sid:20, tid:1003, arr:'2024-11-20 06:30', dep:'2024-11-20 06:35', plat:1 },
  { sid:30, tid:1003, arr:'2024-11-20 07:00', dep:'2024-11-20 07:05', plat:3 },
  { sid:40, tid:1003, arr:'2024-11-20 07:30', dep:'2024-11-20 07:35', plat:2 },
  { sid:50, tid:1003, arr:'2024-11-20 08:00', dep:null,               plat:4 },
  /* ── Train 1004 – Nov 20 ─ */
  { sid:10, tid:1004, arr:'2024-11-20 09:00', dep:'2024-11-20 09:05', plat:3 },
  { sid:20, tid:1004, arr:'2024-11-20 09:30', dep:'2024-11-20 09:35', plat:2 },
  { sid:30, tid:1004, arr:'2024-11-20 10:00', dep:'2024-11-20 10:05', plat:1 },
  { sid:40, tid:1004, arr:'2024-11-20 10:30', dep:'2024-11-20 10:35', plat:4 },
  { sid:50, tid:1004, arr:'2024-11-20 11:00', dep:null,               plat:2 },
  /* ── Train 1005 – Nov 20 ─ */
  { sid:10, tid:1005, arr:'2024-11-20 07:00', dep:'2024-11-20 07:05', plat:2 },
  { sid:20, tid:1005, arr:'2024-11-20 07:30', dep:'2024-11-20 07:35', plat:1 },
  { sid:30, tid:1005, arr:'2024-11-20 08:00', dep:'2024-11-20 08:05', plat:3 },
  { sid:40, tid:1005, arr:'2024-11-20 08:30', dep:'2024-11-20 08:35', plat:4 },
  { sid:50, tid:1005, arr:'2024-11-20 09:00', dep:null,               plat:2 },
  /* ── Train 1001 – Nov 21 ─ */
  { sid:10, tid:1001, arr:'2024-11-21 08:00', dep:'2024-11-21 08:05', plat:1 },
  { sid:20, tid:1001, arr:'2024-11-21 08:30', dep:'2024-11-21 08:35', plat:2 },
  { sid:30, tid:1001, arr:'2024-11-21 09:00', dep:'2024-11-21 09:05', plat:3 },
  { sid:40, tid:1001, arr:'2024-11-21 09:30', dep:'2024-11-21 09:35', plat:1 },
  { sid:50, tid:1001, arr:'2024-11-21 10:00', dep:null,               plat:4 },
  /* ── Train 1003 – Nov 22 ─ */
  { sid:10, tid:1003, arr:'2024-11-22 06:00', dep:'2024-11-22 06:05', plat:2 },
  { sid:20, tid:1003, arr:'2024-11-22 06:30', dep:'2024-11-22 06:35', plat:1 },
  { sid:30, tid:1003, arr:'2024-11-22 07:00', dep:'2024-11-22 07:05', plat:3 },
  { sid:40, tid:1003, arr:'2024-11-22 07:30', dep:'2024-11-22 07:35', plat:2 },
  { sid:50, tid:1003, arr:'2024-11-22 08:00', dep:null,               plat:4 }
];

// Availability from SQL (seats = 100 default, varied for demo richness)
let AVAILABILITY = [
  { tid:1001, from:10, to:20, seats:82,  arrTime:'2024-11-20 08:30' },
  { tid:1001, from:10, to:30, seats:67,  arrTime:'2024-11-20 09:00' },
  { tid:1001, from:10, to:40, seats:100, arrTime:'2024-11-20 09:30' },
  { tid:1001, from:10, to:50, seats:54,  arrTime:'2024-11-20 10:00' },
  { tid:1001, from:20, to:30, seats:91,  arrTime:'2024-11-20 09:00' },
  { tid:1001, from:20, to:40, seats:45,  arrTime:'2024-11-20 09:30' },
  { tid:1001, from:20, to:50, seats:28,  arrTime:'2024-11-20 10:00' },
  { tid:1001, from:30, to:40, seats:100, arrTime:'2024-11-20 09:30' },
  { tid:1001, from:30, to:50, seats:73,  arrTime:'2024-11-20 10:00' },
  { tid:1001, from:40, to:50, seats:9,   arrTime:'2024-11-20 10:00' },

  { tid:1002, from:10, to:20, seats:60,  arrTime:'2024-11-20 08:00' },
  { tid:1002, from:10, to:30, seats:40,  arrTime:'2024-11-20 08:30' },
  { tid:1002, from:10, to:50, seats:5,   arrTime:'2024-11-20 09:30' },
  { tid:1002, from:20, to:30, seats:80,  arrTime:'2024-11-20 08:30' },
  { tid:1002, from:30, to:50, seats:55,  arrTime:'2024-11-20 09:30' },

  { tid:1003, from:10, to:20, seats:0,   arrTime:'2024-11-20 06:30' },
  { tid:1003, from:10, to:30, seats:12,  arrTime:'2024-11-20 07:00' },
  { tid:1003, from:20, to:50, seats:34,  arrTime:'2024-11-20 08:00' },

  { tid:1004, from:10, to:50, seats:90,  arrTime:'2024-11-20 11:00' },
  { tid:1004, from:20, to:40, seats:76,  arrTime:'2024-11-20 10:30' },

  { tid:1005, from:10, to:20, seats:100, arrTime:'2024-11-20 07:30' },
  { tid:1005, from:20, to:50, seats:88,  arrTime:'2024-11-20 09:00' },
  { tid:1005, from:30, to:50, seats:62,  arrTime:'2024-11-20 09:00' }
];

// Tickets – passenger bookings
let TICKETS = [
  { id: 101, passengerId: 1, name: 'Mohith Rishi',     from: 10, to: 30, trainId: 1001 },
  { id: 102, passengerId: 2, name: 'Deepak Sai',        from: 20, to: 50, trainId: 1002 },
  { id: 103, passengerId: 3, name: 'Rajeshwari G',      from: 10, to: 40, trainId: 1003 },
  { id: 104, passengerId: 4, name: 'Rida Noureen',      from: 30, to: 50, trainId: 1005 },
  { id: 105, passengerId: 5, name: 'Abhishek Paul',     from: 10, to: 20, trainId: 1004 },
  { id: 106, passengerId: 789, name: 'Harshith Mulanti',from: 20, to: 50, trainId: 1001 }
];

const NOTIFICATIONS = [
  { msg: 'Passenger Harshith Mulanti successfully registered.', time: '2 min ago' },
  { msg: 'Ticket #106 booked on Konark Express from Hyderabad → Kolkata.', time: '5 min ago' },
  { msg: 'Vande Bharat (1003) — Seats nearly full on Chennai → Bangalore.', time: '12 min ago' }
];

// ─── STATE ───────────────────────────────────────────────────────

let pendingBooking = null;
let activeRouteTrainId = null;

// ─── HELPERS ─────────────────────────────────────────────────────

function fmtTime(dtStr) {
  if (!dtStr) return '—';
  const d = new Date(dtStr.replace(' ', 'T'));
  return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

function fmtDate(dtStr) {
  if (!dtStr) return '—';
  const d = new Date(dtStr.replace(' ', 'T'));
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function timeDiff(a, b) {
  const da = new Date(a.replace(' ', 'T'));
  const db = new Date(b.replace(' ', 'T'));
  const mins = Math.round((db - da) / 60000);
  const h = Math.floor(Math.abs(mins) / 60);
  const m = Math.abs(mins) % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function trainById(id) { return TRAINS.find(t => t.id === id); }

function stationName(sid) {
  return STATIONS[sid] ? STATIONS[sid].name : `Stn ${sid}`;
}

function typeBadge(type) {
  const cls = {
    Express: 'badge-express',
    AC: 'badge-ac',
    Intercity: 'badge-intercity'
  }[type] || 'badge-express';
  return `<span class="badge ${cls}">${type}</span>`;
}

function seatClass(seats, max = 100) {
  const pct = seats / max;
  if (pct === 0) return 'full';
  if (pct < 0.2) return 'low';
  return '';
}

// ─── NAVIGATION ──────────────────────────────────────────────────

const PAGE_META = {
  search:   ['Search Trains',       'Find trains between any two stations'],
  routes:   ['Route Explorer',      'Visualize train routes on the network map'],
  schedule: ['Station Timetable',   'Arrival & departure schedules across all stations'],
  seats:    ['Seat Availability',   'Live seat counts for every route segment'],
  tickets:  ['My Tickets',          'Manage your bookings & reservations']
};

document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    switchView(view);
  });
});

function switchView(view) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === `view-${view}`));
  const [title, sub] = PAGE_META[view] || ['', ''];
  document.getElementById('page-title').textContent = title;
  document.getElementById('page-subtitle').textContent = sub;

  if (view === 'routes')   renderRouteView();
  if (view === 'schedule') renderSchedule();
  if (view === 'seats')    renderAvailability();
  if (view === 'tickets')  renderTickets();
}

// ─── DATE BADGE ──────────────────────────────────────────────────

(function setDate() {
  const now = new Date();
  document.getElementById('current-date').textContent =
    now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
})();

// ─── NOTIFICATIONS ────────────────────────────────────────────────

const notifBtn   = document.getElementById('notif-btn');
const notifPanel = document.getElementById('notif-panel');
const closeNotif = document.getElementById('close-notif');
const overlay    = document.getElementById('overlay');

(function populateNotifs() {
  const list = document.getElementById('notif-list');
  list.innerHTML = NOTIFICATIONS.map(n => `
    <div class="notif-item">
      <div>${n.msg}</div>
      <div class="notif-time">🕐 ${n.time}</div>
    </div>`).join('');
})();

notifBtn.addEventListener('click', () => {
  notifPanel.classList.toggle('open');
  overlay.classList.toggle('hidden', !notifPanel.classList.contains('open'));
});
closeNotif.addEventListener('click', closePanel);
overlay.addEventListener('click', () => { closePanel(); closeModal(); });

function closePanel() {
  notifPanel.classList.remove('open');
  overlay.classList.add('hidden');
}

// ─── SWAP BUTTON ─────────────────────────────────────────────────

document.getElementById('swap-btn').addEventListener('click', () => {
  const f = document.getElementById('from-station');
  const t = document.getElementById('to-station');
  [f.value, t.value] = [t.value, f.value];
});

// ─── SEARCH VIEW ─────────────────────────────────────────────────

document.getElementById('search-btn').addEventListener('click', doSearch);

function doSearch() {
  const from = +document.getElementById('from-station').value;
  const to   = +document.getElementById('to-station').value;
  const date =  document.getElementById('travel-date').value; // yyyy-mm-dd

  const results = document.getElementById('search-results');
  const empty   = document.getElementById('search-empty');
  const plhdr   = document.getElementById('search-placeholder');

  plhdr.classList.add('hidden');
  results.classList.add('hidden');
  empty.classList.add('hidden');

  if (!from || !to || from === to) {
    empty.classList.remove('hidden');
    empty.querySelector('p').textContent = 'Please select two different stations.';
    return;
  }

  // Find timing rows for this date where train visits both stations in order
  const dayStr = date; // 'yyyy-mm-dd'
  const found = [];

  TRAINS.forEach(train => {
    const stops = TIMING.filter(t => t.tid === train.id && t.arr.startsWith(dayStr))
                        .sort((a, b) => a.arr.localeCompare(b.arr));
    const fromStop = stops.find(s => s.sid === from);
    const toStop   = stops.find(s => s.sid === to);
    if (!fromStop || !toStop) return;
    if (fromStop.arr >= toStop.arr) return;

    // Get seat availability for this segment
    const avail = AVAILABILITY.find(a => a.tid === train.id && a.from === from && a.to === to);
    const seatsLeft = avail ? avail.seats : '—';
    const dur = timeDiff(fromStop.dep || fromStop.arr, toStop.arr);

    found.push({ train, fromStop, toStop, seatsLeft, dur });
  });

  if (!found.length) {
    empty.classList.remove('hidden');
    empty.querySelector('p').textContent = 'No trains found for this route and date.';
    return;
  }

  results.innerHTML = found.map(({ train, fromStop, toStop, seatsLeft, dur }) => {
    const sc   = seatClass(seatsLeft, 100);
    const sLabel = seatsLeft === 0 ? 'WAITLIST' : seatsLeft === '—' ? 'Check counter' : `${seatsLeft} seats left`;
    return `
    <div class="result-card">
      <div class="rc-header">
        <div>
          <div class="rc-name">${train.name}</div>
          <div class="rc-id">#${train.id}</div>
        </div>
        ${typeBadge(train.type)}
      </div>
      <div class="rc-route">
        <div>
          <div class="rc-time">${fmtTime(fromStop.dep || fromStop.arr)}</div>
          <div class="rc-station">${STATIONS[fromStop.sid].city}</div>
        </div>
        <div class="rc-line">
          <div class="rc-line-bar"></div>
          <div class="rc-duration">⏱ ${dur}</div>
        </div>
        <div style="text-align:right">
          <div class="rc-time">${fmtTime(toStop.arr)}</div>
          <div class="rc-station">${STATIONS[toStop.sid].city}</div>
        </div>
      </div>
      <div class="rc-footer">
        <div class="rc-seats ${sc}">
          ${sc === 'full' ? '⛔' : sc === 'low' ? '⚠️' : '✅'} ${sLabel}
        </div>
        <button class="book-btn"
          data-trainid="${train.id}"
          data-from="${fromStop.sid}"
          data-to="${toStop.sid}"
          data-dep="${fromStop.dep || fromStop.arr}"
          data-arr="${toStop.arr}"
          ${seatsLeft === 0 ? 'disabled style="opacity:.5;cursor:not-allowed"' : ''}
        >Book →</button>
      </div>
    </div>`;
  }).join('');

  results.classList.remove('hidden');

  // Attach book buttons
  results.querySelectorAll('.book-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const trainId = +btn.dataset.trainid;
      const from    = +btn.dataset.from;
      const to      = +btn.dataset.to;
      openBookModal(trainId, from, to, btn.dataset.dep, btn.dataset.arr);
    });
  });
}

// ─── BOOKING MODAL ────────────────────────────────────────────────

function openBookModal(trainId, from, to, dep, arr) {
  pendingBooking = { trainId, from, to, dep, arr };
  const train = trainById(trainId);
  const avail = AVAILABILITY.find(a => a.tid === trainId && a.from === from && a.to === to);
  const seats = avail ? avail.seats : '?';

  document.getElementById('modal-body').innerHTML = `
    <div class="modal-row"><span class="mlabel">Train</span><span class="mval">${train.name} (#${train.id})</span></div>
    <div class="modal-row"><span class="mlabel">From</span><span class="mval">${stationName(from)}</span></div>
    <div class="modal-row"><span class="mlabel">To</span><span class="mval">${stationName(to)}</span></div>
    <div class="modal-row"><span class="mlabel">Departure</span><span class="mval">${fmtTime(dep)}, ${fmtDate(dep)}</span></div>
    <div class="modal-row"><span class="mlabel">Arrival</span><span class="mval">${fmtTime(arr)}, ${fmtDate(arr)}</span></div>
    <div class="modal-row"><span class="mlabel">Duration</span><span class="mval">${timeDiff(dep, arr)}</span></div>
    <div class="modal-row"><span class="mlabel">Seats Available</span><span class="mval" style="color:var(--green)">${seats}</span></div>
    <div class="modal-row"><span class="mlabel">Passenger</span><span class="mval">Harshith Mulanti (#789)</span></div>
  `;

  document.getElementById('book-modal').classList.remove('hidden');
  overlay.classList.remove('hidden');
}

document.getElementById('modal-cancel').addEventListener('click', closeModal);
document.getElementById('modal-confirm').addEventListener('click', confirmBooking);

function closeModal() {
  document.getElementById('book-modal').classList.add('hidden');
  if (!notifPanel.classList.contains('open')) overlay.classList.add('hidden');
}

function confirmBooking() {
  if (!pendingBooking) return;
  const { trainId, from, to } = pendingBooking;

  // Decrement seat
  const avail = AVAILABILITY.find(a => a.tid === trainId && a.from === from && a.to === to);
  if (avail && avail.seats > 0) avail.seats--;

  // Add ticket
  const newId = Math.max(...TICKETS.map(t => t.id)) + 1;
  TICKETS.push({ id: newId, passengerId: 789, name: 'Harshith Mulanti', from, to, trainId });

  // Add notification (trigger simulation)
  NOTIFICATIONS.unshift({
    msg: `Ticket #${newId} booked on ${trainById(trainId).name} from ${STATIONS[from].city} → ${STATIONS[to].city}.`,
    time: 'just now'
  });
  document.getElementById('notif-count') && (document.querySelector('.notif-count').textContent = NOTIFICATIONS.length);
  document.getElementById('notif-list').innerHTML = NOTIFICATIONS.map(n => `
    <div class="notif-item"><div>${n.msg}</div><div class="notif-time">🕐 ${n.time}</div></div>`).join('');

  pendingBooking = null;
  closeModal();
  showToast(`🎫 Ticket #${newId} booked successfully!`);
}

// ─── TOAST ────────────────────────────────────────────────────────

function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    Object.assign(toast.style, {
      position: 'fixed', bottom: '32px', right: '32px',
      background: 'linear-gradient(135deg,#6c63ff,#22d3a5)',
      color: '#fff', padding: '14px 22px', borderRadius: '12px',
      fontFamily: 'Inter,sans-serif', fontSize: '14px', fontWeight: '600',
      boxShadow: '0 8px 32px rgba(108,99,255,0.45)',
      zIndex: '9999', transition: 'opacity 0.4s', opacity: '0',
      maxWidth: '320px', lineHeight: '1.5'
    });
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  setTimeout(() => toast.style.opacity = '1', 10);
  setTimeout(() => { toast.style.opacity = '0'; }, 3200);
}

// ─── ROUTES VIEW ─────────────────────────────────────────────────

const STATION_COORDS = {
  10: { x: 120, y: 280 },  // Chennai (south-west)
  20: { x: 270, y: 180 },  // Hyderabad
  30: { x: 160, y: 140 },  // Bangalore
  40: { x: 500, y:  60 },  // Delhi (north)
  50: { x: 750, y: 130 }   // Kolkata (east)
};

const TRAIN_COLORS = {
  1001: '#6c63ff',
  1002: '#22d3a5',
  1003: '#f59e0b',
  1004: '#ef4444',
  1005: '#e879f9'
};

function renderRouteView() {
  renderTrainPills();
  buildLegend();
  if (!activeRouteTrainId) {
    drawAllRoutes();
  }
}

function renderTrainPills() {
  const pills = document.getElementById('train-pills');
  pills.innerHTML = TRAINS.map(t =>
    `<button class="train-pill ${activeRouteTrainId === t.id ? 'active' : ''}"
       data-tid="${t.id}" style="border-color:${TRAIN_COLORS[t.id]}40">
      <span style="color:${TRAIN_COLORS[t.id]}">●</span> ${t.id}
    </button>`
  ).join('');

  pills.querySelectorAll('.train-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const tid = +pill.dataset.tid;
      activeRouteTrainId = activeRouteTrainId === tid ? null : tid;
      renderTrainPills();
      activeRouteTrainId ? drawSingleRoute(activeRouteTrainId) : drawAllRoutes();
      activeRouteTrainId ? renderRouteDetail(activeRouteTrainId) : clearRouteDetail();
    });
  });
}

function buildLegend() {
  document.getElementById('legend-stations').innerHTML =
    Object.values(STATIONS).map(s =>
      `<div class="legend-chip">
        <div class="legend-dot" style="background:#6c63ff"></div>
        ${s.name}
      </div>`
    ).join('');
}

function drawAllRoutes() {
  const svg = document.getElementById('route-svg');
  svg.innerHTML = '';

  // Draw connections for all trains
  const drawn = new Set();
  TIMING.forEach(t => {
    const stops = TIMING.filter(x => x.tid === t.tid && x.arr.startsWith('2024-11-20'))
                        .sort((a, b) => a.arr.localeCompare(b.arr));
    for (let i = 0; i < stops.length - 1; i++) {
      const key = `${stops[i].sid}-${stops[i+1].sid}`;
      if (drawn.has(key)) continue;
      drawn.add(key);
      drawLine(svg, stops[i].sid, stops[i+1].sid, TRAIN_COLORS[t.tid], 2, true);
    }
  });

  // Draw station nodes on top
  Object.values(STATIONS).forEach(s => drawStation(svg, s));
}

function drawSingleRoute(tid) {
  const svg = document.getElementById('route-svg');
  svg.innerHTML = '';
  const stops = TIMING.filter(t => t.tid === tid && t.arr.startsWith('2024-11-20'))
                      .sort((a, b) => a.arr.localeCompare(b.arr));

  // Dim others
  Object.values(STATIONS).forEach(s => drawStation(svg, s, '#2a2d4a'));
  drawLine(svg, 0, 0, '#fff', 0); // no-op

  // Draw route
  for (let i = 0; i < stops.length - 1; i++) {
    drawLine(svg, stops[i].sid, stops[i+1].sid, TRAIN_COLORS[tid], 3, true);
  }

  // Highlight visited stations
  stops.forEach((s, idx) => {
    drawStation(svg, STATIONS[s.sid], TRAIN_COLORS[tid],
      idx === 0 ? '●' : idx === stops.length - 1 ? '■' : `${idx}`);
  });
}

function drawLine(svg, sid1, sid2, color, width = 2, animated = false) {
  if (!sid1 || !sid2) return;
  const c1 = STATION_COORDS[sid1];
  const c2 = STATION_COORDS[sid2];
  if (!c1 || !c2) return;
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', c1.x); line.setAttribute('y1', c1.y);
  line.setAttribute('x2', c2.x); line.setAttribute('y2', c2.y);
  line.setAttribute('stroke', color);
  line.setAttribute('stroke-width', width);
  line.setAttribute('stroke-linecap', 'round');
  if (animated) {
    line.setAttribute('stroke-dasharray', '8 4');
    line.setAttribute('class', 'route-line');
  }
  svg.appendChild(line);
}

function drawStation(svg, station, color = '#6c63ff', label = '') {
  const { x, y } = STATION_COORDS[station.id];
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', 'station-node');

  // Glow
  const glow = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  glow.setAttribute('cx', x); glow.setAttribute('cy', y); glow.setAttribute('r', 18);
  glow.setAttribute('fill', color); glow.setAttribute('opacity', '0.12');
  g.appendChild(glow);

  // Main dot
  const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  dot.setAttribute('cx', x); dot.setAttribute('cy', y); dot.setAttribute('r', 10);
  dot.setAttribute('fill', color); dot.setAttribute('stroke', '#0d0f1a'); dot.setAttribute('stroke-width', '2');
  g.appendChild(dot);

  // City name
  const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  txt.setAttribute('x', x); txt.setAttribute('y', y + 26);
  txt.setAttribute('text-anchor', 'middle');
  txt.setAttribute('fill', '#f0f0fb');
  txt.setAttribute('font-size', '11');
  txt.setAttribute('font-family', 'Inter,sans-serif');
  txt.setAttribute('font-weight', '600');
  txt.textContent = station.city;
  g.appendChild(txt);

  const subTxt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  subTxt.setAttribute('x', x); subTxt.setAttribute('y', y + 38);
  subTxt.setAttribute('text-anchor', 'middle');
  subTxt.setAttribute('fill', '#5a6280');
  subTxt.setAttribute('font-size', '9');
  subTxt.setAttribute('font-family', 'Inter,sans-serif');
  subTxt.textContent = station.name;
  g.appendChild(subTxt);

  svg.appendChild(g);
}

function renderRouteDetail(tid) {
  const detail = document.getElementById('route-detail');
  const stops = TIMING.filter(t => t.tid === tid && t.arr.startsWith('2024-11-20'))
                      .sort((a, b) => a.arr.localeCompare(b.arr));
  const train = trainById(tid);

  detail.innerHTML = `
    <div style="margin-bottom:14px">
      <div style="font-size:15px;font-weight:700;color:var(--text-primary)">${train.name}</div>
      <div style="font-size:12px;color:var(--text-muted)">#${train.id} · ${train.type} · ${train.seats.toLocaleString()} seats</div>
    </div>
    ${stops.map((s, i) => `
    <div class="route-stop">
      <div class="stop-dot ${i === 0 ? 'first' : i === stops.length - 1 ? 'last' : ''}">
        ${i === 0 ? '▶' : i === stops.length - 1 ? '■' : i}
      </div>
      <div class="stop-info">
        <div class="stop-name">${STATIONS[s.sid].city}</div>
        <div class="stop-times">
          Arr: ${fmtTime(s.arr)}
          ${s.dep ? `· Dep: ${fmtTime(s.dep)}` : ' (terminus)'}
        </div>
      </div>
      <div class="stop-platform">Plat ${s.plat}</div>
    </div>`).join('')}
  `;
}

function clearRouteDetail() {
  document.getElementById('route-detail').innerHTML =
    '<p class="hint-text">Click a train above to see route details.</p>';
}

// ─── SCHEDULE VIEW ────────────────────────────────────────────────

function renderSchedule() {
  const stationFilter = +document.getElementById('sched-station').value || 'all';
  const trainFilter   = +document.getElementById('sched-train').value || 'all';

  let rows = [...TIMING].sort((a, b) => a.arr.localeCompare(b.arr));

  if (stationFilter !== 'all') rows = rows.filter(r => r.sid === stationFilter);
  if (trainFilter !== 'all')   rows = rows.filter(r => r.tid === trainFilter);

  const tbody = document.getElementById('schedule-tbody');

  // Statuses: simulate some delayed trains
  const delayedTrains = [1004];

  tbody.innerHTML = rows.map(r => {
    const train   = trainById(r.tid);
    const station = STATIONS[r.sid];
    const isDelayed = delayedTrains.includes(r.tid);
    return `
    <tr>
      <td><strong>${train.name}</strong><br><span style="font-size:11px;color:var(--text-muted)">#${train.id}</span></td>
      <td>${typeBadge(train.type)}</td>
      <td>${station.city}<br><span style="font-size:11px;color:var(--text-muted)">${station.name}</span></td>
      <td>${fmtTime(r.arr)}<br><span style="font-size:11px;color:var(--text-muted)">${fmtDate(r.arr)}</span></td>
      <td>${r.dep ? fmtTime(r.dep) : '—'}</td>
      <td><span style="font-weight:700;color:var(--green)">Plat ${r.plat}</span></td>
      <td><span class="badge ${isDelayed ? 'badge-delayed' : 'badge-on-time'}">${isDelayed ? '🔴 Delayed' : '🟢 On Time'}</span></td>
    </tr>`;
  }).join('');
}

document.getElementById('sched-station').addEventListener('change', renderSchedule);
document.getElementById('sched-train').addEventListener('change', renderSchedule);

// ─── SEAT AVAILABILITY VIEW ───────────────────────────────────────

function renderAvailability() {
  const trainFilter = document.getElementById('avail-train').value;
  const fromFilter  = document.getElementById('avail-from').value;
  const toFilter    = document.getElementById('avail-to').value;

  let rows = [...AVAILABILITY];
  if (trainFilter !== 'all') rows = rows.filter(r => r.tid === +trainFilter);
  if (fromFilter  !== 'all') rows = rows.filter(r => r.from === +fromFilter);
  if (toFilter    !== 'all') rows = rows.filter(r => r.to   === +toFilter);

  // Per-train gauge
  const gauges = {};
  TRAINS.forEach(t => {
    const tr = AVAILABILITY.filter(a => a.tid === t.id);
    const totalSeats = tr.reduce((s, a) => s + a.seats, 0);
    const maxSeats   = tr.length * 100;
    gauges[t.id] = { name: t.name, pct: maxSeats > 0 ? Math.round((totalSeats / maxSeats) * 100) : 0 };
  });

  document.getElementById('gauge-grid').innerHTML = Object.entries(gauges).map(([tid, g]) => {
    const cls = g.pct < 20 ? 'full' : g.pct < 40 ? 'low' : '';
    return `
    <div class="gauge-item">
      <div class="gauge-label">
        <span>${g.name}</span>
        <span>${g.pct}% free</span>
      </div>
      <div class="gauge-track">
        <div class="gauge-fill ${cls}" style="width:${g.pct}%"></div>
      </div>
    </div>`;
  }).join('');

  const tbody = document.getElementById('avail-tbody');
  tbody.innerHTML = rows.map(r => {
    const train = trainById(r.tid);
    const pct   = r.seats;
    const cls   = seatClass(r.seats, 100);
    const barCls = cls;
    return `
    <tr>
      <td><strong>${train.name}</strong><br><span style="font-size:11px;color:var(--text-muted)">#${train.id}</span></td>
      <td>${STATIONS[r.from]?.city || r.from}</td>
      <td>${STATIONS[r.to]?.city || r.to}</td>
      <td>
        <span style="font-size:16px;font-weight:800;color:${r.seats === 0 ? 'var(--red)' : r.seats < 20 ? 'var(--amber)' : 'var(--green)'}">
          ${r.seats}
        </span>
        <span style="font-size:11px;color:var(--text-muted)"> / 100</span>
      </td>
      <td>
        <div class="avail-bar">
          <div class="avail-bar-fill ${barCls}" style="width:${pct}%"></div>
        </div>
        <div style="font-size:11px;color:var(--text-muted);margin-top:4px">
          ${r.seats === 0 ? '⛔ Waitlist' : r.seats < 20 ? '⚠️ Almost full' : '✅ Available'}
        </div>
      </td>
    </tr>`;
  }).join('');
}

['avail-train', 'avail-from', 'avail-to'].forEach(id => {
  document.getElementById(id).addEventListener('change', renderAvailability);
});

// ─── TICKETS VIEW ─────────────────────────────────────────────────

function renderTickets() {
  const grid = document.getElementById('tickets-grid');

  if (!TICKETS.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <div class="empty-icon">🎫</div><p>No tickets booked yet.</p>
    </div>`;
    return;
  }

  grid.innerHTML = TICKETS.map(ticket => {
    const train     = trainById(ticket.trainId);
    const fromStn   = STATIONS[ticket.from];
    const toStn     = STATIONS[ticket.to];
    const trainName = train ? train.name : `Train #${ticket.trainId}`;
    const color     = TRAIN_COLORS[ticket.trainId] || '#6c63ff';

    // Barcode visual: random-ish thin bars
    const bars = Array.from({ length: 60 }, (_, i) =>
      `<rect x="${i * 4.5}" y="0" width="${Math.random() > 0.5 ? 2 : 1}" height="30" fill="${color}" opacity="${0.4 + Math.random() * 0.5}"/>`
    ).join('');

    return `
    <div class="ticket-card">
      <div class="ticket-top" style="border-top:4px solid ${color}">
        <div class="ticket-train-name">${trainName}</div>
        <div class="ticket-train-id">#${ticket.trainId} · Passenger: ${ticket.name}</div>
      </div>
      <div class="ticket-route">
        <div class="ticket-station">
          <div class="ticket-city">${fromStn?.city || ticket.from}</div>
          <div class="ticket-code">${fromStn?.name || ''}</div>
        </div>
        <div class="ticket-arrow">→</div>
        <div class="ticket-station" style="text-align:right">
          <div class="ticket-city">${toStn?.city || ticket.to}</div>
          <div class="ticket-code">${toStn?.name || ''}</div>
        </div>
      </div>
      <div class="ticket-barcode">
        <svg class="barcode-svg" viewBox="0 0 270 30" xmlns="http://www.w3.org/2000/svg">${bars}</svg>
      </div>
      <div class="ticket-footer">
        <div>
          <div class="ticket-id-label">Ticket ID</div>
          <div class="ticket-id">#${ticket.id}</div>
        </div>
        <button class="cancel-btn" data-ticketid="${ticket.id}">Cancel 🗑</button>
      </div>
    </div>`;
  }).join('');

  grid.querySelectorAll('.cancel-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tid = +btn.dataset.ticketid;
      if (!confirm(`Cancel ticket #${tid}?`)) return;
      TICKETS = TICKETS.filter(t => t.id !== tid);

      // Trigger notification
      NOTIFICATIONS.unshift({ msg: `Ticket #${tid} successfully cancelled.`, time: 'just now' });
      document.querySelector('.notif-count').textContent = NOTIFICATIONS.length;
      document.getElementById('notif-list').innerHTML = NOTIFICATIONS.map(n => `
        <div class="notif-item"><div>${n.msg}</div><div class="notif-time">🕐 ${n.time}</div></div>`).join('');

      renderTickets();
      showToast(`🗑 Ticket #${tid} cancelled.`);
    });
  });
}

// ─── INIT ─────────────────────────────────────────────────────────

// Pre-render schedule (hidden) so filters work
renderSchedule();
// Pre-render availability tables
renderAvailability();
// Default view is search – already visible
