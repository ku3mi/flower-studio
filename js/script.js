const burger = document.querySelector('.burger');
const navMenu = document.querySelector('.nav-menu');

if (burger) {
    burger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slider-slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const dotsContainer = document.querySelector('.slider-dots');

let currentIndex = 0;
const totalSlides = slides.length;

if (dotsContainer && totalSlides > 0) {
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
}

function updateSlider() {
    if (slider) slider.style.transform = `translateX(-${currentIndex * 100}%)`;
    if (dotsContainer) {
        const dots = dotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
}

function nextSlide() { currentIndex = (currentIndex + 1) % totalSlides; updateSlider(); }
function prevSlide() { currentIndex = (currentIndex - 1 + totalSlides) % totalSlides; updateSlider(); }
function goToSlide(index) { currentIndex = index; updateSlider(); }

if (prevBtn) prevBtn.addEventListener('click', prevSlide);
if (nextBtn) nextBtn.addEventListener('click', nextSlide);

const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const galleryItems = document.querySelectorAll('.gallery-item');
const closeModal = document.querySelector('.modal-close');

galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
        const imgText = item.querySelector('.gallery-img').innerHTML;
        if (modal && modalImg) {
            modal.style.display = 'block';
            modalImg.innerHTML = imgText;
        }
    });
});

if (closeModal) closeModal.addEventListener('click', () => { modal.style.display = 'none'; });
window.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });

const reviewCards = document.querySelectorAll('.review-card');
const reviewDotsContainer = document.querySelector('.reviews-dots');
let currentReview = 0;

if (reviewDotsContainer && reviewCards.length > 0) {
    for (let i = 0; i < reviewCards.length; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => showReview(i));
        reviewDotsContainer.appendChild(dot);
    }
}

function showReview(index) {
    reviewCards.forEach((card, i) => card.classList.toggle('active', i === index));
    if (reviewDotsContainer) {
        const dots = reviewDotsContainer.querySelectorAll('.dot');
        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    }
    currentReview = index;
}

const form = document.getElementById('feedback-form');
const formMessage = document.getElementById('form-message');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();

        if (name === '') {
            showMessage('Введите ваше имя', 'error');
            return;
        }
        if (phone.length < 10) {
            showMessage('Введите корректный телефон', 'error');
            return;
        }
        if (!email.includes('@')) {
            showMessage('Введите корректный email', 'error');
            return;
        }

        showMessage('Спасибо! Заявка отправлена.', 'success');
        form.reset();
        setTimeout(() => { if (formMessage) formMessage.innerHTML = ''; }, 3000);
    });
}

function showMessage(text, type) {
    if (formMessage) {
        formMessage.innerHTML = text;
        formMessage.className = type;
    }
}