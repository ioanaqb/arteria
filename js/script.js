document.addEventListener("DOMContentLoaded", () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector(".menu-toggle");
    const navList = document.querySelector("nav ul");
    if (menuToggle && navList) {
        menuToggle.addEventListener("click", () => {
            navList.classList.toggle("show");
        });
    }

    // Carousel Logic (Home Page)
    const track = document.querySelector(".carousel-track");
    if (track) {
        const slides = Array.from(track.children);
        const nextBtn = document.querySelector(".carousel-btn.next");
        const prevBtn = document.querySelector(".carousel-btn.prev");
        const dots = document.querySelectorAll(".dot");
        let currentIndex = 0;

        function updateCarousel(index) {
            if (index < 0) index = slides.length - 1;
            if (index >= slides.length) index = 0;
            currentIndex = index;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === currentIndex);
            });
        }

        if (nextBtn) nextBtn.addEventListener("click", () => updateCarousel(currentIndex + 1));
        if (prevBtn) prevBtn.addEventListener("click", () => updateCarousel(currentIndex - 1));
        dots.forEach((dot, i) => {
            dot.addEventListener("click", () => updateCarousel(i));
        });

        // Auto slide every 5 seconds
        setInterval(() => updateCarousel(currentIndex + 1), 5000);
    }

    // Gallery Filtering (Galerie Page)
    const filterBtns = document.querySelectorAll(".filter-btn");
    const galleryCards = document.querySelectorAll(".gallery-item");
    if (filterBtns.length > 0 && galleryCards.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                const filter = btn.getAttribute("data-filter");
                galleryCards.forEach(card => {
                    const category = card.getAttribute("data-category");
                    if (filter === "toate" || category === filter) {
                        card.style.display = "flex";
                    } else {
                        card.style.display = "none";
                    }
                });
            });
        });
    }

    // Find Your Colors Interactive Tool
    const findColorsBtn = document.getElementById("findColorsBtn");
    if (findColorsBtn) {
        findColorsBtn.addEventListener("click", () => {
            const palette = document.getElementById("paletteSelect").value;
            const style = document.getElementById("styleSelect").value;
            const theme = document.getElementById("themeSelect").value;
            const resultBox = document.getElementById("finderResult");

            const recommendations = {
                "abstract": "„Armonie în Teracotă” de Elena Popescu",
                "minimalist": "„Liniște de Dimineață” de Andrei Ionescu",
                "portrete": "„Privire Contemporană” de Mara Dumitrescu",
                "peisaje": "„Apus peste Coline” de Radu Marinescu"
            };

            const artName = recommendations[style] || "Colecția Sezonieră ARTÉRIA";
            resultBox.style.display = "block";
            resultBox.innerHTML = `✨ Pe baza preferințelor tale (paletă <strong>${palette}</strong>, stil <strong>${style}</strong>, temă <strong>${theme}</strong>), îți recomandăm lucrarea: <strong>${artName}</strong>!`;
        });
    }

    // Generic Form Handling (Comenzi, Ateliere, Contact)
    const forms = document.querySelectorAll(".interactive-form");
    forms.forEach(form => {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const successBox = form.querySelector(".success-message");
            if (successBox) {
                successBox.style.display = "block";
                form.reset();
            }
        });
    });
});
