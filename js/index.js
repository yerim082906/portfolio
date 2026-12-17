document.body.classList.add('reveal-ready');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const menu = document.querySelector('#menu');
const hamburger = document.querySelector('#hamburger-btn');
const menuLinks = document.querySelectorAll('.menu a');

function closeMenu() {
    menu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
}

hamburger.addEventListener('click', () => {
    menu.classList.toggle('open');
    hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', menu.classList.contains('open'));
});

menuLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
});

const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
});

const modal = document.querySelector('#modal');
const cards = document.querySelectorAll('.pf-card');

if (modal) {
    const mImg = document.querySelector('#m-img');
    const mTitle = document.querySelector('#m-title');
    const mDesc = document.querySelector('#m-desc');
    const closeBtn = modal.querySelector('.close');

    function openModal() {
        modal.classList.add('show');
    }

    function closeModal() {
        modal.classList.remove('show');
    }

    cards.forEach((card) => {
        card.addEventListener('click', () => {
            const img = card.querySelector('img');

            mImg.src = img.src;
            mImg.alt = img.alt;
            mTitle.textContent = card.dataset.title;
            mDesc.textContent = card.dataset.desc;

            openModal();
        });
    });

    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
});
