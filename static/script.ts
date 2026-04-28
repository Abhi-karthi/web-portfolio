import { gsap } from "gsap";

const aboutMeCard = document.getElementById('about-me-card') as HTMLDivElement;

const aboutMeButton = document.getElementById('about-me-btn') as HTMLButtonElement;
const projectsButton = document.getElementById('projects-btn') as HTMLButtonElement;
const competitionsButton = document.getElementById('competitions-btn') as HTMLButtonElement;
const skillsButton = document.getElementById('skills-btn') as HTMLButtonElement;
const awardsButton = document.getElementById('awards-btn') as HTMLButtonElement;

if (aboutMeCard && aboutMeButton) {
    gsap.from(aboutMeCard, {
        x: -500,
        rotation: -45,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.7)"
    })
} else if (aboutMeCard && (projectsButton || competitionsButton || skillsButton || awardsButton)) {
    var curr_value: string;
    if (projectsButton) curr_value = "projects";
    else if (competitionsButton) curr_value = "competitions";
    else if (skillsButton) curr_value = "skills";
    else curr_value = "awards";
    gsap.to(aboutMeCard, {
        x: 500,
        opacity: 0,
        duration: 1,
        onComplete: () => {
            aboutMeCard.remove();
            const hiddenInput = document.createElement("input");

            hiddenInput.type = "hidden";
            hiddenInput.name = "nav_item";
            hiddenInput.value = curr_value;
            navForm.appendChild(hiddenInput);

            // Now actually submit the form
            navForm.submit();
        }
    });
}