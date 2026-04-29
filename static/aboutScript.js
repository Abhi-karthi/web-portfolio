"use strict";
/* Sync with JS:
npx tsc static/aboutScript.ts --target es2015 --lib dom,es2015
 */
document.addEventListener("DOMContentLoaded", () => {
    const aboutMeCard = document.getElementById('about-me-card');
    const headshotCard = document.getElementById('headshot');
    const navForm = document.querySelector('form');
    const navButtons = document.querySelectorAll('.nav-link-btn');
    const aboutMeHeading = document.getElementById('about-me-heading');
    if (aboutMeCard) {
        gsap.from(aboutMeCard, {
            x: "-100vw",
            y: "-50vw",
            rotation: -45,
            opacity: 0,
            duration: 3,
            ease: "power4.out",
            force3D: true
        });
    }
    if (headshotCard) {
        gsap.from(headshotCard, {
            x: "100vw",
            y: "50vw",
            rotation: 45,
            opacity: 0,
            duration: 3,
            ease: "power4.out",
            force3D: true
        });
    }
    if (aboutMeHeading) {
        gsap.from(aboutMeHeading, {
            y: "-30vw",
            rotation: 10,
            opacity: 0,
            duration: 3,
            ease: "power4.out"
        });
    }
    if (navForm && aboutMeCard) {
        navButtons.forEach(button => {
            button.addEventListener("click", (event) => {
                event.preventDefault();
                if (button.id === "about-me-btn")
                    return;
                const targetBtn = event.target;
                const clickedValue = targetBtn.value;
                gsap.to(aboutMeHeading, {
                    opacity: 0,
                    duration: 0.25
                });
                gsap.to(headshotCard, {
                    // x: "-100vw",
                    // y: "50vw",
                    opacity: 0,
                    duration: 0.25,
                });
                gsap.to(aboutMeCard, {
                    // x: "100vw",
                    // y: "-50vw",
                    opacity: 0,
                    duration: 0.25,
                    onComplete: () => {
                        const hiddenInput = document.createElement("input");
                        hiddenInput.type = "hidden";
                        hiddenInput.name = "nav_item";
                        hiddenInput.value = clickedValue;
                        navForm.appendChild(hiddenInput);
                        navForm.submit();
                    }
                });
            });
        });
    }
});
