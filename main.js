// Открытие приглашения
document.getElementById('envelope').onclick = 
document.getElementById('openBtn').onclick = function() {
  document.getElementById('envelopeScreen').classList.add('hidden');
  document.getElementById('invitation').classList.add('visible');
  startHearts();
};

// Сердечки
function createHeart() {
  const h = document.createElement('div');
  h.className = 'heart-fall';
  h.textContent = '♡';
  h.style.left = Math.random() * 100 + 'vw';
  h.style.animationDuration = (12 + Math.random() * 16) + 's';
  h.style.animationDelay = Math.random() * 5 + 's';
  document.getElementById('hearts').appendChild(h);
  setTimeout(() => h.remove(), 30000);
}

function startHearts() {
  setInterval(() => Math.random() > 0.3 && createHeart(), 600);
  for(let i = 0; i < 18; i++) setTimeout(createHeart, i * 220);
}
//////
const eventDate = new Date("2026-02-27T16:30:00").getTime();

function updateCountdown() {
  const now = Date.now();
  let diff = eventDate - now;

  if (diff <= 0) {
    document.getElementById("countdown").innerHTML = "000 : 00 : 00 : 00";
    return;
  }

  const days    = Math.floor(diff / 86400000);
  const hours   = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  document.getElementById("countdown").innerHTML =
    days.toString().padStart(3, '0') + " : " +
    hours.toString().padStart(2, '0') + " : " +
    minutes.toString().padStart(2, '0') + " : " +
    seconds.toString().padStart(2, '0');
}

// Запускаем сразу и каждую секунду
updateCountdown();
setInterval(updateCountdown, 1000);

///////////

  const audio = document.getElementById("music");

  // Пробуем сразу (часто сработает muted)
  audio.play().catch(() => {});

  // Как только пользователь хоть что-то сделает — включаем звук
  function enableSound() {
    audio.muted = false;
    audio.volume = 0.1;           // можно от 0.1 до 1
    audio.play().catch(() => {}); // на всякий случай
  }

  // Слушаем любое взаимодействие (самое надёжное)
  document.addEventListener('click',     enableSound, { once: true });
  document.addEventListener('touchstart', enableSound, { once: true });
  document.addEventListener('scroll',    enableSound, { once: true });
  document.addEventListener('keydown',   enableSound, { once: true });

  // автопрокрутка (если хочешь — раскомментируй)
  // setInterval(nextSlide, 4500);