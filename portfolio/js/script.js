/* ========================================= */
/*       SAHIL PORTFOLIO MAIN JAVASCRIPT     */
/* ========================================= */

"use strict";

/* ========================================= */
/*            LOADING SCREEN                 */
/* ========================================= */

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    if(loader){

        loader.classList.add("loader-hidden");

        setTimeout(() => {
            loader.style.display = "none";
        }, 600);

    }

});

/* ========================================= */
/*          STICKY NAVBAR EFFECT             */
/* ========================================= */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.background = "rgba(0,0,0,0.7)";
        header.style.backdropFilter = "blur(18px)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.3)";

    }

    else{

        header.style.background = "rgba(0,0,0,0.35)";
        header.style.boxShadow = "none";

    }

});

/* ========================================= */
/*           MOBILE MENU TOGGLE              */
/* ========================================= */

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector("nav ul");

if(menuBtn){

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("active");
        menuBtn.classList.toggle("open");

    });

}

/* ========================================= */
/*         CLOSE MENU AFTER CLICK            */
/* ========================================= */

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if(navMenu){

            navMenu.classList.remove("active");

        }

        if(menuBtn){

            menuBtn.classList.remove("open");

        }

    });

});

/* ========================================= */
/*            ACTIVE NAV LINK                */
/* ========================================= */

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href").includes(current)){

            link.classList.add("active");

        }

    });

});

/* ========================================= */
/*            SCROLL REVEAL                  */
/* ========================================= */

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll(){

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 120;

        if(revealTop < windowHeight - revealPoint){

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

/* ========================================= */
/*             TYPING EFFECT                 */
/* ========================================= */

const typingElement = document.querySelector(".typing-text");

if(typingElement){

    const textArray = [
        "Electronics Engineer",
        "Embedded Developer",
        "IoT Enthusiast",
        "STM32 Programmer",
        "Tech Explorer"
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect(){

        const currentText = textArray[textIndex];

        if(isDeleting){

            typingElement.textContent =
                currentText.substring(0, charIndex--);

        }

        else{

            typingElement.textContent =
                currentText.substring(0, charIndex++);

        }

        let typingSpeed = isDeleting ? 60 : 120;

        if(!isDeleting && charIndex === currentText.length){

            typingSpeed = 1500;
            isDeleting = true;

        }

        else if(isDeleting && charIndex === 0){

            isDeleting = false;
            textIndex = (textIndex + 1) % textArray.length;

        }

        setTimeout(typeEffect, typingSpeed);

    }

    typeEffect();

}

/* ========================================= */
/*            COUNTER ANIMATION              */
/* ========================================= */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.getAttribute("data-target");

            let count = 0;

            const speed = target / 100;

            function updateCounter(){

                count += speed;

                if(count < target){

                    counter.innerText = Math.floor(count);

                    requestAnimationFrame(updateCounter);

                }

                else{

                    counter.innerText = target;

                }

            }

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

}, { threshold: 0.5 });

counters.forEach(counter => {

    counterObserver.observe(counter);

});

/* ========================================= */
/*          PROJECT CARD HOVER               */
/* ========================================= */

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-12px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});

/* ========================================= */
/*         SMOOTH SCROLL EFFECT              */
/* ========================================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

/* ========================================= */
/*           BACK TO TOP BUTTON              */
/* ========================================= */

const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {

    if(backToTop){

        if(window.scrollY > 400){

            backToTop.classList.add("show");

        }

        else{

            backToTop.classList.remove("show");

        }

    }

});

if(backToTop){

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

/* ========================================= */
/*            CUSTOM CURSOR                  */
/* ========================================= */

const cursor = document.querySelector(".custom-cursor");

if(cursor){

    document.addEventListener("mousemove", e => {

        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

    });

}

/* ========================================= */
/*          PARALLAX HERO EFFECT             */
/* ========================================= */

const heroSection = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    if(heroSection){

        let scrollPosition = window.pageYOffset;

        heroSection.style.backgroundPositionY =
            scrollPosition * 0.5 + "px";

    }

});

/* ========================================= */
/*         FORM SUBMIT ANIMATION             */
/* ========================================= */

const contactForm = document.querySelector("form");

if(contactForm){

    contactForm.addEventListener("submit", e => {

        e.preventDefault();

        const submitBtn = contactForm.querySelector("button");

        submitBtn.innerHTML =
            '<i class="fas fa-check"></i> Message Sent';

        submitBtn.style.background =
            "linear-gradient(135deg,#00c853,#64dd17)";

        setTimeout(() => {

            submitBtn.innerHTML = "Send Message";

            submitBtn.style.background =
                "linear-gradient(135deg,#00f0ff,#8a2be2)";

            contactForm.reset();

        }, 3000);

    });

}

/* ========================================= */
/*         PARTICLE BACKGROUND               */
/* ========================================= */

function createParticles(){

    const particlesContainer =
        document.querySelector(".particles");

    if(!particlesContainer) return;

    for(let i = 0; i < 40; i++){

        const particle = document.createElement("span");

        particle.classList.add("particle");

        const size = Math.random() * 6 + 2;

        particle.style.width = size + "px";
        particle.style.height = size + "px";

        particle.style.left = Math.random() * 100 + "%";

        particle.style.animationDuration =
            Math.random() * 10 + 5 + "s";

        particle.style.animationDelay =
            Math.random() * 5 + "s";

        particlesContainer.appendChild(particle);

    }

}

createParticles();

/* ========================================= */
/*            SKILL BAR ANIMATION            */
/* ========================================= */

const skillBars = document.querySelectorAll(".skill-progress span");

const skillObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const bar = entry.target;

            const width = bar.getAttribute("data-width");

            bar.style.width = width;

        }

    });

}, { threshold: 0.5 });

skillBars.forEach(bar => {

    skillObserver.observe(bar);

});

/* ========================================= */
/*          DARK MODE TOGGLE                 */
/* ========================================= */

const themeToggle = document.querySelector(".theme-toggle");

if(themeToggle){

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        const icon = themeToggle.querySelector("i");

        if(document.body.classList.contains("light-mode")){

            icon.classList.remove("fa-moon");
            icon.classList.add("fa-sun");

        }

        else{

            icon.classList.remove("fa-sun");
            icon.classList.add("fa-moon");

        }

    });

}

/* ========================================= */
/*             IMAGE LAZY LOAD               */
/* ========================================= */

const lazyImages = document.querySelectorAll("img");

const imageObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const img = entry.target;

            img.classList.add("loaded");

            observer.unobserve(img);

        }

    });

});

lazyImages.forEach(img => {

    imageObserver.observe(img);

});

/* ========================================= */
/*            CONSOLE MESSAGE                */
/* ========================================= */

console.log(
    "%cSahil Portfolio Loaded Successfully 🚀",
    "color:#00f0ff; font-size:18px; font-weight:bold;"
);

/* ========================================= */
/*           PREVENT RIGHT CLICK             */
/* ========================================= */

document.addEventListener("contextmenu", e => {

    e.preventDefault();

});

/* ========================================= */
/*           DISABLE INSPECT KEYS            */
/* ========================================= */

document.addEventListener("keydown", e => {

    if(
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && e.key === "I") ||
        (e.ctrlKey && e.shiftKey && e.key === "J") ||
        (e.ctrlKey && e.key === "U")
    ){

        e.preventDefault();

    }

});

/* ========================================= */
/*          WINDOW RESIZE EFFECT             */
/* ========================================= */

window.addEventListener("resize", () => {

    console.log(
        "Window resized:",
        window.innerWidth,
        "x",
        window.innerHeight
    );

});

/* ========================================= */
/*             END OF SCRIPT                 */
/* ========================================= */