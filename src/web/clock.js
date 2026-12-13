const timeElement = document.querySelector("#_time");

function updateTimeElement() {
  /** @type {Date} */
  const now = new Date()
  timeElement.textContent = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  requestAnimationFrame(updateTimeElement);
}

requestAnimationFrame(updateTimeElement);