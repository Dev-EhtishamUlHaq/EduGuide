// Slideshow Auto-rotation Script
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function autoSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

setInterval(autoSlide, 5000);
