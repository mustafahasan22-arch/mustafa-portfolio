// Typing Effect
const typing = document.getElementById("typing");
const words = ["Software Engineer", "Web Developer", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typing.textContent = currentWord.slice(0, charIndex--);
    } else {
        typing.textContent = currentWord.slice(0, charIndex++);
    }

    let speed = isDeleting ? 80 : 150;

    if (!isDeleting && charIndex > currentWord.length) {
        isDeleting = true;
        speed = 1200; // Pause at end of word
    } else if (isDeleting && charIndex < 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        charIndex = 0;
        speed = 300;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// Dark / Light Mode Toggle (Gallery Sage Dark <-> Gallery Sage Light)
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeBtn.textContent = document.body.classList.contains("light-mode") ? "🌙" : "☀️";
});

// Smooth Scroll Reveal Animation
const sections = document.querySelectorAll(".reveal");

function revealOnScroll() {
    sections.forEach(section => {
        if (section.getBoundingClientRect().top < window.innerHeight - 80) {
            section.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // Trigger on initial load