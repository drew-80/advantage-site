/* Advantage Overhead Door & Dock - Demo Site JS */
(function () {
  const $ = (sel, ctx=document) => ctx.querySelector(sel);
  const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

  // Mobile nav
  const navToggle = $('#navToggle');
  const mobilePanel = $('#mobilePanel');
  if (navToggle && mobilePanel) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mobilePanel.style.display = expanded ? 'none' : 'block';
    });
  }

  // Hero slider (index only)
  const slider = $('#heroSlider');
  if (slider) {
    const slides = $$('.slide', slider);
    const dots = $$('.dot-btn', slider);
    let idx = 0;
    let timer = null;

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function setActive(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
      dots.forEach((d, i) => d.setAttribute('aria-current', i === idx ? 'true' : 'false'));
    }

    function start() {
      if (prefersReduced) return;
      stop();
      timer = window.setInterval(() => setActive(idx + 1), 4500);
    }
    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }

    dots.forEach((d, i) => {
      d.addEventListener('click', () => { setActive(i); start(); });
    });

    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    setActive(0);
    start();
  }

  // Gallery filtering
  const filterBar = $('#galleryFilters');
  const galleryItems = $$('#galleryGrid [data-cat]');
  if (filterBar && galleryItems.length) {
    const buttons = $$('button[data-filter]', filterBar);

    function applyFilter(filter) {
      buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === filter ? 'true' : 'false'));
      galleryItems.forEach(item => {
        const cat = item.dataset.cat;
        const show = (filter === 'all') || (cat === filter);
        item.style.display = show ? 'block' : 'none';
      });
    }

    buttons.forEach(btn => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });

    applyFilter('all');
  }

  // Lightbox
  const lb = $('#lightbox');
  if (lb) {
    const lbImg = $('#lightboxImg');
    const lbTitle = $('#lightboxTitle');
    const lbCap = $('#lightboxCaption');
    const btnClose = $('#lightboxClose');

    function openLightbox(opts) {
      if (!lbImg) return;
      lbImg.src = opts.src;
      lbImg.alt = opts.alt || '';
      if (lbTitle) lbTitle.textContent = opts.title || 'Project photo';
      if (lbCap) lbCap.textContent = opts.caption || '';
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      btnClose && btnClose.focus();
    }
    function closeLightbox() {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      if (lbImg) lbImg.src = '';
    }

    $$('#galleryGrid .figure').forEach(fig => {
      fig.addEventListener('click', () => {
        const img = $('img', fig);
        const title = fig.dataset.title || 'Project photo';
        const caption = fig.dataset.caption || '';
        openLightbox({ src: img.getAttribute('src'), alt: img.getAttribute('alt'), title, caption });
      });
      fig.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          fig.click();
        }
      });
    });

    btnClose && btnClose.addEventListener('click', closeLightbox);
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lb.classList.contains('is-open')) closeLightbox(); });
  }

  // Contact form (demo submission)
  const form = $('#estimateForm');
  if (form) {
    const success = $('#formSuccess');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      form.reset();
    });
  }
})();
