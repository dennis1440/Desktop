const INCREASE_BTN = document.getElementById("increase-btn");
const DECREASE_BTN = document.getElementById("decrease-btn");
const NUMBER_COUNTER = document.getElementById("number-counter");
const CURRENT_DATE = document.getElementById("current");

let count = 0;
function handleIncreaseCounter() {
  if (count === 10) {
    return alert("We've reached maximum capacity");
  }
  count = count + 1;
  NUMBER_COUNTER.innerText = count;
}

function handleDecreaseCounter() {
  count = count - 1;
  NUMBER_COUNTER.innerText = count;
}

INCREASE_BTN.addEventListener("click", handleIncreaseCounter);
DECREASE_BTN, addEventListener("click", handleDecreaseCounter);

const date = new Date();

document.addEventListener("DOMContentLoaded", () => {
  CURRENT_DATE.innerText = date;
});

console.log(date);
console.log(date.getFullYear());
console.log("Day of the week", date.getDate);
console.log("Date of the month", date.getDate);
console.log("current month", date.getmonth);
