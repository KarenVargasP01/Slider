const slider = document.getElementById("slider");
const valor = document.getElementById("valor");

slider.addEventListener("input", () => {
  valor.textContent = slider.value;
});