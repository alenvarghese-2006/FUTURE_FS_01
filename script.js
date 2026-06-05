// Typing Animation

const text = "Aspiring Software Engineer";
const typingElement = document.querySelector(".typing");

let index = 0;

function typeEffect() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
    }
}

typeEffect();


// Scroll Reveal

function reveal() {
    const reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
reveal();


// Skill Bar Animation

const bars = document.querySelectorAll(".progress-bar");

function animateBars() {
    bars.forEach((bar) => {
        const barTop = bar.getBoundingClientRect().top;

        if (barTop < window.innerHeight - 50) {
            bar.style.width = bar.dataset.width;
        }
    });
}

window.addEventListener("scroll", animateBars);
animateBars();