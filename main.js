let minutesLeft = 60;

const timerDisplay = document.getElementById("timerDisplay");

const interval = setInterval(() => {
  minutesLeft--;

  timerDisplay.textContent = `Залишилось: ${minutesLeft} хв`;

  if (minutesLeft === 30) {
    alert("Увага: залишилось менше половини часу (30 хв)!");
  }

  if (minutesLeft <= 0) {
    clearInterval(interval);
    timerDisplay.textContent = "Час вийшов!";
  }
}, 60000);


let millisecondsLeft = 30000; // 30 секунд

const countdown = document.getElementById("countdown");
const startButton = document.getElementById("startButton");

const inter = setInterval(() => {
  millisecondsLeft -= 10;

  countdown.textContent = (millisecondsLeft / 1000).toFixed(3) + " сек";

  if (millisecondsLeft <= 10000 && !countdown.classList.contains("animate")) {
    countdown.classList.add("animate");
  }

  if (millisecondsLeft <= 0) {
    clearInterval(interval);
    countdown.textContent = "Час вийшов!";
    startButton.disabled = false;
  }
}, 10);
