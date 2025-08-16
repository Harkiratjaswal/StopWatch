let milliSeconds = document.getElementById("milli");
let seconds = document.getElementById("sec");
let minutes = document.getElementById("min");
let hours = document.getElementById("hr");

let lapBtn = document.getElementById("lapBtn");
let lapList = document.getElementById("lapList");

let lap_box = document.getElementById('laps')
lap_box.style.display = "none"

let startBtn = document.getElementById("startBtn");
startBtn.addEventListener("click", start);

function printLap() {
  if (milliSeconds.innerHTML == "00" && seconds.innerHTML == "00") {
    alert("Please start the stopWatch first !");
    return;
  }
  let nowSec = seconds;
  let nowMin = minutes;
  let nowHr = hours;
  let nowMilli = milliSeconds;

  let str =
    nowHr.innerText +
    ":" +
    nowMin.innerText +
    ":" +
    nowSec.innerText +
    ":" +
    nowMilli.innerText;

  let item = document.createElement("li");
  item.innerHTML = str;

  lap_box.style.display = "block"

  lapList.appendChild(item);
}
lapBtn.addEventListener("click", printLap);

let milli = 0;
let sec = 0;
let min = 0;
let hr = 0;

let timer = false;

function start() {
  if (startBtn.innerHTML === "Stop") {
    lapBtn.innerHTML = "Reset";
    if (lapBtn.innerHTML === "Reset") {
      lapBtn.addEventListener("click", () => {
        reset();
      });
    }
    stop();
    startBtn.innerHTML = "Start";
    return;
  }

  timer = true;
  myFunc();

  startBtn.innerHTML = "Stop";
}

function stop() {
  timer = false;
}

function reset() {
  location.reload();
}

function myFunc() {
  if (timer == true) {
    milli += 1;
    if (milli == 100) {
      sec += 1;
      milli = 0;
    }
    if (sec == 60) {
      min += 1;
      sec = 0;
    }
    if (min == 60) {
      hr += 1;
      min = 0;
    }

    let getSec = sec;
    let getMin = min;
    let getHr = hr;

    if (sec < 10) {
      getSec = "0" + sec;
    }
    if (min < 10) {
      getMin = "0" + min;
    }
    if (hr < 10) {
      getHr = "0" + hr;
    }

    setTimeout(myFunc, 10);
    document.getElementById("milli").innerHTML = milli;
    document.getElementById("sec").innerHTML = getSec;
    document.getElementById("min").innerHTML = getMin;
    document.getElementById("hr").innerHTML = getHr;
  }
}
