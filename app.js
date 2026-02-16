const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");

const redSec = document.getElementById("redSec");
const yellowSec = document.getElementById("yellowSec");
const greenSec = document.getElementById("greenSec");

// hammasini o‘chirish
function resetAll() {
  red.style.backgroundColor = "gray";
  yellow.style.backgroundColor = "gray";
  green.style.backgroundColor = "gray";

  redSec.textContent = "";
  yellowSec.textContent = "";
  greenSec.textContent = "";
}

// 🔴 QIZIL (ichida sariq yonadi)
function redLight() {
  resetAll();

  let time = 12;
  red.style.backgroundColor = "red";
  redSec.textContent = time;

  const timer = setInterval(() => {
    time--;
    redSec.textContent = time;

    // 🟡 4 bo‘lganda sariq yonadi
    if (time === 4) {
      yellow.style.backgroundColor = "yellow";
    //   yellowSec.textContent = time;
    }

    // 🟢 0 bo‘lganda yashilga o‘tadi
    if (time === 0) {
      clearInterval(timer);
      greenLight();
    }
  }, 1000);
}

// 🟢 YASHIL
function greenLight() {
  resetAll();

  let time = 10;
  green.style.backgroundColor = "green";
  greenSec.textContent = time;

  const timer = setInterval(() => {
    time--;
    greenSec.textContent = time;

    if (time === 0) {
      clearInterval(timer);
      redLight(); // qaytadan qizil
    }
  }, 1000);
}

// START
redLight();
