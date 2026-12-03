
const home = document.querySelector('.home');
// FLOATING NEON PARTICLES - FULL WEBSITE

for (let i = 0; i < 65; i++) {

    const particle = document.createElement('span');

    particle.className = 'neon-particle';

    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.top = Math.random() * 100 + 'vh';

    particle.style.animationDelay =
        Math.random() * 5 + 's';

    particle.style.animationDuration =
        (6 + Math.random() * 5) + 's';

    document.body.appendChild(particle);
}

// =====================================
// 1. HOME ANIMATIONS
// =====================================

if (home) {
    
    // PERMANENT DIAGONAL GLASS PANELS

    const glassLayer = document.createElement('div');

    glassLayer.className = 'glass-panel-layer';

    for (let i = 1; i <= 4; i++) {

        const panel = document.createElement('span');

        panel.className = `glass-panel glass-${i}`;

        glassLayer.appendChild(panel);
    }

    home.appendChild(glassLayer);


    // HERO TEXT ENTRANCE ANIMATION

    const heroItems = home.querySelectorAll(
        '.welcome, h1, h2, .home-content > p:not(.welcome), .btn'
    );

    heroItems.forEach((item, index) => {

        item.classList.add('hero-item');

        item.style.setProperty(
            '--item-delay',
            `${index * 0.35}s`
        );
    });


    // PROFILE PHOTO ENTRANCE

    const profile = home.querySelector('.profile');

    if (profile) {
        profile.classList.add('hero-photo');
    }
}


// =====================================
// 2. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    '.section-label, .heading, .about-box, .skill-card, .project-card, .contact-box'
);

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add('show');

                observer.unobserve(entry.target);
            }
        });

    },

    {
        threshold: 0.15
    }
);


revealElements.forEach((element) => {

    element.classList.add('reveal');

    observer.observe(element);
});


// =====================================
// 3. PROJECT AND SKILL CARD ANIMATION
// =====================================

const cards = document.querySelectorAll(
    '.skill-card, .project-card'
);

cards.forEach((card, index) => {

    card.style.transitionDelay =
        `${(index % 3) * 0.12}s`;
});


// =====================================
// 4. PAGE LOAD COMPLETE
// =====================================

window.addEventListener('load', () => {

    document.body.classList.add('page-loaded');

});

// WORD-BY-WORD HERO TEXT ANIMATION

const textElements = document.querySelectorAll(
    '.welcome, .home-content h1, .home-content h2, .home-content > p:not(.welcome)'
);

textElements.forEach((element) => {
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT
    );

    const textNodes = [];

    while (walker.nextNode()) {
        textNodes.push(walker.currentNode);
    }

    let wordCount = 0;

    textNodes.forEach((node) => {
        const words = node.textContent.split(/(\s+)/);
        const fragment = document.createDocumentFragment();

        words.forEach((word) => {
            if (/^\s+$/.test(word)) {
                fragment.appendChild(
                    document.createTextNode(word)
                );
            } else if (word) {
                const span = document.createElement('span');

                span.className = 'animated-word';
                span.textContent = word;

                span.style.setProperty(
                    '--word-delay',
                    `${wordCount * 0.30}s`
                );

                wordCount++;
                fragment.appendChild(span);
            }
        });

        node.replaceWith(fragment);
    });
});

const backToTop = document.getElementById('backToTop');

if (backToTop) {

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

}

/* ACTIVE NAVIGATION ON SCROLL */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('header nav a');

window.addEventListener('scroll', () => {

    let currentSection = '';

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');

        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });

});
// CINEMATIC INTRO ANIMATION

window.addEventListener('load', () => {

    const intro = document.getElementById('intro-screen');
    const counter = document.getElementById('count-number');
    const heading = document.getElementById('intro-heading');
    const line = document.querySelector('.intro-line');

    if (!intro || !counter || !heading) return;

    // Split words
    const words = heading.textContent.trim().split(/\s+/);
    heading.innerHTML = '';

    words.forEach((word) => {
        const span = document.createElement('span');
        span.className = 'intro-word';
        span.textContent = word;

        if (word === 'TURNS' || word === 'SOFTWARE') {
            span.classList.add('highlight');
        }

        heading.appendChild(span);
        heading.appendChild(document.createTextNode(' '));
    });

    const wordElements = heading.querySelectorAll('.intro-word');

    // Reveal words one by one
    wordElements.forEach((word, index) => {
        setTimeout(() => {
            word.classList.add('show');
        }, 700 + index * 450);
    });

    // Counter animation: 01 to 100
    let number = 1;

    const counterInterval = setInterval(() => {

        counter.textContent = String(number).padStart(2, '0');

        if (number >= 100) {
            clearInterval(counterInterval);

            if (line) line.classList.add('animate');

            setTimeout(() => {
                intro.classList.add('hide');
            }, 4000);

        } else {
            number++;
        }

    }, 30);

});
// Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a navigation link
document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});