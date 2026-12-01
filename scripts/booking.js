/********* create variables *********/

let dailyRate = 35;
let dayCounter = 0;

let days = [
  document.getElementById("monday"),
  document.getElementById("tuesday"),
  document.getElementById("wednesday"),
  document.getElementById("thursday"),
  document.getElementById("friday"),
];

let costLabel = document.getElementById("calculated-cost");
let halfButton = document.getElementById("half");
let fullButton = document.getElementById("full");
let clearButton = document.getElementById("clear-button");

/********* colour change days of week *********/

days.forEach(function (day) {
  day.addEventListener("click", function () {
    if (day.classList.contains("clicked")) {
      day.classList.remove("clicked");
      dayCounter--;
    } else {
      day.classList.add("clicked");
      dayCounter++;
    }

    calculate();
  });
});

/********* clear days *********/

clearButton.addEventListener("click", function () {
  days.forEach(function (day) {
    day.classList.remove("clicked");
  });

  dayCounter = 0;
  calculate();
});

/********* change rate *********/

// Half-day rate
halfButton.addEventListener("click", function () {
  dailyRate = 20;

  halfButton.classList.add("clicked");
  fullButton.classList.remove("clicked");

  calculate();
});

// Full-day rate
fullButton.addEventListener("click", function () {
  dailyRate = 35;

  fullButton.classList.add("clicked");
  halfButton.classList.remove("clicked");

  calculate();
});

/********* calculate *********/

function calculate() {
  let totalCost = dayCounter * dailyRate;

  costLabel.innerHTML = totalCost;
}
