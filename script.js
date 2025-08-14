let [hours, minutes, seconds, milliseconds] = [0, 0, 0, 0];
let timer = null;
let isRunning = false;
let isPaused = false;

const display = document.getElementById("display");
const startPauseBtn = document.getElementById("startPauseBtn");

function updateDisplay() {
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;

  display.innerHTML = `
    <span>${h}</span>:<span>${m}</span>:<span>${s}</span>:<span>${ms}</span>
  `;
}

function stopwatch() {
  milliseconds++;
  if (milliseconds === 100) {
    milliseconds = 0;
    seconds++;
  }
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }
  updateDisplay();
}

startPauseBtn.addEventListener("click", function () {
  if (!isRunning) {
    timer = setInterval(stopwatch, 10);
    startPauseBtn.textContent = "Pause";
    isRunning = true;
    isPaused = false;
  } else if (!isPaused) {
    clearInterval(timer);
    startPauseBtn.textContent = "Resume";
    isPaused = true;
  } else {
    timer = setInterval(stopwatch, 10);
    startPauseBtn.textContent = "Pause";
    isPaused = false;
  }
});

document.getElementById("resetBtn").addEventListener("click", function () {
  clearInterval(timer);
  [hours, minutes, seconds, milliseconds] = [0, 0, 0, 0];
  updateDisplay();
  startPauseBtn.textContent = "Start";
  isRunning = false;
  isPaused = false;
  document.getElementById("lapsList").innerHTML = "";
});

document.getElementById("lapBtn").addEventListener("click", function () {
  if (isRunning && !isPaused) {
    const lapTime = display.textContent;
    const li = document.createElement("li");
    li.textContent = `Lap: ${lapTime}`;
    document.getElementById("lapsList").appendChild(li);
  }
});

updateDisplay();