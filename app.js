(function () {
  const reveals = document.querySelectorAll(".reveal");
  if (revealsSupported() && reveals.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });

    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("show"));
  }

  const photoCards = document.querySelectorAll(".photo");
  photoCards.forEach((card) => {
    const image = card.querySelector("img");
    if (!image) return;

    image.addEventListener("load", () => card.classList.add("hide-fallback"));
    image.addEventListener("error", () => card.classList.remove("hide-fallback"));

    if (image.complete && image.naturalWidth > 0) {
      card.classList.add("hide-fallback");
    }
  });
})();

function revealsSupported() {
  return "IntersectionObserver" in window;
}

function spawnHearts(x, y, count) {
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = ["❤", "♥", "💕"][Math.floor(Math.random() * 3)];

    const offsetX = (Math.random() - 0.5) * 180;
    const offsetY = (Math.random() - 0.5) * 40;

    heart.style.left = `${x + offsetX}px`;
    heart.style.top = `${y + offsetY}px`;

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
  }
}

