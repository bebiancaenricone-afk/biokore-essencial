/**
 * Reset 21 — Application Logic
 * Bianca Enricone - Longevidade & Saúde Integrativa (2026)
 */

document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // SCROLL SMOOTH TO CHECKOUT
    // ==========================================================================
    const ctaButtons = document.querySelectorAll(".cta-scroll-to-offer");
    const checkoutArea = document.getElementById("checkout-area");

    ctaButtons.forEach(button => {
        button.addEventListener("click", (e) => {
            e.preventDefault();
            if (checkoutArea) {
                checkoutArea.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    // ==========================================================================
    // FAQ ACCORDION LOGIC
    // ==========================================================================
    const faqQuestions = document.querySelectorAll(".faq-question");

    faqQuestions.forEach(question => {
        question.addEventListener("click", () => {
            const item = question.parentElement;
            const icon = question.querySelector(".faq-icon");
            
            // Toggle active class
            item.classList.toggle("active");
            
            // Toggle icon text
            if (item.classList.contains("active")) {
                icon.textContent = "−";
            } else {
                icon.textContent = "+";
            }
        });
    });

    // ==========================================================================
    // CAROUSEL / TESTIMONIALS LOGIC
    // ==========================================================================
    const track = document.querySelector(".carousel-track");
    const cards = document.querySelectorAll(".quote-card");
    const prevBtn = document.querySelector(".carousel-prev");
    const nextBtn = document.querySelector(".carousel-next");
    
    if (track && cards.length > 0 && prevBtn && nextBtn) {
        let currentIndex = 0;
        
        // Dynamic slide count based on screen width
        const getSlidesVisible = () => {
            if (window.innerWidth >= 1024) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        };

        const updateCarousel = () => {
            const cardWidth = cards[0].getBoundingClientRect().width;
            const gap = 20; // Matches CSS gap
            const slideAmount = cardWidth + gap;
            track.style.transform = `translateX(-${currentIndex * slideAmount}px)`;
        };

        nextBtn.addEventListener("click", () => {
            const visible = getSlidesVisible();
            const maxIndex = cards.length - visible;
            if (currentIndex < maxIndex) {
                currentIndex++;
            } else {
                currentIndex = 0; // Loop back
            }
            updateCarousel();
        });

        prevBtn.addEventListener("click", () => {
            const visible = getSlidesVisible();
            const maxIndex = cards.length - visible;
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = maxIndex; // Go to end
            }
            updateCarousel();
        });

        // Recalculate on resize
        window.addEventListener("resize", () => {
            currentIndex = 0;
            updateCarousel();
        });
    }

    // ==========================================================================
    // STICKY MOBILE CTA TOGGLE
    // ==========================================================================
    const stickyCta = document.querySelector(".sticky-mobile-cta");
    if (stickyCta) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                stickyCta.classList.add("visible");
            } else {
                stickyCta.classList.remove("visible");
            }
        });
    }
});
