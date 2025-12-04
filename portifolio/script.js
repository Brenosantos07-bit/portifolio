
if (document.querySelector('.slider-container')) {

    const wrapper = document.querySelector('.projects-wrapper');
    const nextButton = document.getElementById('next-button');
    const prevButton = document.getElementById('prev-button');
    const cards = document.querySelectorAll('.project-card-link'); 

    let currentIndex = 0; 
    const cardsPerPage = 3; 

    
    function updateSlider() {
        
        const cardWidth = cards[0].offsetWidth;
        const gap = 32; 
        const moveDistance = (cardWidth + gap) * currentIndex;

        wrapper.style.transform = `translateX(-${moveDistance}px)`;
        updateButtonStates();
    }

    
    function updateButtonStates() {
        
        prevButton.disabled = currentIndex === 0;

        
        nextButton.disabled = currentIndex + cardsPerPage >= cards.length;
    }

    
    nextButton.addEventListener('click', () => {
        
        if (currentIndex + cardsPerPage < cards.length) {
            currentIndex++;
            updateSlider();
        }
    });

    
    prevButton.addEventListener('click', () => {
        
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });
    
    
    window.addEventListener('resize', updateSlider);

    
    updateButtonStates();
}




