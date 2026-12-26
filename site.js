// Repeint la page et change les captures, comme le réglage de teinte de l'application.
const keys = document.querySelectorAll("[data-paint]");
const pictures = document.querySelectorAll("picture[data-tones] > *");
const retone = (text, tone) => text.replace(/-(ardoise|graphite|sapin|clair)(-|\.)/g, `-${tone}$2`);

for (const key of keys) {
  key.addEventListener("click", () => {
    const tone = key.dataset.paint;
    document.documentElement.dataset.tone = tone;
    for (const other of keys) other.setAttribute("aria-pressed", String(other === key));
    for (const el of pictures) {
      if (el.srcset) el.srcset = retone(el.srcset, tone);
      if (el.src) el.src = retone(el.src, tone);
    }
  });
}

for (const button of document.querySelectorAll("[data-copy]")) {
  const label = button.textContent;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = "Copiée";
    } catch {
      button.textContent = "Copie refusée par le navigateur";
    }
    setTimeout(() => { button.textContent = label; }, 2000);
  });
}
