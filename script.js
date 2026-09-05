const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item) => observer.observe(item));

document.querySelectorAll('.skill-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelector('.skill-tab.active').classList.remove('active');
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    document.querySelectorAll('.skill-card').forEach((card) => {
      card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter);
    });
  });
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.main-nav a');
const updateActiveNav = () => {
  let current = 'top';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 160) current = section.id;
  });
  navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
};
window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-theme');
  themeToggle.textContent = isDark ? '☀' : '◐';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
});

const narutoToggle = document.querySelector('.naruto-toggle');
narutoToggle.addEventListener('click', () => {
  const isNaruto = document.body.classList.toggle('naruto-theme');
  narutoToggle.classList.toggle('active', isNaruto);
  narutoToggle.setAttribute('aria-label', isNaruto ? 'Deactivate Naruto theme' : 'Activate Naruto theme');
});
