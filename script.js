// Pomodoro Timer Logic
let timer;
let minutes = 25;
let seconds = 0;
let isPaused = false;
let enteredTime = 25;

function displayTime() {
  document.getElementById('timer').textContent = 
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function startTimer() {
  timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
  displayTime();
  if (!isPaused) {
    if (minutes === 0 && seconds === 0) {
      clearInterval(timer);
      alert('Pomodoro session finished! Take a break.');
      return;
    }
    if (seconds === 0) {
      if (minutes > 0) { minutes--; seconds = 59; }
    } else {
      seconds--;
    }
    displayTime();
  }
}

function togglePauseResume() {
  isPaused = !isPaused;
  const pauseBtn = document.getElementById('pauseBtn');
  if (isPaused) {
    clearInterval(timer);
    pauseBtn.textContent = 'Resume';
  } else {
    startTimer();
    pauseBtn.textContent = 'Pause';
  }
}

function restartTimer() {
  clearInterval(timer);
  minutes = enteredTime;
  seconds = 0;
  isPaused = false;
  displayTime();
  document.getElementById('pauseBtn').textContent = 'Pause';
  startTimer();
}

function chooseTime() {
  let newTime = parseInt(prompt('Set Pomodoro session (minutes)?', enteredTime));
  if (isNaN(newTime) || newTime <= 0) newTime = 25;
  enteredTime = newTime;
  minutes = newTime;
  seconds = 0;
  isPaused = false;
  displayTime();
  clearInterval(timer);
  document.getElementById('pauseBtn').textContent = 'Pause';
  startTimer();
}

displayTime();
startTimer();

// Youtube Player logic — switch YouTube embed
function switchVideo() {
  const url = document.getElementById("musicSelect").value;
  document.getElementById("youtubePlayer").src = url + "?autoplay=1";
}

// Task List logic
function addTask() {
  const date = document.getElementById('todoDate').value;
  const text = document.getElementById('taskInput').value.trim();
  if (!text) return;
  const list = document.getElementById('taskList');
  const li = document.createElement('li');
  li.textContent = (date ? `[${date}] ` : "") + text;
  list.appendChild(li);
  document.getElementById('taskInput').value = "";
}

// Motivational Lines Logic
let motivationalLines = [
  "Success is the sum of small efforts, repeated day in and day out.",
  "You don't have to be great to start, but you have to start to be great.",
  "Stay consistent. Much progress is lost for lack of persistence.",
  "You control the next minute. Make it count and keep building.",
  "Tech greatness comes from calm focus, not hustle. Breathe, and begin.",
];
let quoteIndex = 0;

function showQuote(idx) {
  document.getElementById("motivationalText").textContent = motivationalLines[idx];
}
function nextQuote() {
  quoteIndex = (quoteIndex + 1) % motivationalLines.length;
  showQuote(quoteIndex);
}
function prevQuote() {
  quoteIndex = (quoteIndex - 1 + motivationalLines.length) % motivationalLines.length;
  showQuote(quoteIndex);
}
showQuote(quoteIndex);
