
/* ================================
   CONFIGURAÇÕES DO WHATSAPP
================================ */

const whatsappNumber = "5511969750167";

const whatsappMessage =
    "Olá! Acessei o site da Odontologia M&T e gostaria de agendar uma avaliação.";


/* ================================
   LINKS DO WHATSAPP
================================ */

const whatsappLinks = document.querySelectorAll(".whatsapp-link");

whatsappLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        if (!/^\d{12,13}$/.test(whatsappNumber)) {

            alert("Configure o número de WhatsApp no arquivo script.js.");

            return;
        }

        const url =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(url, "_blank", "noopener,noreferrer");

    });

});


/* ================================
   HEADER AO ROLAR A PÁGINA
================================ */

const header = document.querySelector("#header");

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateHeader);

updateHeader();


/* ================================
   MENU MOBILE
================================ */

const menuToggle = document.querySelector("#menu-toggle");

const mainNav = document.querySelector("#main-nav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

}


/* ================================
   FECHAR MENU AO CLICAR NO LINK
================================ */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (mainNav) {
            mainNav.classList.remove("open");
        }

        if (menuToggle) {

            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        }

        navLinks.forEach(item => {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


/* ================================
   DESTAQUE DO MENU AO ROLAR
================================ */

const sections = document.querySelectorAll("main section[id]");

function updateActiveLink() {

    let currentSection = "inicio";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 160;

        if (window.scrollY >= sectionTop) {

            currentSection = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );

    });

}

window.addEventListener("scroll", updateActiveLink);

updateActiveLink();


/* ================================
   WHATSAPP - TRATAMENTOS
================================ */

const whatsappClinic = whatsappNumber;

document.querySelectorAll(".treatment-button").forEach(button => {

    button.addEventListener("click", function(event) {

        event.preventDefault();

        const procedure = this.dataset.procedure;

        const message =
            `Olá! Gostaria de saber mais sobre o procedimento de ${procedure}. Poderiam me passar mais informações?`;

        const whatsappLink =
            `https://wa.me/${whatsappClinic}?text=${encodeURIComponent(message)}`;

        window.open(
            whatsappLink,
            "_blank",
            "noopener,noreferrer"
        );

    });

});


/* =========================================
   CARROSSEL DE RESULTADOS
========================================= */

const resultsTrack = document.querySelector("#results-track");

const resultsPrev = document.querySelector(".results-prev");

const resultsNext = document.querySelector(".results-next");

const resultsDots = document.querySelectorAll(".results-dot");

if (resultsTrack && resultsPrev && resultsNext) {

    const cards = resultsTrack.querySelectorAll(".result-card");

    let currentIndex = 0;

    let autoPlay;

    function getCardWidth() {

        const card = cards[0];

        if (!card) return 0;

        const gap = parseFloat(
            getComputedStyle(resultsTrack).gap
        ) || 0;

        return card.offsetWidth + gap;

    }


    function getMaxIndex() {

        const cardWidth = getCardWidth();

        if (!cardWidth) return 0;

        const visibleCards = Math.max(
            1,
            Math.floor(resultsTrack.clientWidth / cardWidth)
        );

        return Math.max(
            0,
            cards.length - visibleCards
        );

    }


    function updateDots() {

        resultsDots.forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === currentIndex
            );

        });

    }


    function updateCarousel() {

        const cardWidth = getCardWidth();

        if (!cardWidth) return;

        const maxIndex = getMaxIndex();

        currentIndex = Math.max(
            0,
            Math.min(currentIndex, maxIndex)
        );

        resultsTrack.scrollTo({

            left: currentIndex * cardWidth,

            behavior: "smooth"

        });

        updateDots();

    }


    resultsNext.addEventListener("click", () => {

        const maxIndex = getMaxIndex();

        currentIndex++;

        if (currentIndex > maxIndex) {

            currentIndex = 0;

        }

        updateCarousel();

        restartAutoPlay();

    });


    resultsPrev.addEventListener("click", () => {

        const maxIndex = getMaxIndex();

        currentIndex--;

        if (currentIndex < 0) {

            currentIndex = maxIndex;

        }

        updateCarousel();

        restartAutoPlay();

    });


    /* REPRODUÇÃO AUTOMÁTICA */

    function restartAutoPlay() {

        clearInterval(autoPlay);

        autoPlay = setInterval(() => {

            resultsNext.click();

        }, 4000);

    }


    /* PAUSAR AO PASSAR O MOUSE */

    resultsTrack.addEventListener("mouseenter", () => {

        clearInterval(autoPlay);

    });


    resultsTrack.addEventListener("mouseleave", () => {

        restartAutoPlay();

    });


    /* ATUALIZAR AO REDIMENSIONAR */

    window.addEventListener("resize", () => {

        updateCarousel();

    });


    /* DETECTAR ARRASTE MANUAL */

    let scrollTimeout;

    resultsTrack.addEventListener("scroll", () => {

        const cardWidth = getCardWidth();

        if (!cardWidth) return;

        clearTimeout(scrollTimeout);

        scrollTimeout = setTimeout(() => {

            currentIndex = Math.min(
                getMaxIndex(),
                Math.round(resultsTrack.scrollLeft / cardWidth)
            );

            updateDots();

        }, 100);

    });


    /* INICIAR */

    updateCarousel();

    restartAutoPlay();

}


/* =========================================
   REVELAÇÃO DOS ELEMENTOS AO ROLAR
   INTERSECTION OBSERVER
========================================= */

const revealElements = [

    ".hero-content",
    ".hero-features",

    ".professionals-heading",
    ".professional-item",

    ".treatments-heading",
    ".treatment-card",

    ".results-heading",
    ".results-carousel",
    ".results-footer",

    ".clinic-image",
    ".clinic-text",

    ".location-content",
    ".location-map",

    ".footer-logo",
    ".footer-description",
    ".footer-social",
    ".footer-bottom"

];


const revealItems = document.querySelectorAll(
    revealElements.join(", ")
);


/* ADICIONAR CLASSES DE ANIMAÇÃO */

revealItems.forEach((element, index) => {

    element.classList.add("reveal");

    if (element.classList.contains("treatment-card")) {

        const cards = Array.from(
            document.querySelectorAll(".treatment-card")
        );

        const cardIndex = cards.indexOf(element);

        element.classList.add(
            `reveal-delay-${(cardIndex % 3) + 1}`
        );

    }

    if (element.classList.contains("professional-item")) {

        element.classList.add("reveal-delay-1");

    }

});


/* OBSERVADOR DE VISIBILIDADE */

const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {

        threshold: 0.12,

        rootMargin: "0px 0px -40px 0px"

    }

);


/* OBSERVAR ELEMENTOS */

revealItems.forEach(element => {

    revealObserver.observe(element);

});
