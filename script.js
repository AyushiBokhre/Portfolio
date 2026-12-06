// 1. Dark / light mode toggle
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  toggle.textContent = theme === "dark" ? "☀️" : "🌙";
  toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(saved || (prefersDark ? "dark" : "light"));

toggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// 2. Typing effect (edit the words in this list)
const words = ["student", "developer", "designer", "problem solver"];
const typed = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion) {
  typed.textContent = words[0];
} else {
  let w = 0, c = 0, deleting = false;
  (function tick() {
    const word = words[w];
    typed.textContent = word.slice(0, c);
    let delay = deleting ? 50 : 90;
    if (!deleting && c === word.length) { deleting = true; delay = 1400; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 400; }
    else { c += deleting ? -1 : 1; }
    setTimeout(tick, delay);
  })();
}

// 3. Project filters
const chips = document.querySelectorAll(".chip");
const projects = document.querySelectorAll(".proj");

chips.forEach(chip => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    chips.forEach(c => c.setAttribute("aria-pressed", String(c === chip)));
    projects.forEach(p => { p.hidden = filter !== "all" && p.dataset.cat !== filter; });
  });
});

// 4. Back-to-top button
const toTop = document.getElementById("to-top");
window.addEventListener("scroll", () => { toTop.hidden = window.scrollY < 400; });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
