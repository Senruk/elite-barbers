/* ====== NAVIGATION ====== */
const nav = document.getElementById('nav');
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

// Mobile menu toggle
navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', !expanded);
  navLinks.classList.toggle('open');
  document.body.classList.toggle('nav-open');
});

// Close nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  });
});

// Scroll effect
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 80) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

/* ====== SCROLL REVEAL ====== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ====== STAGGERED REVEAL ====== */
const staggerObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const items = entry.target.querySelectorAll('.stagger-item');
      items.forEach((item, index) => {
        setTimeout(() => { item.classList.add('visible'); }, index * 100);
      });
      staggerObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.stagger-group').forEach(el => staggerObserver.observe(el));

/* ====== STATS COUNTER ====== */
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const divide = parseFloat(el.dataset.divide) || 1;
  const decimal = parseInt(el.dataset.decimal) || 0;
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = eased * target;
    if (decimal > 0) {
      el.textContent = current.toFixed(decimal) + suffix;
    } else if (divide > 1) {
      el.textContent = (current / divide).toFixed(1).replace('.0', '') + suffix;
    } else {
      el.textContent = Math.floor(current) + suffix;
    }
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const numbers = entry.target.querySelectorAll('.stat-number');
      numbers.forEach(num => animateCounter(num));
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.about-stats');
if (statsSection) statsObserver.observe(statsSection);

/* ====== REVIEWS CAROUSEL ====== */
const reviewCards = document.querySelectorAll('.review-card');
const reviewDots = document.querySelectorAll('.review-dot');
let currentReview = 0;
let reviewInterval;

function showReview(index) {
  reviewCards.forEach(card => card.classList.remove('active'));
  reviewDots.forEach(dot => dot.classList.remove('active'));
  reviewCards[index].classList.add('active');
  reviewDots[index].classList.add('active');
  currentReview = index;
}

function nextReview() {
  const next = (currentReview + 1) % reviewCards.length;
  showReview(next);
}

function startReviewCarousel() {
  reviewInterval = setInterval(nextReview, 5000);
}

function resetReviewCarousel() {
  clearInterval(reviewInterval);
  startReviewCarousel();
}

// Dot clicks
reviewDots.forEach(dot => {
  dot.addEventListener('click', () => {
    showReview(parseInt(dot.dataset.index));
    resetReviewCarousel();
  });
});

// Start autoplay
if (reviewCards.length > 0) {
  showReview(0);
  startReviewCarousel();
}

/* ====== SMOOTH SCROLL ====== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = nav.offsetHeight;
    const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: targetPos, behavior: 'smooth' });
  });
});

/* ====== ACTIVE NAV LINK ====== */
const sections = document.querySelectorAll('section[id]');
const navLinkItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 200;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinkItems.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});
