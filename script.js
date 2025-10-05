let hours = 0, minutes = 0, seconds = 0, milliseconds = 0;
let timer = null;
let isRunning = false;

// Display element references
const display = document.getElementById('display');
const lapsContainer = document.getElementById('laps');

// Update displayed time
function updateDisplay() {
  const formattedTime = 
    `${hours.toString().padStart(2, '0')}:` +
    `${minutes.toString().padStart(2, '0')}:` +
    `${seconds.toString().padStart(2, '0')}.` +
    `${milliseconds.toString().padStart(3, '0')}`;
  display.textContent = formattedTime;
}

// Start timer
function startTimer() {
  if (!isRunning) {
    isRunning = true;
    timer = setInterval(() => {
      milliseconds += 10;
      if (milliseconds === 1000) {
        milliseconds = 0;
        seconds++;
        if (seconds === 60) {
          seconds = 0;
          minutes++;
          if (minutes === 60) {
            minutes = 0;
            hours++;
          }
        }
      }
      updateDisplay();
    }, 10);
  }
}

// Stop timer
function stopTimer() {
  clearInterval(timer);
  isRunning = false;
}

// Reset timer
function resetTimer() {
  clearInterval(timer);
  hours = 0; minutes = 0; seconds = 0; milliseconds = 0;
  isRunning = false;
  updateDisplay();
  lapsContainer.innerHTML = ''; // clear laps
}

// Record a lap
function addLap() {
  if (isRunning) {
    const li = document.createElement('li');
    li.textContent = display.textContent;
    lapsContainer.appendChild(li);
  }
}

// Theme toggle
const themeBtn = document.getElementById('themeToggle');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  document.body.classList.toggle('dark');
  themeBtn.textContent = 
    document.body.classList.contains('light') 
      ? '🌙 Dark Mode' 
      : '☀️ Light Mode';
});

// Event listeners
document.getElementById('start').addEventListener('click', startTimer);
document.getElementById('stop').addEventListener('click', stopTimer);
document.getElementById('reset').addEventListener('click', resetTimer);
document.getElementById('lap').addEventListener('click', addLap);

// Initialize display
updateDisplay();
