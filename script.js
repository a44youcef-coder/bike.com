// ===== Header : fond au scroll =====
const header = document.getElementById('header');
function onScroll() {
  header.classList.toggle('scrolled', window.scrollY > 60);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ===== Menu mobile =====
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', open);
});
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', false);
  });
});

// ===== Favoris (sauvegardés dans le navigateur) =====
const favCount = document.getElementById('favCount');
let favorites = [];
try {
  favorites = JSON.parse(localStorage.getItem('moto-favoris')) || [];
} catch (e) {
  favorites = [];
}

function saveFavorites() {
  try { localStorage.setItem('moto-favoris', JSON.stringify(favorites)); } catch (e) {}
  favCount.textContent = favorites.length;
}

document.querySelectorAll('.moto-card').forEach(card => {
  const id = card.dataset.id;
  const btn = card.querySelector('.fav-btn');
  btn.classList.toggle('active', favorites.includes(id));

  btn.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    if (favorites.includes(id)) {
      favorites = favorites.filter(f => f !== id);
    } else {
      favorites.push(id);
    }
    btn.classList.toggle('active', favorites.includes(id));
    saveFavorites();
  });
});
saveFavorites();

// ===== Animation d'apparition au scroll =====
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}
