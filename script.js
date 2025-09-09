// Mobile menu toggle
const mobileBtn = document.getElementById('mobileBtn');
const mobilePanel = document.getElementById('mobilePanel');
if (mobileBtn && mobilePanel) {
  mobileBtn.addEventListener('click', () => {
    mobilePanel.classList.toggle('hidden');
  });
}

// Swiper (Testimonials)
var swiper = new Swiper('.mySwiper', {
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  slidesPerView: 1,
  spaceBetween: 24,
  breakpoints: {
    640: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});

// AOS init (Animate On Scroll)
AOS.init({
  once: true,
  duration: 700,
  easing: 'ease-out-quart',
  offset: 80,
});

// =====================
// Hover Animasi Modern
// =====================

// Hover animasi testimonial cards
document.querySelectorAll('.swiper-slide > div').forEach((card) => {
  card.style.transition = 'all 0.4s cubic-bezier(0.25, 1, 0.5, 1)';

  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px) scale(1.05) rotate3d(1,1,0,3deg)';
    card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.25), 0 0 20px rgba(99,102,241,0.6)';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0) scale(1) rotate3d(1,1,0,0deg)';
    card.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';
  });
});

// Hover animasi tombol navigasi swiper
document.querySelectorAll('.swiper-button-next, .swiper-button-prev').forEach((btn) => {
  btn.style.transition = 'all 0.3s ease';

  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'scale(1.3) rotate(8deg)';
    btn.style.color = '#6366f1'; // Tailwind Indigo-500
    btn.style.textShadow = '0 0 10px rgba(99,102,241,0.9), 0 0 20px rgba(99,102,241,0.7)';
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'scale(1) rotate(0deg)';
    btn.style.color = '';
    btn.style.textShadow = 'none';
  });
});


