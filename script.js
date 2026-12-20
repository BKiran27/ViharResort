(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const progressBar = document.getElementById('scroll-progress');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');

  // Header scroll state & reading progress bar
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 16);
    if (progressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (y / scrollable) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile navigation menu
  const closeMenu = () => {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('open');
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      nav.classList.toggle('open', open);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (nav.classList.contains('open') && header && !header.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  // Active nav link indicator while scrolling
  const navLinks = Array.from(document.querySelectorAll('.primary-nav a[href^="#"]:not(.nav-cta)'));
  const sectionTargets = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sectionTargets.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sectionTargets.forEach((section) => navObserver.observe(section));
  }

  // Scroll reveal animations
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Gallery lightbox with captions, prev/next & keyboard navigation
  const dialog = document.getElementById('lightbox');
  const dialogImage = dialog?.querySelector('img');
  const dialogCaption = document.getElementById('lightbox-text');
  const dialogCounter = document.getElementById('lightbox-counter');
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  let currentIndex = 0;

  const showImage = (index) => {
    if (!dialogImage || galleryItems.length === 0) return;
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    const img = item.querySelector('img');
    dialogImage.src = item.dataset.full || img?.src || '';
    dialogImage.alt = img?.alt || '';
    if (dialogCaption) dialogCaption.textContent = item.dataset.caption || img?.alt || '';
    if (dialogCounter) dialogCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
  };

  if (dialog && dialogImage && galleryItems.length > 0) {
    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        showImage(index);
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      });
    });

    dialog.querySelector('.lightbox-close')?.addEventListener('click', () => dialog.close());
    dialog.querySelector('.lightbox-prev')?.addEventListener('click', () => showImage(currentIndex - 1));
    dialog.querySelector('.lightbox-next')?.addEventListener('click', () => showImage(currentIndex + 1));

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
      if (event.key === 'ArrowRight') showImage(currentIndex + 1);
    });

    dialog.addEventListener('close', () => {
      dialogImage.src = '';
    });
  }

  // Helper: copy text safely to clipboard
  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    return ok;
  };

  // Helper: format YYYY-MM-DD to readable date
  const formatDate = (value) => {
    if (!value) return '';
    const [year, month, day] = value.split('-').map(Number);
    if (!year || !month || !day) return value;
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  // Enquiry form -> WhatsApp & Copy Message
  const form = document.getElementById('enquiry-form');
  const arrival = document.getElementById('arrival-date');
  const status = document.getElementById('form-status');
  const copyEnquiryBtn = document.getElementById('copy-enquiry');

  if (arrival) {
    const now = new Date();
    arrival.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  const setStatus = (message, isError = false) => {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle('error', isError);
  };

  const buildEnquiryMessage = () => {
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const rawDate = String(data.get('arrival') || '');
    const guests = String(data.get('guests') || '');
    const visitType = String(data.get('visitType') || '');
    const note = String(data.get('message') || '').trim();

    return [
      'Hello Vihar Agriculture Resort, I would like to enquire about a visit.',
      '',
      `Name: ${name}`,
      `Preferred arrival: ${formatDate(rawDate)}`,
      `Guests: ${guests}`,
      visitType ? `Type of visit: ${visitType}` : '',
      note ? `Additional details: ${note}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) {
        setStatus('Please fill in your name and preferred arrival date.', true);
        return;
      }
      const message = buildEnquiryMessage();
      const url = `https://wa.me/919538424646?text=${encodeURIComponent(message)}`;
      const win = window.open(url, '_blank', 'noopener,noreferrer');
      if (!win) {
        window.location.href = url;
      }
      setStatus('Your enquiry is ready in WhatsApp. Please tap Send to reach the resort team.');
    });
  }

  if (copyEnquiryBtn && form) {
    copyEnquiryBtn.addEventListener('click', async () => {
      if (!form.reportValidity()) {
        setStatus('Please fill in your name and preferred arrival date first.', true);
        return;
      }
      try {
        await copyText(buildEnquiryMessage());
        setStatus('Enquiry message copied. You can paste it into WhatsApp or SMS.');
      } catch {
        setStatus('Could not copy automatically. Please use the WhatsApp button instead.', true);
      }
    });
  }

  // Copy address button
  const copyAddressBtn = document.getElementById('copy-address');
  const addressEl = document.getElementById('resort-address');
  if (copyAddressBtn && addressEl) {
    copyAddressBtn.addEventListener('click', async () => {
      const addressText = addressEl.innerText.replace(/\n+/g, ', ').trim();
      try {
        await copyText(addressText);
        const original = copyAddressBtn.textContent;
        copyAddressBtn.textContent = 'Address copied';
        setTimeout(() => {
          copyAddressBtn.textContent = original;
        }, 2500);
      } catch {
        copyAddressBtn.textContent = 'Copy failed';
      }
    });
  }

  // Dynamic footer year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
