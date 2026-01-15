let slideIndex = 0;
let slideTimeout;

const slides = document.getElementsByClassName("mySlides");
const dots = document.getElementsByClassName("demo");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

// --- EVENT LISTENERS ---

// Previous Button
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        changeSlide(-1);
    });
}

// Next Button
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        changeSlide(1);
    });
}

// Thumbnails (Dots)
Array.from(dots).forEach((dot, index) => {
    dot.addEventListener('click', () => {
        clearTimeout(slideTimeout);
        slideIndex = index;
        showSlides();
    });
});

// Helper to handle manual navigation
function changeSlide(n) {
    clearTimeout(slideTimeout);
    slideIndex += n;
    showSlides();
}

function showSlides() {
    // Reset to start if at the end, or go to end if moving backwards
    if (slideIndex >= slides.length) { slideIndex = 0; }
    if (slideIndex < 0) { slideIndex = slides.length - 1; }

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Remove "active" class from all dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    // Display the current slide
    if (slides[slideIndex]) {
        slides[slideIndex].style.display = "block";
    }

    // Update dots and caption
    if (dots[slideIndex]) {
        dots[slideIndex].className += " active";
        
    }

    // AUTO-ADVANCE: Set the timer for the NEXT slide
    clearTimeout(slideTimeout);
    slideTimeout = setTimeout(() => {
        slideIndex++;
        showSlides();
    }, 5000);
}

// Initial Start
showSlides();
