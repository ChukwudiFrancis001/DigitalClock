const hourElement = document.getElementById("hour");
const minutesElement = document.getElementById("minutes");
const secondElement = document.getElementById("second");
const ampmElement = document.getElementById("ampm");
const monthElement = document.getElementById("month");
const dayElement = document.getElementById("day");
const yearElement = document.getElementById("year");

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const month = now.getMonth() + 1; // Months are zero-based
  const day = now.getDate();
  const year = now.getFullYear();

  const isAM = hours < 12;
  ampmElement.textContent = isAM ? "AM" : "PM";

  // Convert to 12-hour format
  hours = hours % 12 || 12;

  hourElement.textContent = String(hours).padStart(2, "0");
  minutesElement.textContent = String(minutes).padStart(2, "0");
  secondElement.textContent = String(seconds).padStart(2, "0");
  monthElement.textContent = String(month).padStart(2, "0");
  dayElement.textContent = String(day).padStart(2, "0");
  yearElement.textContent = String(year).padStart(4, "0");
}

// Update the clock every second
setInterval(updateClock, 1000);
