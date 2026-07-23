/* ==========================================
   THEME TOGGLE
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const toggle = document.getElementById("theme-toggle");

    const icon = toggle.querySelector("i");

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme) {

        document.body.classList.toggle(
            "light",
            savedTheme === "light"
        );

    } else {

        const prefersLight = window.matchMedia(
            "(prefers-color-scheme: light)"
        ).matches;

        if (prefersLight) {
            document.body.classList.add("light");
        }

    }

    updateThemeIcon();

    toggle.addEventListener("click", () => {

        document.body.classList.toggle("light");

        const theme = document.body.classList.contains("light")
            ? "light"
            : "dark";

        localStorage.setItem("theme", theme);

        updateThemeIcon();

    });

    function updateThemeIcon() {

        if (document.body.classList.contains("light")) {

            icon.className = "fa-solid fa-sun";

        } else {

            icon.className = "fa-solid fa-moon";

        }

    }

});