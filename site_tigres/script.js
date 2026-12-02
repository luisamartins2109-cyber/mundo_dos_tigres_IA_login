// Menu mobile acessível e alternância de alto contraste
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#menu-principal");
const navLinks = navigation.querySelectorAll("a");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.querySelector(".sr-only").textContent = isOpen
    ? "Abrir menu de navegação"
    : "Fechar menu de navegação";
  navigation.classList.toggle("is-open", !isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.querySelector(".sr-only").textContent = "Abrir menu de navegação";
  });
});

// Preferências de acessibilidade: alto contraste e tamanho de texto.
const contrastButton = document.querySelector(".contrast-toggle");
const decreaseButton = document.querySelector("#font-decrease");
const resetButton = document.querySelector("#font-reset");
const increaseButton = document.querySelector("#font-increase");
const sizeValue = document.querySelector("#font-size-value");
const root = document.documentElement;
const sizes = [75, 100, 125, 150, 175, 200];
let currentSize = 100;

function readPreference(key) {
  try { return localStorage.getItem(key); } catch (_) { return null; }
}
function savePreference(key, value) {
  try { localStorage.setItem(key, String(value)); } catch (_) {}
}
function setContrast(enabled) {
  document.body.classList.toggle("high-contrast", enabled);
  contrastButton.setAttribute("aria-pressed", String(enabled));
  savePreference("tigre-contraste", enabled);
}
function setTextSize(size) {
  currentSize = sizes.includes(size) ? size : 100;
  root.style.setProperty("--text-scale", currentSize / 100);
  root.dataset.textSize = String(currentSize);
  sizeValue.textContent = currentSize + "%";
  decreaseButton.setAttribute("aria-disabled", String(currentSize === sizes[0]));
  increaseButton.setAttribute("aria-disabled", String(currentSize === sizes[sizes.length - 1]));
  savePreference("tigre-texto", currentSize);
}
function changeTextSize(direction) {
  const next = sizes.indexOf(currentSize) + direction;
  if (next >= 0 && next < sizes.length) setTextSize(sizes[next]);
}
setContrast(readPreference("tigre-contraste") === "true");
setTextSize(Number(readPreference("tigre-texto")) || 100);
contrastButton.addEventListener("click", () => {
  setContrast(!document.body.classList.contains("high-contrast"));
});
decreaseButton.addEventListener("click", () => changeTextSize(-1));
increaseButton.addEventListener("click", () => changeTextSize(1));
resetButton.addEventListener("click", () => setTextSize(100));

// Mantém os destinos das âncoras abaixo do cabeçalho fixo.
const header = document.querySelector(".site-header");
function updateHeaderOffset() {
  root.style.setProperty("--header-offset", getComputedStyle(header).position === "sticky"
    ? (header.offsetHeight + 12) + "px" : "12px");
}
updateHeaderOffset();
window.addEventListener("resize", updateHeaderOffset);
if (typeof ResizeObserver !== "undefined") new ResizeObserver(updateHeaderOffset).observe(header);

document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && navigation.classList.contains('is-open')) { menuButton.click(); menuButton.focus(); }
});
