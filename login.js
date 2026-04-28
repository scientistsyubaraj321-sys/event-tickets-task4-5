const COUNTRIES = [
  { name: "United Kingdom",   code: "gb", dial: "+44" },
];

const loginForm       = document.getElementById('loginForm');
const phoneInput      = document.getElementById('phone');
const passwordInput   = document.getElementById('password');
const phoneError      = document.getElementById('phoneError');
const passwordError   = document.getElementById('passwordError');
const submitBtn       = document.getElementById('submitBtn');
const btnText         = submitBtn.querySelector('.btn-text');
const btnLoader       = document.getElementById('btnLoader');

const eyeBtn          = document.getElementById('eyeBtn');
const eyeOpen         = document.getElementById('eyeOpen');
const eyeClosed       = document.getElementById('eyeClosed');

const countryBtn      = document.getElementById('countryBtn');
const flagImg         = document.getElementById('flagImg');
const dialCodeEl      = document.getElementById('dialCode');
const countryDropdown = document.getElementById('countryDropdown');
const countrySearch   = document.getElementById('countrySearch');
const countryList     = document.getElementById('countryList');

/* ── State ── */
let selectedCountry = COUNTRIES[0]; // default: UK

function renderCountryList(filter = '') {
  countryList.innerHTML = '';
  const filtered = COUNTRIES.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase()) ||
    c.dial.includes(filter)
  );

  if (!filtered.length) {
    const li = document.createElement('li');
    li.className = 'no-results';
    li.textContent = 'No countries found';
    countryList.appendChild(li);
    return;
  }

  filtered.forEach(country => {
    const li = document.createElement('li');
    li.dataset.code = country.code;

    li.innerHTML = `
      <img src="https://flagcdn.com/w40/${country.code}.png" alt="${country.name} flag" />
      <span class="country-name">${country.name}</span>
      <span class="dial">${country.dial}</span>
    `;

    if (country.code === selectedCountry.code) {
      li.classList.add('active');
    }

    li.addEventListener('click', () => selectCountry(country));
    countryList.appendChild(li);
  });
}

function selectCountry(country) {
  selectedCountry = country;
  flagImg.src = `https://flagcdn.com/w40/${country.code}.png`;
  flagImg.alt = `${country.name} flag`;
  dialCodeEl.textContent = country.dial;
  closeDropdown();
  phoneInput.focus();
}

function openDropdown() {
  countryDropdown.classList.add('open');
  countryBtn.setAttribute('aria-expanded', 'true');

  // Position dropdown below the country button
  const rect = countryBtn.getBoundingClientRect();
  countryDropdown.style.top  = `${rect.bottom + window.scrollY + 6}px`;
  countryDropdown.style.left = `${rect.left + window.scrollX}px`;
  countryDropdown.style.width = `${Math.max(260, rect.width)}px`;

  countrySearch.value = '';
  renderCountryList('');
  setTimeout(() => countrySearch.focus(), 100);
}

function closeDropdown() {
  countryDropdown.classList.remove('open');
  countryBtn.setAttribute('aria-expanded', 'false');
}

countryBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  countryDropdown.classList.contains('open') ? closeDropdown() : openDropdown();
});

countrySearch.addEventListener('input', (e) => {
  renderCountryList(e.target.value);
});

// Close on outside click
document.addEventListener('click', (e) => {
  if (!countryDropdown.contains(e.target) && e.target !== countryBtn) {
    closeDropdown();
  }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDropdown();
});

// Reposition on scroll/resize
window.addEventListener('resize', () => {
  if (countryDropdown.classList.contains('open')) openDropdown();
});

/* PASSWORD VISIBILITY TOGGLE */

eyeBtn.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';

  eyeOpen.style.display   = isPassword ? 'none'  : 'block';
  eyeClosed.style.display = isPassword ? 'block' : 'none';

  eyeBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
});

/* FORM VALIDATION */

function setError(el, msg) {
  el.textContent = msg;
}

function clearError(el) {
  el.textContent = '';
}

function validatePhone() {
  const val = phoneInput.value.trim();
  if (!val) {
    setError(phoneError, 'Phone number is required.');
    phoneInput.classList.add('error');
    return false;
  }
  if (!/^\d{6,15}$/.test(val)) {
    setError(phoneError, 'Enter a valid phone number (digits only, 6–15 chars).');
    phoneInput.classList.add('error');
    return false;
  }
  clearError(phoneError);
  phoneInput.classList.remove('error');
  return true;
}

function validatePassword() {
  const val = passwordInput.value;
  if (!val) {
    setError(passwordError, 'Password is required.');
    passwordInput.classList.add('error');
    return false;
  }
  if (val.length < 6) {
    setError(passwordError, 'Password must be at least 6 characters.');
    passwordInput.classList.add('error');
    return false;
  }
  clearError(passwordError);
  passwordInput.classList.remove('error');
  return true;
}

phoneInput.addEventListener('input', () => {
  if (phoneError.textContent) validatePhone();
});

passwordInput.addEventListener('input', () => {
  if (passwordError.textContent) validatePassword();
});

/* FORM SUBMISSION*/

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const phoneOk    = validatePhone();
  const passwordOk = validatePassword();

  if (!phoneOk || !passwordOk) return;

  // Show loading state
  btnText.hidden   = true;
  btnLoader.hidden = false;
  submitBtn.disabled = true;

  // Simulate an API call (replace with real fetch when backend is ready)
  await new Promise(resolve => setTimeout(resolve, 1500));

  // ── SUCCESS ──
  // For now, navigate to the events page on success
  // Replace this with real authentication logic / session handling
  window.location.href = 'events.html';

  // ── If login fails, restore button state like this: ──
  // btnText.hidden   = false;
  // btnLoader.hidden = true;
  // submitBtn.disabled = false;
  // setError(passwordError, 'Incorrect phone number or password.');
});

/* ════════════════════════════════════
   INIT
   ════════════════════════════════════ */
renderCountryList();