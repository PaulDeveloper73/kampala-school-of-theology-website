(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);

  const renderIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } });
    }
  };
  renderIcons();
  window.addEventListener('load', renderIcons, { once: true });

  // Footer year.
  document.querySelectorAll('[data-current-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  // Accessible mobile navigation.
  const menuToggle = $('#menu-toggle');
  const mobileMenu = $('#mobile-menu');
  const closeMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    mobileMenu.hidden = true;
    document.body.classList.remove('menu-open');
  };
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const willOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(willOpen));
      menuToggle.setAttribute('aria-label', willOpen ? 'Close navigation menu' : 'Open navigation menu');
      mobileMenu.hidden = !willOpen;
      document.body.classList.toggle('menu-open', willOpen);
    });
    mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1100) closeMenu();
    });
  }

  // Prefill the programme select when an Apply link is clicked from a programme card.
  const programmeSelect = $('select[name="programme"]');
  if (programmeSelect) {
    const selected = new URLSearchParams(window.location.search).get('programme');
    if (selected === 'diploma') programmeSelect.value = 'Diploma in Theology';
    if (selected === 'certificate') programmeSelect.value = 'Certificate in Theology';
  }

  // Forms prepare a message in the visitor's configured email application.
  // This static frontend does not store submissions or send data to a server.
  document.querySelectorAll('[data-mailto-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const recipient = form.dataset.recipient;
      const subject = form.dataset.subject || 'Kampala School of Theology enquiry';
      if (!recipient || !recipient.includes('@')) {
        const status = $('.form-status', form);
        if (status) {
          status.textContent = 'The school email address has not been configured for this form.';
          status.classList.add('is-visible');
        }
        return;
      }

      const data = new FormData(form);
      const rows = [];
      for (const [key, value] of data.entries()) {
        const cleanValue = String(value).trim();
        if (cleanValue) rows.push(`${key.replace(/[-_]/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())}: ${cleanValue}`);
      }
      const body = [
        'Hello Kampala School of Theology,',
        '',
        'I am contacting you through the KST website.',
        '',
        ...rows,
        '',
        'Thank you.'
      ].join('\n');

      const status = $('.form-status', form);
      if (status) {
        status.textContent = 'Your email application should open with this enquiry prepared. Review the message and press Send in your email application.';
        status.classList.add('is-visible');
      }
      const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
    });
  });
})();
