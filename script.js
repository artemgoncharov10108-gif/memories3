const faders = document.querySelectorAll('.fade');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('show');
  });
});

faders.forEach(el => observer.observe(el));

const startDate = new Date("2026, 03 , 26");

function updateTimer() {
  const now = new Date ();
  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("timer").innerText
    =
      "Мы вместе: " + days + "дней";
}

setInterval(updateTimer, 1000);

document.addEventListener("click", function(e) {
  const heart = document.createElement("div");
  heart.innerHTML = "❤️";
  heart.style.position = "absolute";
  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";
  heart.style.fontSize = "20px";
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1000);
});

function showLove() {
  alert("Я тоже скучаю ❤️");

  // ❤️ эффект сердечек
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = "80%";
    heart.style.fontSize = "20px";
    heart.style.opacity = "1";
    heart.style.transition = "1s";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.style.top = "0%";
      heart.style.opacity = "0";
    }, 50);

    setTimeout(() => heart.remove(), 1000);
  }
}

