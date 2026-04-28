const EVENTS = [
  {
    id: 1,
    title: 'AP Dhillon',
    date: '24 March',
    venue: 'Streets',
    price: 100,
    currency: '£',
    genre: 'pop',
    img: './images/ap.svg',
  },
  {
    id: 2,
    title: 'Karan Aujla',
    date: '24 March',
    venue: 'Streets',
    price: 100,
    currency: '£',
    genre: 'pop',
    img: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=600&q=80',
  },
  {
    id: 3,
    title: 'AP Dhillon',
    date: '24 March',
    venue: 'Streets',
    price: 100,
    currency: '£',
    genre: 'pop',
    img: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&q=80',
  },
  {
    id: 4,
    title: 'Justin Bieber',
    date: '24 March',
    venue: 'Streets',
    price: 100,
    currency: '£',
    genre: 'pop',
    img: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&q=80',
  },
  {
    id: 5,
    title: 'Mozart Symphony',
    date: '02 April',
    venue: 'Royal Hall',
    price: 80,
    currency: '£',
    genre: 'classical',
    img: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600&q=80',
  },
  {
    id: 6,
    title: 'La Traviata',
    date: '10 April',
    venue: 'Opera House',
    price: 120,
    currency: '£',
    genre: 'opera',
    img: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=600&q=80',
  },
  {
    id: 7,
    title: 'Beethoven Night',
    date: '15 April',
    venue: 'Barbican',
    price: 75,
    currency: '£',
    genre: 'classical',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
  },
  {
    id: 8,
    title: 'Don Giovanni',
    date: '20 April',
    venue: 'ENO',
    price: 110,
    currency: '£',
    genre: 'opera',
    img: 'https://images.unsplash.com/photo-1529306631494-88f217b51f68?w=600&q=80',
  },
];

/* State */
let activeFilter = 'all';
let currentCity  = 'London';

/* DOM refs */
const eventsGrid   = document.getElementById('eventsGrid');
const emptyState   = document.getElementById('emptyState');
const filterTabs   = document.getElementById('filterTabs');
const cityNameEl   = document.getElementById('cityName');
const locationText = document.getElementById('locationText');
const locationBtn  = document.getElementById('locationBtn');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');
const citySearch   = document.getElementById('citySearch');
const cityList     = document.getElementById('cityList');

/* Render helpers */
function buildCard(event, delay) {
  const card = document.createElement('article');
  card.className = 'event-card';
  card.style.animationDelay = `${delay}ms`;
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  card.dataset.id = event.id;

  card.innerHTML = `
    <div class="card-img-wrap">
      <img src="${event.img}" alt="${event.title} concert" loading="lazy" />
      <span class="card-badge">${capitalise(event.genre)}</span>
    </div>
    <div class="card-body">
      <h3 class="card-title">${event.title}</h3>
      <div class="card-meta">
        <span class="card-meta-item">
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <rect x="1" y="2.5" width="11" height="9.5" rx="1.5" stroke="#B3B3C6" stroke-width="1.3"/>
            <path d="M4.5 1v3M8.5 1v3M1 5.5h11" stroke="#B3B3C6" stroke-width="1.3" stroke-linecap="round"/>
          </svg>
          ${event.date}
        </span>
        <span class="card-meta-item">
          <svg width="12" height="13" viewBox="0 0 12 13" fill="none">
            <path d="M6 1C3.79 1 2 2.87 2 5.18 2 8.5 6 12 6 12s4-3.5 4-6.82C10 2.87 8.21 1 6 1z" stroke="#B3B3C6" stroke-width="1.3"/>
            <circle cx="6" cy="5.18" r="1.4" stroke="#B3B3C6" stroke-width="1.3"/>
          </svg>
          ${event.venue}
        </span>
      </div>
      <p class="card-price"><span>from</span>${event.currency}${event.price}</p>
    </div>
  `;

  // Navigate to detail page on click / Enter
  const go = () => {
    window.location.href = `event-detail.html?id=${event.id}`;
  };
  card.addEventListener('click', go);
  card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') go(); });

  return card;
}

function capitalise(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function renderGrid(filter = 'all') {
  const filtered = filter === 'all'
    ? EVENTS
    : EVENTS.filter(e => e.genre === filter);

  eventsGrid.innerHTML = '';

  if (!filtered.length) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  filtered.forEach((event, i) => {
    eventsGrid.appendChild(buildCard(event, i * 60));
  });
}

/* Filter tabs */
filterTabs.addEventListener('click', (e) => {
  const tab = e.target.closest('.filter-tab');
  if (!tab) return;

  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');

  activeFilter = tab.dataset.filter;
  renderGrid(activeFilter);
});

/* Location modal */
function openModal() {
  modalOverlay.classList.add('open');
  locationBtn.classList.add('open');
  citySearch.value = '';
  renderCities('');
  setTimeout(() => citySearch.focus(), 150);
}

function closeModal() {
  modalOverlay.classList.remove('open');
  locationBtn.classList.remove('open');
}

locationBtn.addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

function renderCities(query) {
  const cities = Array.from(cityList.querySelectorAll('li'));
  cities.forEach(li => {
    const match = li.dataset.city.toLowerCase().includes(query.toLowerCase());
    li.hidden = !match;
    li.classList.toggle('selected', li.dataset.city === currentCity);
  });
}

citySearch.addEventListener('input', (e) => renderCities(e.target.value));

cityList.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li || li.hidden) return;

  currentCity = li.dataset.city;
  locationText.textContent = currentCity;
  cityNameEl.textContent   = currentCity;

  renderCities('');
  closeModal();
});

/*Search integration (from shared navbar) */
const searchInput = document.getElementById('searchInput');
if (searchInput) {
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if (q) {
    searchInput.value = q;
    const matched = EVENTS.filter(e => e.title.toLowerCase().includes(q.toLowerCase()));
    eventsGrid.innerHTML = '';
    matched.forEach((event, i) => eventsGrid.appendChild(buildCard(event, i * 60)));
  }

  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) { renderGrid(activeFilter); return; }
    const results = EVENTS.filter(ev =>
      ev.title.toLowerCase().includes(q) || ev.venue.toLowerCase().includes(q)
    );
    eventsGrid.innerHTML = '';
    emptyState.hidden = !!results.length;
    results.forEach((event, i) => eventsGrid.appendChild(buildCard(event, i * 60)));
  });
}

renderGrid('all');