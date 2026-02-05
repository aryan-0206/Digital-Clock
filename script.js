const hh = document.getElementById('hh');
const mm = document.getElementById('mm');
const ss = document.getElementById('ss');

const h_dot = document.querySelector('.h_dot');
const m_dot = document.querySelector('.m_dot');
const s_dot = document.querySelector('.s_dot');

const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const ampmEl = document.getElementById('ampm');

function pad2(n) {
  return n < 10 ? '0' + n : '' + n;
}

function updateClock() {
  // Update date bar text
  const dateBar = document.getElementById('dateText');
  if (dateBar) {
    const now = new Date();
    const dayName = now.toLocaleDateString(undefined, { weekday: 'long' });
    const dateStr = now.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    const year = now.getFullYear();
    dateBar.textContent = `${dateStr}, ${dayName}, ${year}`;
  }

  const date = new Date();
  const hours24 = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  let hours12 = hours24 % 12;
  if (hours12 === 0) hours12 = 12;

  // Text display
  hoursEl.textContent = pad2(hours12);
  minutesEl.textContent = pad2(minutes);
  secondsEl.textContent = pad2(seconds);
  ampmEl.textContent = ampm;

  // Circular progress (stroke-dashoffset)
  // 440 is the circumference used in CSS (approx 2 * PI * r with r ~= 70 and transform offset)
  hh.style.strokeDashoffset = 440 - (440 * hours12) / 12;
  mm.style.strokeDashoffset = 440 - (440 * minutes) / 60;
  ss.style.strokeDashoffset = 440 - (440 * seconds) / 60;

  // Smooth rotation for the dots
  const hourDeg = (hours24 % 12) * 30 + minutes * 0.5; // 30 deg per hour + 0.5 per minute
  const minDeg = minutes * 6; // 6 deg per minute
  const secDeg = seconds * 6; // 6 deg per second

  h_dot.style.transform = `rotate(${hourDeg}deg)`;
  m_dot.style.transform = `rotate(${minDeg}deg)`;
  s_dot.style.transform = `rotate(${secDeg}deg)`;
}

// Initial render + interval
updateClock();
setInterval(updateClock, 1000);
