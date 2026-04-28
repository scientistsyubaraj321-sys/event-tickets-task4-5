const SEAT_CONFIG = {
  premium: {
    total: 18,
    booked: [3, 5],        // seat numbers that are already taken
  },
  standard: {
    total: 50,
    booked: [26, 32, 34, 36, 45],
  },
  basic: {
    total: 60,
    booked: [3, 43, 45, 48, 51, 55],
  },
};

/* ── State ── */
const selectedSeats = new Map(); // key: "section-seatNum", value: display label

/* ── DOM refs ── */
const premiumGrid         = document.getElementById('premiumGrid');
const standardGrid        = document.getElementById('standardGrid');
const basicGrid           = document.getElementById('basicGrid');
const bookingBar          = document.getElementById('bookingBar');
const confirmBtn          = document.getElementById('confirmBtn');
const selectedSeatsDisplay = document.getElementById('selectedSeatsDisplay');

/* ── Build a seat grid ── */
function buildSeatGrid(container, sectionKey, config) {
  container.innerHTML = '';

  for (let i = 1; i <= config.total; i++) {
    const btn = document.createElement('button');
    btn.className = 'seat';
    btn.textContent = i;
    btn.dataset.seat    = i;
    btn.dataset.section = sectionKey;

    const uid = `${sectionKey}-${i}`;

    if (config.booked.includes(i)) {
      btn.classList.add('booked');
      btn.setAttribute('aria-label', `Seat ${i} – already booked`);
      btn.setAttribute('disabled', '');
    } else {
      btn.setAttribute('aria-label', `Seat ${i} – available`);
      btn.addEventListener('click', () => toggleSeat(btn, uid, i, sectionKey));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleSeat(btn, uid, i, sectionKey);
        }
      });
    }

    container.appendChild(btn);
  }
}

/* ── Toggle seat selection ── */
function toggleSeat(btn, uid, seatNum, section) {
  if (selectedSeats.has(uid)) {
    selectedSeats.delete(uid);
    btn.classList.remove('selected');
    btn.setAttribute('aria-label', `Seat ${seatNum} – available`);
  } else {
    selectedSeats.set(uid, `${capitalise(section)} #${seatNum}`);
    btn.classList.add('selected');
    btn.setAttribute('aria-label', `Seat ${seatNum} – selected`);
  }

  updateBookingBar();
}

/* ── Update the sticky bar ── */
function updateBookingBar() {
  const count = selectedSeats.size;

  if (count === 0) {
    bookingBar.classList.remove('visible');
    selectedSeatsDisplay.textContent = 'None';
    confirmBtn.disabled = true;
  } else {
    bookingBar.classList.add('visible');
    const labels = Array.from(selectedSeats.values());
    // Show max 4 labels then "+N more"
    const display = labels.length > 4
      ? labels.slice(0, 4).join(', ') + ` +${labels.length - 4} more`
      : labels.join(', ');
    selectedSeatsDisplay.textContent = display;
    confirmBtn.disabled = false;
  }
}

/* ── Confirm booking ── */
confirmBtn.addEventListener('click', () => {
  const seats = Array.from(selectedSeats.keys());

  // Mark them as booked visually
  seats.forEach(uid => {
    const [section, num] = uid.split('-');
    const grid = document.getElementById(`${section}Grid`);
    const btn  = grid.querySelector(`[data-seat="${num}"]`);
    if (btn) {
      btn.classList.remove('selected');
      btn.classList.add('booked');
      btn.disabled = true;
      btn.setAttribute('aria-label', `Seat ${num} – already booked`);
    }
  });

  // Clear selection
  selectedSeats.clear();
  updateBookingBar();

  // Show toast
  showToast(`🎉 Booking confirmed for ${seats.length} seat${seats.length > 1 ? 's' : ''}!`);
});

/* ── Toast helper ── */
function showToast(msg) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ── Utility ── */
function capitalise(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* ── Init ── */
buildSeatGrid(premiumGrid,  'premium',  SEAT_CONFIG.premium);
buildSeatGrid(standardGrid, 'standard', SEAT_CONFIG.standard);
buildSeatGrid(basicGrid,    'basic',    SEAT_CONFIG.basic);