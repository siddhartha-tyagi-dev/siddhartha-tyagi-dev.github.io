document.documentElement.classList.add('js-enabled');

document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');
    const menuLinks = [...document.querySelectorAll('.menu-link')];
    const sections = [...document.querySelectorAll('main section[id]')];
    const revealItems = [...document.querySelectorAll('.reveal')];
    const cursorGlow = document.querySelector('.cursor-glow');
    const year = document.querySelector('#year');
    const contactForm = document.querySelector('#contact-form');
    const formStatus = document.querySelector('#form-status');
    const languageLinks = [...document.querySelectorAll('[data-language]')];
    const language = document.documentElement.lang === 'ru' ? 'ru' : 'en';

    languageLinks.forEach((link) => {
        link.addEventListener('click', () => {
            window.localStorage.setItem('portfolio-language', link.dataset.language);
        });
    });

    if (year) year.textContent = new Date().getFullYear();

    document.querySelectorAll('.project-logo').forEach((logo) => {
        logo.addEventListener('error', () => {
            const fallback = document.createElement('span');
            fallback.className = 'project-fallback';
            fallback.textContent = logo.dataset.fallback || logo.alt.trim().charAt(0).toUpperCase() || 'P';
            fallback.setAttribute('aria-label', `${logo.alt} fallback`);
            logo.replaceWith(fallback);
        }, { once: true });
    });

    document.querySelectorAll('.company-logo').forEach((logo) => {
        logo.addEventListener('error', () => {
            const fallback = document.createElement('span');
            fallback.className = 'company-fallback';
            fallback.textContent = logo.dataset.fallback || logo.alt.trim().charAt(0).toUpperCase() || 'C';
            fallback.setAttribute('aria-label', `${logo.alt} fallback`);
            logo.replaceWith(fallback);
        }, { once: true });
    });

    contactForm?.addEventListener('submit', (event) => {
        event.preventDefault();
        const formData = new FormData(contactForm);
        const name = String(formData.get('name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const message = String(formData.get('message') || '').trim();
        const subject = language === 'ru'
            ? `Запрос с портфолио от ${name}`
            : `Portfolio enquiry from ${name}`;
        const body = language === 'ru'
            ? `Здравствуйте, Сиддхартха,\n\n${message}\n\nИмя: ${name}\nEmail: ${email}`
            : `Hi Siddhartha,\n\n${message}\n\nName: ${name}\nEmail: ${email}`;

        if (formStatus) formStatus.textContent = language === 'ru'
            ? 'Открываю почтовое приложение…'
            : 'Opening your mail app...';
        window.location.href = `mailto:siddhartha.tyagi.dev@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    const closeMenu = () => {
        menu?.classList.remove('open');
        menuToggle?.setAttribute('aria-expanded', 'false');
    };

    menuToggle?.addEventListener('click', () => {
        const open = menu?.classList.toggle('open') ?? false;
        menuToggle.setAttribute('aria-expanded', String(open));
    });

    menuLinks.forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });

    const updateHeader = () => header?.classList.toggle('scrolled', window.scrollY > 18);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    const setActive = (id) => {
        const targetLink = menuLinks.find((link) => link.getAttribute('href') === `#${id}`);
        if (!targetLink) return;
        menuLinks.forEach((link) => link.classList.toggle('active', link === targetLink));
    };

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.12 });

        revealItems.forEach((item) => revealObserver.observe(item));

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) setActive(entry.target.id);
            });
        }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });

        sections.forEach((section) => sectionObserver.observe(section));
    } else {
        revealItems.forEach((item) => item.classList.add('is-visible'));
    }

    if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
        window.addEventListener('pointermove', (event) => {
            cursorGlow.style.left = `${event.clientX}px`;
            cursorGlow.style.top = `${event.clientY}px`;
        }, { passive: true });
    }

    if (window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.tilt-card').forEach((card) => {
            card.addEventListener('pointermove', (event) => {
                const bounds = card.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                card.style.transform = `perspective(800px) rotateX(${y * -4}deg) rotateY(${x * 5}deg) translateY(-5px)`;
            });
            card.addEventListener('pointerleave', () => {
                card.style.transform = '';
            });
        });

        document.querySelectorAll('.magnetic').forEach((element) => {
            element.addEventListener('pointermove', (event) => {
                const bounds = element.getBoundingClientRect();
                const x = event.clientX - bounds.left - bounds.width / 2;
                const y = event.clientY - bounds.top - bounds.height / 2;
                element.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
            });
            element.addEventListener('pointerleave', () => {
                element.style.transform = '';
            });
        });
    }
});
