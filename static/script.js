"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const aboutMeCard = document.getElementById('about-me-card');
    const headshotCard = document.getElementById('headshot');
    const navForm = document.querySelector('form');
    const navButtons = document.querySelectorAll('.nav-link-btn');
    if (aboutMeCard) {
        gsap.from(aboutMeCard, {
            x: "-100vw",
            y: "-50vw",
            rotation: -45,
            opacity: 0,
            duration: 3,
            ease: "expo.out",
            force3D: true
        });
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
    if (navForm && aboutMeCard) {
        navButtons.forEach(button => {
            button.addEventListener("click", (event) => {
                event.preventDefault();
                const targetBtn = event.target;
                const clickedValue = targetBtn.value;
                gsap.to(headshotCard, {
                    // x: "-100vw",
                    // y: "50vw",
                    opacity: 0,
                    duration: 0.5,
                });
                gsap.to(aboutMeCard, {
                    // x: "100vw",
                    // y: "-50vw",
                    opacity: 0,
                    duration: 0.5,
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
