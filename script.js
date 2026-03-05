const pukSound = document.getElementById("pukSound");
const payModal = document.getElementById("payModal");
const virusModal = document.getElementById("virusModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");
const closeVirus = document.getElementById("closeVirus");
const fakeWallet = document.getElementById("fakeWallet");
const copyWallet = document.getElementById("copyWallet");
const logo = document.querySelector(".logo");

let logoClicks = 0;

function playPuk() {
  pukSound.currentTime = 0;
  pukSound.play().catch(() => {});
}

function openModal(el) {
  el.classList.add("open");
  el.setAttribute("aria-hidden", "false");
}

function closeAnyModal(el) {
  el.classList.remove("open");
  el.setAttribute("aria-hidden", "true");
}

function makeFakeWallet() {
  const chars = "abcdefABCDEF0123456789_-QWERTYUIOP";
  let out = "0x";
  for (let i = 0; i < 44; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
    if ((i + 1) % 8 === 0 && i !== 43) out += "-";
  }
  return out;
}

function dropMoneyRain() {
  const icons = ["$", "RUB", "*", "+", "#"];
  for (let i = 0; i < 18; i += 1) {
    const el = document.createElement("div");
    el.className = "money-rain";
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = `${Math.random() * 100}vw`;
    el.style.animationDuration = `${3 + Math.random() * 3}s`;
    el.style.opacity = `${0.4 + Math.random() * 0.5}`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6500);
  }
}

document.addEventListener("click", (e) => {
  if (e.target.closest("button")) playPuk();
});

document.querySelectorAll(".buy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.classList.contains("prank-btn")) {
      openModal(virusModal);
      return;
    }
    const gold = btn.dataset.gold;
    const price = btn.dataset.price;
    modalTitle.textContent = `${gold} голды`;
    modalText.textContent = `К оплате ${price} ₽. Адрес: ${fakeWallet.textContent}`;
    openModal(payModal);
  });
});

closeModal.addEventListener("click", () => closeAnyModal(payModal));
closeVirus.addEventListener("click", () => closeAnyModal(virusModal));

[payModal, virusModal].forEach((m) => {
  m.addEventListener("click", (e) => {
    if (e.target === m) closeAnyModal(m);
  });
});

copyWallet.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(fakeWallet.textContent);
    copyWallet.textContent = "Адрес скопирован";
  } catch {
    copyWallet.textContent = "Копирование недоступно";
  }
});

logo.addEventListener("click", () => {
  logoClicks += 1;
  if (logoClicks === 7) {
    dropMoneyRain();
    logoClicks = 0;
  }
});

document.querySelectorAll(".scroll-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = document.querySelector(btn.dataset.target);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

setInterval(() => {
  fakeWallet.textContent = makeFakeWallet();
}, 9000);
