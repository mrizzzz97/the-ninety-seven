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