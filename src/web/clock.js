const timeElement = document.querySelector("#_time");

function updateTimeElement() {
  /** @type {Date} */
  const now = new Date()
  timeElement.textContent = `${now.getHours()}:${now.getMinutes()}`;
  requestAnimationFrame(updateTimeElement);
}

requestAnimationFrame(updateTimeElement);