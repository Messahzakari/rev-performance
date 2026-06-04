/**
 * ============================================================
 * REV PERFORMANCE — script.js
 * Template Premium Garage Automobile
 *
 * Modules :
 *   1. Navbar — scroll + burger mobile
 *   2. Scrollytelling — zoom vidéo GSAP
 *   3. Scrollytelling — animations cartes
 *   4. Reviews Slider — navigation manuelle + dots
 *   5. Modal — ouverture / fermeture (multi-triggers)
 *   6. Formulaire — soumission EmailJS
 * ============================================================
 */


/* ============================================================
   CONFIG — Modifier ici avant déploiement
   ============================================================ */
const CONFIG = {
    emailjs: {
        publicKey:  "YOUR_PUBLIC_KEY",   // ⚠️ Remplacer
        serviceId:  "YOUR_SERVICE_ID",   // ⚠️ Remplacer
        templateId: "YOUR_TEMPLATE_ID",  // ⚠️ Remplacer
    },
    slider: {
        autoPlayDelay: 5000,   // ms entre chaque slide automatique (0 = désactivé)
        visibleCards: {
            desktop: 3,   // Cartes visibles simultanément ≥ 1025px
            tablet:  2,   // 769–1024px
            mobile:  1,   // ≤ 768px
        }
    }
};


/* ============================================================
   INIT — Attendre que GSAP + ScrollTrigger soient chargés
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {

    // EmailJS init
    if (typeof emailjs !== "undefined") {
        emailjs.init(CONFIG.emailjs.publicKey);
    }

    // GSAP check
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
        initScrollyVideo();
        initCardAnimations();
    }

    initNavbar();
    initSlider();
    initModal();
    initForm();
});


/* ============================================================
   1. NAVBAR
   — Fond opaque après 60px de scroll
   — Burger menu mobile
   ============================================================ */
function initNavbar() {
    const navbar   = document.getElementById("navbar");
    const burger   = document.getElementById("burger-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const mobileLinks = document.querySelectorAll(".mobile-link");

    if (!navbar) return;

    // Scroll : ajoute/retire la classe .scrolled
    const onScroll = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // État initial

    // Burger toggle
    if (burger && mobileMenu) {
        burger.addEventListener("click", () => {
            const isOpen = burger.classList.toggle("open");
            mobileMenu.classList.toggle("open", isOpen);
            burger.setAttribute("aria-expanded", String(isOpen));
            mobileMenu.setAttribute("aria-hidden", String(!isOpen));
        });

        // Fermeture au clic sur un lien mobile
        mobileLinks.forEach((link) => {
            link.addEventListener("click", () => {
                burger.classList.remove("open");
                mobileMenu.classList.remove("open");
                burger.setAttribute("aria-expanded", "false");
                mobileMenu.setAttribute("aria-hidden", "true");
            });
        });
    }
}


/* ============================================================
   2. SCROLLYTELLING — ZOOM VIDÉO
   ============================================================ */
function initScrollyVideo() {
    const video = document.getElementById("scrolly-video");
    if (!video) return;

    gsap.to(video, {
        scale: 1.18,
        ease: "none",
        scrollTrigger: {
            trigger: ".scrolly-container",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.2,
        }
    });
}


/* ============================================================
   3. SCROLLYTELLING — ANIMATIONS DES CARTES
   ============================================================ */
function initCardAnimations() {
    const cards = document.querySelectorAll(".card");
    if (!cards.length) return;

    cards.forEach((card) => {
        gsap.fromTo(
            card,
            { opacity: 0, y: 55, scale: 0.96 },
            {
                opacity: 1, y: 0, scale: 1,
                duration: 0.7,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 78%",
                    end: "top 12%",
                    toggleActions: "play reverse play reverse",
                }
            }
        );
    });
}


/* ============================================================
   4. REVIEWS SLIDER
   — Navigation par boutons prev/next
   — Dots indicateurs
   — Autoplay optionnel
   — Responsive (cards visibles selon breakpoint)
   ============================================================ */
function initSlider() {
    const track    = document.getElementById("reviews-track");
    const dotsEl   = document.getElementById("slider-dots");
    const prevBtn  = document.getElementById("slider-prev");
    const nextBtn  = document.getElementById("slider-next");

    if (!track) return;

    const cards       = Array.from(track.querySelectorAll(".review-card"));
    const totalCards  = cards.length;
    let   currentIndex = 0;
    let   autoPlayTimer = null;

    // --- Nombre de cartes visibles selon la largeur ---
    function getVisible() {
        const w = window.innerWidth;
        if (w <= 768)  return CONFIG.slider.visibleCards.mobile;
        if (w <= 1024) return CONFIG.slider.visibleCards.tablet;
        return CONFIG.slider.visibleCards.desktop;
    }

    // --- Nombre de positions de scroll possibles ---
    function getMaxIndex() {
        return Math.max(0, totalCards - getVisible());
    }

    // --- Déplace le track ---
    function goTo(index) {
        const max = getMaxIndex();
        currentIndex = Math.max(0, Math.min(index, max));

        // Calcul de la largeur d'une carte (incluant gap)
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = 24; // correspond au gap CSS
        const offset = currentIndex * (cardWidth + gap);

        track.style.transform = `translateX(-${offset}px)`;

        // Mise à jour des dots
        updateDots();

        // Mise à jour des boutons
        if (prevBtn) prevBtn.disabled = currentIndex === 0;
        if (nextBtn) nextBtn.disabled = currentIndex >= max;
    }

    // --- Crée les dots ---
    function buildDots() {
        if (!dotsEl) return;
        dotsEl.innerHTML = "";
        const max = getMaxIndex();

        for (let i = 0; i <= max; i++) {
            const dot = document.createElement("button");
            dot.className = "slider-dot" + (i === 0 ? " active" : "");
            dot.type = "button";
            dot.setAttribute("role", "tab");
            dot.setAttribute("aria-label", `Aller à l'avis ${i + 1}`);
            dot.setAttribute("aria-selected", String(i === 0));
            dot.addEventListener("click", () => {
                goTo(i);
                resetAutoPlay();
            });
            dotsEl.appendChild(dot);
        }
    }

    function updateDots() {
        if (!dotsEl) return;
        const dots = dotsEl.querySelectorAll(".slider-dot");
        dots.forEach((d, i) => {
            const isActive = i === currentIndex;
            d.classList.toggle("active", isActive);
            d.setAttribute("aria-selected", String(isActive));
        });
    }

    // --- Autoplay ---
    function startAutoPlay() {
        if (!CONFIG.slider.autoPlayDelay) return;
        autoPlayTimer = setInterval(() => {
            const next = currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;
            goTo(next);
        }, CONFIG.slider.autoPlayDelay);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayTimer);
        startAutoPlay();
    }

    // --- Événements boutons ---
    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            goTo(currentIndex - 1);
            resetAutoPlay();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            goTo(currentIndex + 1);
            resetAutoPlay();
        });
    }

    // --- Swipe tactile ---
    let touchStartX = 0;
    track.addEventListener("touchstart", (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener("touchend", (e) => {
        const delta = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(delta) > 50) {
            goTo(delta > 0 ? currentIndex + 1 : currentIndex - 1);
            resetAutoPlay();
        }
    });

    // --- Pause autoplay au hover ---
    track.addEventListener("mouseenter", () => clearInterval(autoPlayTimer));
    track.addEventListener("mouseleave", startAutoPlay);

    // --- Init + recalcul au resize ---
    buildDots();
    goTo(0);
    startAutoPlay();

    let resizeTimer;
    window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            buildDots();
            goTo(Math.min(currentIndex, getMaxIndex()));
        }, 200);
    });
}


/* ============================================================
   5. MODAL — Ouverture / Fermeture
   Multi-triggers : navbar, footer, cartes services
   ============================================================ */
const modal = document.getElementById("form-modal");

function openModal() {
    if (!modal) return;
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => {
        const first = modal.querySelector("input");
        if (first) first.focus();
    }, 440);
}

function closeModal() {
    if (!modal) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function initModal() {
    if (!modal) return;

    // Tous les boutons qui ouvrent la modale
    const openTriggers = document.querySelectorAll(
        "#open-form-btn, #open-form-btn-nav, #open-form-btn-mobile, [data-open-modal]"
    );

    openTriggers.forEach((btn) => {
        btn.addEventListener("click", openModal);
    });

    // Fermeture
    const closeBtn = document.getElementById("close-form-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    // Clic sur l'overlay
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
    });

    // Touche Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
    });
}


/* ============================================================
   6. FORMULAIRE — EmailJS
   ============================================================ */
function initForm() {
    const form          = document.getElementById("appointment-form");
    const submitBtn     = form ? form.querySelector(".btn-submit") : null;
    const statusMessage = document.getElementById("form-status");

    if (!form) return;

    function setStatus(message, type = "") {
        if (!statusMessage) return;
        statusMessage.textContent = message;
        statusMessage.className   = "status-message" + (type ? ` ${type}` : "");
    }

    function setLoading(isLoading) {
        if (!submitBtn) return;
        submitBtn.classList.toggle("loading", isLoading);
        submitBtn.disabled = isLoading;
        submitBtn.setAttribute("aria-busy", String(isLoading));
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        if (typeof emailjs === "undefined") {
            setStatus("✕ Service d'email non disponible.", "error");
            return;
        }

        setStatus("Envoi en cours…");
        setLoading(true);

        emailjs.sendForm(
            CONFIG.emailjs.serviceId,
            CONFIG.emailjs.templateId,
            form
        )
        .then(() => {
            setLoading(false);
            setStatus("✓ Rendez-vous confirmé ! Un email vous a été envoyé.", "success");
            form.reset();

            setTimeout(() => {
                closeModal();
                setTimeout(() => setStatus(""), 500);
            }, 3500);
        })
        .catch((error) => {
            setLoading(false);
            setStatus("✕ Erreur lors de l'envoi. Veuillez réessayer.", "error");
            console.error("EmailJS error:", error);
        });
    });
}
