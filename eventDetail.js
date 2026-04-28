const EVENT_SHOWS = [
  {
    id: 1,
    venue: 'Royal Albert Hall – Concert Hall, London, England, UK',
    date: 'Mar 06 – 2025',
    time: '20:00 Pm',
    popular: true,
  },
  {
    id: 2,
    venue: 'Royal Albert Hall – Concert Hall, London, England, UK',
    date: 'Mar 06 – 2025',
    time: '20:00 Pm',
    popular: true,
  },
  {
    id: 3,
    venue: 'Royal Albert Hall – Concert Hall, London, England, UK',
    date: 'Mar 06 – 2025',
    time: '20:00 Pm',
    popular: false,
  },
];

function renderEvents(shows) {
  const list = document.getElementById('eventList');
  list.innerHTML = '';

  shows.forEach((show, i) => {
    const card = document.createElement('div');
    card.className = 'event-card-detail';
    card.style.animationDelay = `${i * 80}ms`;
    card.style.cursor = "pointer";

    card.innerHTML = `
    <a href="booking.html">
      <div class="card-top">
        <div class="card-venue-row">
          <svg class="card-venue-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 1.5C5.51 1.5 3.5 3.51 3.5 6c0 3.75 4.5 8.5 4.5 8.5s4.5-4.75 4.5-8.5c0-2.49-2.01-4.5-4.5-4.5z" stroke="#7C5CFF" stroke-width="1.4"/>
            <circle cx="8" cy="6" r="1.5" stroke="#7C5CFF" stroke-width="1.4"/>
          </svg>
          <span class="card-venue-name">${show.venue}</span>
        </div>
        <div class="card-actions">
          <button class="bookmark-btn" data-id="${show.id}" aria-label="Save event">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 2h8a1 1 0 011 1v10.5l-5-3-5 3V3a1 1 0 011-1z" stroke="#B3B3C6" stroke-width="1.4" stroke-linejoin="round" class="bookmark-path"/>
            </svg>
          </button>
          <a href="booking.html" class="get-ticket-btn">Get Tickets</a>
        </div>
      </div>
      <div class="card-bottom">
        <div class="card-meta-group">
          <span class="card-meta-item">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <rect x="1" y="2" width="11" height="10" rx="1.5" stroke="#B3B3C6" stroke-width="1.2"/>
              <path d="M4 1v2M9 1v2M1 5h11" stroke="#B3B3C6" stroke-width="1.2" stroke-linecap="round"/>
            </svg>
            ${show.date}
          </span>
          <span class="card-meta-item">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <circle cx="6.5" cy="6.5" r="5" stroke="#B3B3C6" stroke-width="1.2"/>
              <path d="M6.5 4v3l2 1.5" stroke="#B3B3C6" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            ${show.time}
          </span>
        </div>
        ${show.popular ? '<span class="popular-badge">Popular</span>' : ''}
      </div>
      </a>
    `;

    list.appendChild(card);
  });
}

/* Bookmark toggle */
document.getElementById('eventList').addEventListener('click', (e) => {
  const btn = e.target.closest('.bookmark-btn');
  if (!btn) return;
  const isSaved = btn.classList.toggle('saved');
  const path = btn.querySelector('.bookmark-path');
  if (path) {
    path.setAttribute('stroke', isSaved ? '#7C5CFF' : '#B3B3C6');
    path.setAttribute('fill',   isSaved ? 'rgba(124,92,255,0.15)' : 'none');
  }
  btn.setAttribute('aria-label', isSaved ? 'Remove saved event' : 'Save event');
});

/* Location dropdown */
const locationDrop  = document.getElementById('locationDrop');
const locationLabel = document.getElementById('locationLabel');
const dropdownMenu  = document.getElementById('dropdownMenu');

function positionDropdown() {
  const rect = locationDrop.getBoundingClientRect();
  dropdownMenu.style.top  = `${rect.bottom + 6}px`;
  dropdownMenu.style.left = `${rect.left}px`;
}

locationDrop.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = dropdownMenu.classList.toggle('open');
  if (isOpen) positionDropdown();
});

document.addEventListener('click', () => dropdownMenu.classList.remove('open'));
window.addEventListener('resize', () => {
  if (dropdownMenu.classList.contains('open')) positionDropdown();
});

dropdownMenu.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;

  document.querySelectorAll('.dropdown-list li').forEach(i => i.classList.remove('active'));
  li.classList.add('active');

  locationLabel.textContent = li.dataset.location;
  dropdownMenu.classList.remove('open');
});

/* Hamburger menu */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  }
});

/* Init */
renderEvents(EVENT_SHOWS);