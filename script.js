document.addEventListener("DOMContentLoaded", () => {
    // 1. Menu mobile responsive
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navMenu.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 2. Filtrage interactif du planning par filière
    const planningTabs = document.querySelectorAll(".planning-tab");
    const planningCards = document.querySelectorAll(".planning-card");

    planningTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const targetFiliere = tab.getAttribute("data-filiere");

            planningTabs.forEach((btn) => btn.classList.remove("active"));
            tab.classList.add("active");

            planningCards.forEach((card) => {
                const cardFiliere = card.getAttribute("data-filiere");
                const shouldShow =
                    targetFiliere === "all" ||
                    cardFiliere === targetFiliere ||
                    cardFiliere === "all";

                card.classList.toggle("is-hidden", !shouldShow);
            });
        });
    });

    // 3. Confirmation lors de la soumission du formulaire d'inscription
    const inscriptionForm = document.getElementById("inscriptionForm");
    const formFeedback = document.getElementById("formFeedback");

    if (inscriptionForm && formFeedback) {
        inscriptionForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const nomInput = document.getElementById("nom");
            const serieSelect = document.getElementById("serie");
            const nom = nomInput ? nomInput.value.trim() : "";
            const serieLabel =
                serieSelect && serieSelect.selectedIndex > 0
                    ? serieSelect.options[serieSelect.selectedIndex].text
                    : "votre série";

            formFeedback.textContent = `Merci ${nom || "cher candidat"} ! Votre demande d'inscription pour ${serieLabel} a bien été enregistrée. Un conseiller pédagogique vous contactera très prochainement.`;
            formFeedback.hidden = false;

            inscriptionForm.reset();
        });
    }
});
