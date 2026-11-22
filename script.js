// ===== 1. Ефект друкування (змін слова на свої) =====
const roles = [
  'програмую 💻',
  'роблю сайти 🌐',
  'роблю міні-ігри 🎮',
  'йду до своєї мети 🎯'
];
const typingEl = document.getElementById('typing');
let r = 0, c = 0, deleting = false;

function type() {
  const word = roles[r];
  typingEl.textContent = word.slice(0, c);
  if (!deleting && c < word.length) {
    c++;
    setTimeout(type, 80);
  } else if (!deleting) {
    deleting = true;
    setTimeout(type, 1400);
  } else if (c > 0) {
    c--;
    setTimeout(type, 40);
  } else {
    deleting = false;
    r = (r + 1) % roles.length;
    setTimeout(type, 300);
  }
}
type();

// ===== 2. Поява секцій і заповнення шкал навичок =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('show');
    entry.target.querySelectorAll('.skill').forEach((s) => {
      s.querySelector('.bar i').style.width = s.dataset.level + '%';
    });
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ===== 3. Підсвітка активного пункту меню =====
const links = document.querySelectorAll('#menu a');
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 140) current = sec.id;
  });
  links.forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

// ===== 4. Мобільне меню =====
const menu = document.getElementById('menu');
document.getElementById('burger').addEventListener('click', () => menu.classList.toggle('open'));
links.forEach((a) => a.addEventListener('click', () => menu.classList.remove('open')));

// ===== 5. Світла / темна тема =====
const themeBtn = document.getElementById('themeBtn');
const root = document.documentElement;

function setTheme(t) {
  root.setAttribute('data-theme', t);
  themeBtn.textContent = t === 'dark' ? '🌙' : '☀️';
  try { localStorage.setItem('theme', t); } catch (e) {}
}
let saved = 'light';
try { saved = localStorage.getItem('theme') || 'light'; } catch (e) {}
setTheme(saved);
themeBtn.addEventListener('click', () => {
  setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// ===== 6. Форма: відкриває пошту з готовим листом =====
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('fName').value;
  const msg = document.getElementById('fMsg').value;
  const email = 'eugeniy1234321@gmail.com';
  const subject = encodeURIComponent('Повідомлення з портфоліо від ' + name);
  const body = encodeURIComponent(msg + '\n\n— ' + name);
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
});

// ===== 7. Поточний рік у футері =====
document.getElementById('year').textContent = new Date().getFullYear();
