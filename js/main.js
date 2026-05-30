/**
 * Café Aroma — Main JavaScript
 * Navegación, filtros de menú, formulario, animaciones scroll
 */

(function () {
  'use strict';

  /* ---------- Elementos DOM ---------- */
  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav__link');
  const menuFilters = document.querySelectorAll('.menu__filter');
  const menuCards = document.querySelectorAll('.menu-card');
  const contactForm = document.getElementById('contact-form');
  const fadeElements = document.querySelectorAll('.fade-in');
  const yearEl = document.getElementById('year');

  /* ---------- Año dinámico en footer ---------- */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- Header sticky con sombra al scroll ---------- */
  function handleHeaderScroll() {
    if (!header) return;
    header.classList.toggle('header--scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  /* ---------- Menú móvil ---------- */
  function toggleNav() {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Abrir menú de navegación' : 'Cerrar menú de navegación');
    navMenu.classList.toggle('nav--open', !isOpen);
    document.body.style.overflow = isOpen ? '' : 'hidden';
  }

  function closeNav() {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
    navMenu.classList.remove('nav--open');
    document.body.style.overflow = '';
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', toggleNav);

    navLinks.forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('nav--open')) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  /* ---------- Navegación activa según sección visible ---------- */
  const sections = document.querySelectorAll('section[id]');

  function setActiveNavLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      const id = section.getAttribute('id');
      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          const href = link.getAttribute('href');
          link.classList.toggle('nav__link--active', href === '#' + id);
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveNavLink, { passive: true });
  setActiveNavLink();

  /* ---------- Filtros del menú por categoría ---------- */
  menuFilters.forEach(function (filter) {
    filter.addEventListener('click', function () {
      const category = filter.getAttribute('data-category');

      menuFilters.forEach(function (f) {
        f.classList.remove('menu__filter--active');
        f.setAttribute('aria-selected', 'false');
      });
      filter.classList.add('menu__filter--active');
      filter.setAttribute('aria-selected', 'true');

      menuCards.forEach(function (card) {
        const cardCategory = card.getAttribute('data-category');
        const show = category === 'all' || cardCategory === category;
        card.classList.toggle('menu-card--hidden', !show);
      });
    });
  });

  /* ---------- Animaciones fade-in al hacer scroll ---------- */
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const fadeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(function (el) {
    fadeObserver.observe(el);
  });

  /* ---------- Validación y envío del formulario de contacto ---------- */
  const fields = {
    nombre: { el: document.getElementById('nombre'), error: document.getElementById('error-nombre') },
    email: { el: document.getElementById('email'), error: document.getElementById('error-email') },
    asunto: { el: document.getElementById('asunto'), error: document.getElementById('error-asunto') },
    mensaje: { el: document.getElementById('mensaje'), error: document.getElementById('error-mensaje') }
  };

  const formSuccess = document.getElementById('form-success');

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function showError(field, message) {
    field.el.setAttribute('aria-invalid', 'true');
    field.error.textContent = message;
  }

  function clearError(field) {
    field.el.removeAttribute('aria-invalid');
    field.error.textContent = '';
  }

  function validateField(name) {
    const field = fields[name];
    const value = field.el.value.trim();

    switch (name) {
      case 'nombre':
        if (!value) {
          showError(field, 'Por favor, introduce tu nombre.');
          return false;
        }
        break;
      case 'email':
        if (!value) {
          showError(field, 'Por favor, introduce tu email.');
          return false;
        }
        if (!validateEmail(value)) {
          showError(field, 'Introduce un email válido.');
          return false;
        }
        break;
      case 'asunto':
        if (!value) {
          showError(field, 'Por favor, indica el asunto.');
          return false;
        }
        break;
      case 'mensaje':
        if (!value) {
          showError(field, 'Por favor, escribe tu mensaje.');
          return false;
        }
        if (value.length < 10) {
          showError(field, 'El mensaje debe tener al menos 10 caracteres.');
          return false;
        }
        break;
    }

    clearError(field);
    return true;
  }

  if (contactForm) {
    Object.keys(fields).forEach(function (name) {
      fields[name].el.addEventListener('blur', function () {
        validateField(name);
      });

      fields[name].el.addEventListener('input', function () {
        if (fields[name].el.hasAttribute('aria-invalid')) {
          validateField(name);
        }
      });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      let isValid = true;
      Object.keys(fields).forEach(function (name) {
        if (!validateField(name)) {
          isValid = false;
        }
      });

      if (!isValid) {
        const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      /* Simulación de envío — conectar a backend o servicio (Formspree, EmailJS, etc.) */
      const submitBtn = contactForm.querySelector('[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando…';

      setTimeout(function () {
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar mensaje';

        if (formSuccess) {
          formSuccess.hidden = false;
          formSuccess.focus();
        }

        setTimeout(function () {
          if (formSuccess) formSuccess.hidden = true;
        }, 5000);
      }, 1200);
    });
  }
})();
