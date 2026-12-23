// Booking form: checks the fields in the browser and confirms. Nothing is sent anywhere (demo site).
const form = document.getElementById('booking');
const msg = form.querySelector('.msg');
const date = form.elements.date;
// Local date (not UTC), so after midnight in Nairobi "today" is already the new day.
const now = new Date();
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
date.min = today;

// Kenyan mobile numbers: 07xx or 01xx (10 digits), or +254 followed by 9 digits.
function validKenyanPhone(v) {
  const s = v.replace(/[\s-]/g, '');
  return /^0[17]\d{8}$/.test(s) || /^\+254[17]\d{8}$/.test(s);
}

function check() {
  const f = form.elements;
  const errors = [];
  const mark = (el, bad, text) => { el.setAttribute('aria-invalid', bad); if (bad) errors.push([el, text]); };
  mark(f.name, f.name.value.trim().length < 2, 'Add your name.');
  mark(f.phone, !validKenyanPhone(f.phone.value), 'Use a Kenyan number like 0712 345 678.');
  mark(f.date, !f.date.value || f.date.value < today, 'Pick today or a later date.');
  mark(f.time, !f.time.value || f.time.value < '07:00' || f.time.value > '19:00', 'We take bookings from 7:00 to 19:00.');
  const g = Number(f.guests.value);
  mark(f.guests, !(g >= 1 && g <= 8), 'Book for 1 to 8 guests. Call us for bigger groups.');
  return errors;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const errors = check();
  if (errors.length) {
    msg.className = 'msg err';
    msg.textContent = errors[0][1];
    errors[0][0].focus();
    return;
  }
  const f = form.elements;
  msg.className = 'msg ok';
  msg.textContent = `Table booked for ${f.guests.value} on ${f.date.value} at ${f.time.value}. See you, ${f.name.value.trim()}.`;
  form.querySelector('button').textContent = 'Booked';
});
