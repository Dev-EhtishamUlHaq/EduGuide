// Slideshow Auto-rotation Script
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function autoSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

setInterval(autoSlide, 5000);

// Testimonial Modal Functionality
        const testimonialCards = document.querySelectorAll('.testimonial-card');
        const testimonialModal = document.getElementById('testimonialModal');
        const closeTestimonialBtn = document.getElementById('closeTestimonial');
        
        testimonialCards.forEach(card => {
            card.addEventListener('click', function() {
                const name = this.getAttribute('data-name');
                const role = this.getAttribute('data-role');
                const message = this.getAttribute('data-message');
                
                document.getElementById('testimonialMessage').textContent = '"' + message + '"';
                document.getElementById('testimonialName').textContent = name;
                document.getElementById('testimonialRole').textContent = role;
                
                testimonialModal.style.display = 'flex';
            });
        });
        
        closeTestimonialBtn.addEventListener('click', function() {
            testimonialModal.style.display = 'none';
        });
        
        testimonialModal.addEventListener('click', function(e) {
            if (e.target === testimonialModal) {
                testimonialModal.style.display = 'none';
            }
        });
        
        // Close modal on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && testimonialModal.style.display === 'flex') {
                testimonialModal.style.display = 'none';
            }
        });