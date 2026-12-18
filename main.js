const pkg = document.getElementById("packageSelect");
const priceOut = document.getElementById("priceOutput");
pkg.addEventListener("change", () => {
  priceOut.textContent = "السعر التقريبي: " + pkg.value + "$";
});
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusEl.textContent = "تم استلام رسالتك بنجاح (تجريبي).";
  form.reset();
});