"use strict";

const wishes = [
  {
    symbol: "✦",
    title: "Alegría en lo cotidiano",
    text: "Que nunca falten una buena conversación, una risa inesperada y pequeños momentos que hagan grande tu día."
  },
  {
    symbol: "↗",
    title: "Proyectos que te ilusionen",
    text: "Que lleguen retos que te hagan crecer, ideas que te entusiasmen y oportunidades para mostrar todo lo capo que eres."
  },
  {
    symbol: "☀",
    title: "Tiempo para ti",
    text: "Que entre tantos pendientes también haya descanso, aventuras y días que no necesiten ninguna reunión."
  },
  {
    symbol: "♡",
    title: "Cariño de vuelta",
    text: "Que la amabilidad y la paciencia que compartes regresen a ti en personas que te cuiden y te acompañen."
  },
  {
    symbol: "⌘",
    title: "Menos bugs, más motivos para celebrar",
    text: "Que los deploys salgan bien, los problemas encuentren solución y tus logros nunca pasen desapercibidos."
  },
  {
    symbol: "∞",
    title: "Un año muy tuyo",
    text: "Que tengas salud, tranquilidad y libertad para construir una vida que te guste. Lo mejor no siempre está en el código."
  }
];

const welcome = document.getElementById("welcome");
const celebration = document.getElementById("celebration");
const openGift = document.getElementById("open-gift");
const nextWish = document.getElementById("next-wish");
const replay = document.getElementById("replay");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let wishIndex = 0;

function showWish(index) {
  const wish = wishes[index];
  document.getElementById("wish-number").textContent = `${String(index + 1).padStart(2, "0")} / 06`;
  document.getElementById("wish-symbol").textContent = wish.symbol;
  document.getElementById("wish-title").textContent = wish.title;
  document.getElementById("wish-text").textContent = wish.text;
  nextWish.textContent = index === wishes.length - 1
    ? "Volver al primer deseo ↺"
    : "Abrir otro deseo →";
}

function celebrate() {
  if (reducedMotion.matches) return;
  const container = document.getElementById("confetti");
  const colors = ["#ffc39d", "#c7b6ff", "#f9f2eb", "#e5a2bd"];
  const pieces = document.createDocumentFragment();

  for (let index = 0; index < 45; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    piece.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
    pieces.append(piece);
  }

  container.replaceChildren(pieces);
  window.setTimeout(() => container.replaceChildren(), 4000);
}

openGift.addEventListener("click", () => {
  if (openGift.disabled) return;
  openGift.disabled = true;
  openGift.classList.add("is-opening");

  window.setTimeout(() => {
    welcome.hidden = true;
    celebration.hidden = false;
    window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("birthday-title").focus({ preventScroll: true });
    celebrate();
  }, reducedMotion.matches ? 0 : 550);
});

nextWish.addEventListener("click", () => {
  wishIndex = (wishIndex + 1) % wishes.length;
  showWish(wishIndex);
});

replay.addEventListener("click", () => {
  celebration.hidden = true;
  welcome.hidden = false;
  openGift.classList.remove("is-opening");
  openGift.disabled = false;
  wishIndex = 0;
  showWish(wishIndex);
  document.getElementById("confetti").replaceChildren();
  window.scrollTo({ top: 0, behavior: "instant" });
  openGift.focus({ preventScroll: true });
});
