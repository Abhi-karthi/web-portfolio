// Tell TypeScript that gsap exists globally because we loaded it via CDN in HTML
declare const gsap: any;

document.addEventListener("DOMContentLoaded", () => {
    const aboutMeCard = document.getElementById('about-me-card') as HTMLDivElement | null;
    const navForm = document.querySelector('form') as HTMLFormElement | null;
    const navButtons = document.querySelectorAll('.nav-link-btn');

    // 1. ANIMATE IN: When the page loads, if the card exists, animate it in
    if (aboutMeCard) {
        gsap.from(aboutMeCard, {
            x: -500,
            rotation: -45,
            opacity: 0,
            duration: 1,
            ease: "back.out(1.7)"
        });
    }

    // 2. ANIMATE OUT: When a nav button is clicked
    if (navForm && aboutMeCard) {
        navButtons.forEach(button => {
            button.addEventListener("click", (event: Event) => {
                // Stop the form from instantly submitting and changing the page
                event.preventDefault();

                // Get which button they clicked (e.g., 'projects', 'skills')
                const targetBtn = event.target as HTMLButtonElement;
                const clickedValue = targetBtn.value;

                // Animate the card out
                gsap.to(aboutMeCard, {
                    x: 500,
                    opacity: 0,
                    duration: 0.5,
                    onComplete: () => {
                        // After the animation finishes, submit the form to Flask
                        
                        // Create a hidden input so Flask knows which page we want
                        const hiddenInput = document.createElement("input");
                        hiddenInput.type = "hidden";
                        hiddenInput.name = "nav_item";
                        hiddenInput.value = clickedValue;
                        
                        // Append it to the main form and submit
                        navForm.appendChild(hiddenInput);
                        navForm.submit();
                    }
                });
            });
        });
    }
});
