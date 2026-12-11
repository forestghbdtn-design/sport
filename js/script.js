// ===== 1. УМНАЯ ШАПКА =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

// ===== 2. СЧЁТЧИКИ =====
const counters = document.querySelectorAll('.stat-number');
let countersStarted = false;

const animateCounters = () => {
  if (countersStarted) return;
  const statsSection = document.querySelector('.stats');
  if (!statsSection) return;
  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    countersStarted = true;
    counters.forEach(counter => {
      const target = parseFloat(counter.dataset.target);
      const isDecimal = counter.dataset.target.includes('.');
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;

      const update = () => {
        current += step;
        if (current < target) {
          counter.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
          requestAnimationFrame(update);
        } else {
          counter.textContent = isDecimal ? target.toFixed(1) : target;
        }
      };
      update();
    });
  }
};
window.addEventListener('scroll', animateCounters);
animateCounters();

// ===== 4. КВИЗ =====
const quizButtons = document.querySelectorAll('.quiz-btn');
const quizResult = document.getElementById('quizResult');

quizButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.dataset.answer;
    let recommendation = '';
    if (answer === 'Похудеть') recommendation = 'Тебе подойдёт: Сайклинг или Зумба 🔥';
    else if (answer === 'Набрать массу') recommendation = 'Тебе подойдёт: Тренажёрный зал + персональный тренер 💪';
    else if (answer === 'Подтянуть спину') recommendation = 'Тебе подойдёт: Йога или Пилатес 🧘';
    quizResult.textContent = recommendation;
  });
});

// ===== 5. МОБИЛЬНАЯ ПАНЕЛЬ =====
const mobileBar = document.getElementById('mobileBar');
if (mobileBar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) mobileBar.classList.add('visible');
    else mobileBar.classList.remove('visible');
  });
}

// ===== 6. ФОРМА =====
const form = document.getElementById('bookingForm');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const success = document.getElementById('success');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    success.textContent = '';
    success.style.color = '#ff3c00';

    if (nameInput.value.trim() === '') {
      success.textContent = 'Введи имя';
      return;
    }
    if (phoneInput.value.trim() === '') {
      success.textContent = 'Введи телефон';
      return;
    }

    success.textContent = 'Заявка принята! Мы перезвоним и запишем тебя на пробное занятие.';
    success.style.color = '#00e5ff';
    form.reset();
  });
}

// ===== КНОПКИ КАРУСЕЛИ ДЛЯ ПК =====
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const carousel = document.getElementById('carousel');

if (btnPrev && btnNext && carousel) {
  btnPrev.addEventListener('click', () => {
    carousel.scrollBy({ left: -370, behavior: 'smooth' }); // 370 — ширина карточки + отступ
  });
  btnNext.addEventListener('click', () => {
    carousel.scrollBy({ left: 370, behavior: 'smooth' });
  });
}
