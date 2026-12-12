document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const themeButton = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const paletteButton = document.getElementById("palette-toggle");
    const printButton = document.getElementById("print-btn");

    // Mode clair / sombre
    themeButton?.addEventListener("click", () => {
        body.classList.toggle("light-mode");
        if (themeIcon) {
            themeIcon.className = body.classList.contains("light-mode")
                ? "fas fa-moon"
                : "fas fa-sun";
        }
    });

    // Changement de palette : violet/cyan -> rose -> émeraude
    const palettes = ["default", "rose", "emerald"];
    let paletteIndex = 0;
    paletteButton?.addEventListener("click", () => {
        paletteIndex = (paletteIndex + 1) % palettes.length;
        if (paletteIndex === 0) {
            body.removeAttribute("data-palette");
        } else {
            body.setAttribute("data-palette", palettes[paletteIndex]);
        }
    });

    // Impression : le CSS @media print force automatiquement le fond blanc.
    printButton?.addEventListener("click", () => window.print());

    // Splash screen
    const splash = document.getElementById("splash-screen");
    const hideSplash = () => splash?.classList.add("hidden");
    if (document.readyState === "complete") {
        setTimeout(hideSplash, 900);
    } else {
        window.addEventListener("load", () => setTimeout(hideSplash, 900), { once: true });
    }
    setTimeout(hideSplash, 4000); // sécurité anti-écran bloqué

    // Effet 3D sur la photo, uniquement avec souris/clavier adaptés
    const photo = document.querySelector(".profile-pic");
    const finePointer = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    if (photo && finePointer) {
        photo.addEventListener("mousemove", (event) => {
            const rect = photo.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            photo.style.transform = `perspective(800px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg) scale(1.05)`;
        });
        photo.addEventListener("mouseleave", () => {
            photo.style.transform = "perspective(800px) rotateY(0) rotateX(0) scale(1)";
        });
    }

    // Curseur personnalisé
    const dot = document.querySelector(".cursor-dot");
    const outline = document.querySelector(".cursor-outline");
    if (dot && outline && finePointer) {
        document.addEventListener("mousemove", (event) => {
            dot.style.left = `${event.clientX}px`;
            dot.style.top = `${event.clientY}px`;
            outline.style.left = `${event.clientX}px`;
            outline.style.top = `${event.clientY}px`;
        });
        document.querySelectorAll("a,button,.project-card").forEach((element) => {
            element.addEventListener("mouseenter", () => {
                outline.style.width = "48px";
                outline.style.height = "48px";
            });
            element.addEventListener("mouseleave", () => {
                outline.style.width = "34px";
                outline.style.height = "34px";
            });
        });
    }

    const year = document.getElementById("current-year");
    if (year) year.textContent = new Date().getFullYear();
});
