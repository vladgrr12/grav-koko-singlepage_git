(function () {
  var header = document.querySelector('[data-site-header]');
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.querySelector('[data-site-nav]');

  if (header) {
    var updateHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  if (header && toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var whatsappForm = document.querySelector('[data-whatsapp-form]');
  if (whatsappForm) {
    whatsappForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = (whatsappForm.querySelector('[name="name"]') || {}).value || '';
      var phone = (whatsappForm.querySelector('[name="phone"]') || {}).value || '';
      var message = (whatsappForm.querySelector('[name="message"]') || {}).value || '';
      var text = [
        'Buna! Vin de pe site-ul KOKO Second Hand Ploiesti.',
        name ? 'Nume: ' + name.trim() : '',
        phone ? 'Telefon: ' + phone.trim() : '',
        message ? 'Mesaj: ' + message.trim() : ''
      ].filter(Boolean).join('\n');

      window.open('https://wa.me/40753341855?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }

  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = links
    .map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && links.length && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        links.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 });

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  var gallery = document.querySelector('[data-gallery]');
  if (!gallery) {
    return;
  }

  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = '<button type="button" aria-label="Inchide imaginea">X</button><img alt="">';
  document.body.appendChild(lightbox);

  var lightboxImage = lightbox.querySelector('img');
  var closeButton = lightbox.querySelector('button');

  gallery.addEventListener('click', function (event) {
    var opener = event.target.closest('[data-gallery-open]');
    if (!opener) {
      return;
    }
    lightboxImage.src = opener.getAttribute('data-gallery-open');
    lightboxImage.alt = opener.querySelector('img') ? opener.querySelector('img').alt : '';
    lightbox.classList.add('is-open');
    closeButton.focus();
  });

  var closeLightbox = function () {
    lightbox.classList.remove('is-open');
    lightboxImage.removeAttribute('src');
  };

  closeButton.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
})();
