document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.projects-track');
    const prevBtn = document.querySelector('.prev-arrow');
    const nextBtn = document.querySelector('.next-arrow');
    const dotsContainer = document.querySelector('.slider-dots');
    
    if (!track) return;
    
    const projects = Array.from(document.querySelectorAll('.project-card'));
    if (projects.length === 0) return;
    
    const cardWidth = projects[0].offsetWidth;
    const gap = 40; // 2.5rem in pixels
    let currentPosition = 0;
    let currentSlide = 0;
    let slidesToShow = Math.min(3, Math.floor(window.innerWidth / (cardWidth + gap)));
    
    // Create dots
    const totalSlides = Math.ceil(projects.length / slidesToShow);
    
    function createDots() {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.classList.add('slider-dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }
    
    function updateDots() {
        const dots = document.querySelectorAll('.slider-dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }
    
    function updateButtons() {
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide >= totalSlides - 1;
    }
    
    function goToSlide(slideIndex) {
        currentSlide = Math.max(0, Math.min(slideIndex, totalSlides - 1));
        const maxScroll = track.scrollWidth - track.offsetWidth;
        currentPosition = Math.min(currentSlide * (cardWidth + gap) * slidesToShow, maxScroll);
        
        track.style.transform = `translateX(-${currentPosition}px)`;
        updateDots();
        updateButtons();
    }
    
    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            goToSlide(currentSlide + 1);
        }
    }
    
    function prevSlide() {
        if (currentSlide > 0) {
            goToSlide(currentSlide - 1);
        }
    }
    
    function handleResize() {
        const newSlidesToShow = Math.min(3, Math.floor(window.innerWidth / (cardWidth + gap)));
        if (newSlidesToShow !== slidesToShow) {
            slidesToShow = newSlidesToShow;
            goToSlide(0);
            createDots();
        }
    }
    
    // Event Listeners
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    window.addEventListener('resize', handleResize);
    
    // Touch events for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });
    
    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
    
    // Initialize
    createDots();
    updateButtons();
    
    // Handle window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            handleResize();
        }, 200);
    });
});
