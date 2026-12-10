document.querySelector(".form-placeholder").addEventListener("submit", sendt);
function sendt(event) {
  event.preventDefault();
  document.querySelector(".tak").textContent = "Tak for dit spørgsmål. Vi vender tilbage hurtigst muligt.";
  document.querySelector(".form-placeholder").reset();
}
