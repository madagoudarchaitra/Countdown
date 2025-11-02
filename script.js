const countdownForm = document.getElementById("countdownForm");
const countdownEl = document.getElementById("countdown");
const countdownTitleEl = document.getElementById("countdownTitle");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const resetBtn = document.getElementById("reset");

let countdownTitle = "";
let countdownDate = "";
let countdownValue = new Date();
let countdownActive;

// Handle form submit
countdownForm.addEventListener("submit", (e) => {
  e.preventDefault();
  countdownTitle = document.getElementById("title").value;
  countdownDate = document.getElementById("date").value;

  if (countdownDate === "") {
    alert("Please select a valid date!");
    return;
  }

  countdownValue = new Date(countdownDate).getTime();
  updateCountdownUI();
});

// Update countdown every second
function updateCountdownUI() {
  countdownForm.classList.add("hidden");
  countdownEl.classList.remove("hidden");
  countdownTitleEl.textContent = countdownTitle;

  countdownActive = setInterval(() => {
    const now = new Date().getTime();
    const distance = countdownValue - now;

    if (distance < 0) {
      clearInterval(countdownActive);
      countdownTitleEl.textContent = `${countdownTitle} has ended! 🎉`;
      document.querySelector(".time-box").style.display = "none";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = days.toString().padStart(2, "0");
    hoursEl.textContent = hours.toString().padStart(2, "0");
    minutesEl.textContent = minutes.toString().padStart(2, "0");
    secondsEl.textContent = seconds.toString().padStart(2, "0");
  }, 1000);
}

// Reset countdown
resetBtn.addEventListener("click", () => {
  clearInterval(countdownActive);
  countdownEl.classList.add("hidden");
  countdownForm.classList.remove("hidden");
  document.querySelector(".time-box").style.display = "flex";
  countdownForm.reset();
});
