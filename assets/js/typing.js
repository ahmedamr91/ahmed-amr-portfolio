/* ==========================================
   TYPING EFFECT
========================================== */

const titles = [
    "Senior DevOps Engineer",
    "AWS Cloud Engineer",
    "Kubernetes Administrator",
    "Platform Engineer",
    "Terraform Specialist",
    "CI/CD Automation Engineer",
    "Linux System Administrator",
    "Cloud Infrastructure Engineer"
];

let titleIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing-text");

function type() {

    if (!typingElement) return;

    const currentTitle = titles[titleIndex];

    if (!deleting) {

        typingElement.textContent =
            currentTitle.substring(0, charIndex++);

        if (charIndex > currentTitle.length) {

            deleting = true;

            setTimeout(type, 1800);

            return;
        }

    } else {

        typingElement.textContent =
            currentTitle.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            titleIndex++;

            if (titleIndex >= titles.length) {
                titleIndex = 0;
            }

        }

    }

    setTimeout(type, deleting ? 45 : 100);

}

document.addEventListener("DOMContentLoaded", type);