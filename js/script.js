(() => {
  'use strict';

  const menuButton = document.getElementById('menuToggle');
  const navigation = document.getElementById('navLinks');
  const backToTop = document.getElementById('backToTop');
  const videoModal = document.getElementById('videoModal');
  const videoFrame = document.getElementById('videoFrame');
  const imageModal = document.getElementById('imageModal');
  const lightboxImage = document.getElementById('lightboxImage');

  // Featured hero photographs are local images supplied for Jess's website.
  // Keeping every slide local avoids a stock-photo fallback after the first few images.
  const heroSlides = [
    { src: './assets/images/jess-supplied/coastal-walk.webp', alt: 'Jess on a coastal walk by the sea', position: 'center 48%' },
    { src: './assets/images/jess-supplied/city-day-with-friends.webp', alt: 'Jess exploring Paris with friends', position: 'center 56%' },
    { src: './assets/images/jess-supplied/museum-day-with-friends.webp', alt: 'Jess and friends visiting the Louvre in Paris', position: 'center 56%' },
    { src: './assets/images/jess-supplied/creator-event-street.webp', alt: 'Jess enjoying a creator event in London', position: 'center 50%' },
    { src: './assets/images/jess-supplied/food-with-friends.webp', alt: 'A shared meal with friends', position: 'center 50%' },
    { src: './assets/images/jess-supplied/summer-boat-day.webp', alt: 'Jess enjoying a summer boat day', position: 'center 52%' },
    { src: './assets/images/jess-supplied/friends-by-the-sea.webp', alt: 'Jess spending time with friends beside the sea', position: 'center 54%' },
    { src: './assets/images/jess-supplied/gap-year-selfie.webp', alt: 'Jess smiling during her gap year travels', position: 'center 46%' }
  ];

  const heroCarousel = document.querySelector('[data-hero-carousel]');
  if (heroCarousel) {
    const heroPhoto = document.getElementById('heroPhoto');
    const dotsContainer = document.getElementById('heroSlideDots');
    const slideCounter = document.getElementById('heroSlideCounter');
    const previousButton = heroCarousel.querySelector('[data-hero-prev]');
    const nextButton = heroCarousel.querySelector('[data-hero-next]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const slideInterval = 5200;
    let activeSlide = 0;
    let slideRequestId = 0;
    let autoplayTimer = null;
    let isPointerOver = false;
    let hasFocus = false;

    // Preload the next photos so transitions feel smooth after the first view.
    heroSlides.forEach((slide) => {
      const preload = new Image();
      preload.src = slide.src;
    });

    function renderDots() {
      if (!dotsContainer) return;
      dotsContainer.replaceChildren();
      heroSlides.forEach((slide, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', `Show photo ${index + 1}: ${slide.alt}`);
        dot.setAttribute('aria-pressed', String(index === activeSlide));
        dot.addEventListener('click', () => {
          showSlide(index);
          restartAutoplay();
        });
        dotsContainer.appendChild(dot);
      });
    }

    function showSlide(index) {
      if (!heroPhoto || heroSlides.length === 0) return;
      activeSlide = (index + heroSlides.length) % heroSlides.length;
      const slide = heroSlides[activeSlide];
      const requestId = ++slideRequestId;
      heroPhoto.classList.add('is-switching');
      const nextImage = new Image();
      nextImage.onload = () => {
        // Ignore an older load if the visitor has already moved to another slide.
        if (requestId !== slideRequestId) return;
        heroPhoto.src = slide.src;
        heroPhoto.alt = slide.alt;
        heroPhoto.style.objectPosition = slide.position || 'center';
        window.requestAnimationFrame(() => heroPhoto.classList.remove('is-switching'));
      };
      nextImage.onerror = () => {
        if (requestId !== slideRequestId) return;
        heroPhoto.classList.remove('is-switching');
        console.error(`Hero photograph could not be loaded: ${slide.src}`);
      };
      nextImage.src = slide.src;

      if (slideCounter) {
        slideCounter.textContent = `${String(activeSlide + 1).padStart(2, '0')} / ${String(heroSlides.length).padStart(2, '0')}`;
      }
      if (dotsContainer) {
        dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, dotIndex) => {
          dot.setAttribute('aria-pressed', String(dotIndex === activeSlide));
        });
      }
    }

    function stopAutoplay() {
      if (autoplayTimer !== null) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      if (reducedMotion.matches || document.hidden || isPointerOver || hasFocus || heroSlides.length < 2) return;
      autoplayTimer = window.setInterval(() => showSlide(activeSlide + 1), slideInterval);
    }

    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    renderDots();
    showSlide(0);

    if (previousButton) {
      previousButton.addEventListener('click', () => {
        showSlide(activeSlide - 1);
        restartAutoplay();
      });
    }
    if (nextButton) {
      nextButton.addEventListener('click', () => {
        showSlide(activeSlide + 1);
        restartAutoplay();
      });
    }

    heroCarousel.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      isPointerOver = true;
      stopAutoplay();
    });
    heroCarousel.addEventListener('pointerleave', (event) => {
      if (event.pointerType === 'touch') return;
      isPointerOver = false;
      startAutoplay();
    });

    // Pause for keyboard focus (accessibility), but do not leave autoplay paused
    // after a touch or mouse user taps a carousel control.
    let keyboardNavigation = false;
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Tab' || event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        keyboardNavigation = true;
      }
    });
    document.addEventListener('pointerdown', () => {
      keyboardNavigation = false;
      if (hasFocus) {
        hasFocus = false;
        startAutoplay();
      }
    }, true);
    heroCarousel.addEventListener('focusin', () => {
      if (!keyboardNavigation) return;
      hasFocus = true;
      stopAutoplay();
    });
    heroCarousel.addEventListener('focusout', (event) => {
      if (!heroCarousel.contains(event.relatedTarget)) {
        hasFocus = false;
        keyboardNavigation = false;
        startAutoplay();
      }
    });
    document.addEventListener('visibilitychange', startAutoplay);
    reducedMotion.addEventListener?.('change', startAutoplay);
    startAutoplay();
  }
  // Homepage gallery: a gentle, scroll-linked photo zoom.
  // The image frame stays fixed; only the photo inside it scales. Because the
  // scale is calculated from each card's position, scrolling back reverses it.
  const galleryImages = Array.from(document.querySelectorAll('.gallery-item img'));
  const galleryReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (galleryImages.length && !galleryReducedMotion.matches) {
    let galleryFrame = null;

    function updateGalleryZoom() {
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      const isSmallScreen = window.matchMedia('(max-width: 600px)').matches;
      const maxScale = isSmallScreen ? 1.095 : 1.13;
      const startLine = viewportHeight * 1.02;
      const finishLine = viewportHeight * 0.25;
      const distance = startLine - finishLine;

      galleryImages.forEach((image) => {
        const frame = image.closest('.gallery-item');
        if (!frame) return;
        const top = frame.getBoundingClientRect().top;
        const progress = Math.min(1, Math.max(0, (startLine - top) / distance));
        const scale = 1 + ((maxScale - 1) * progress);
        image.style.setProperty('--gallery-scroll-scale', scale.toFixed(3));
      });

      galleryFrame = null;
    }

    function scheduleGalleryZoom() {
      if (galleryFrame !== null) return;
      galleryFrame = window.requestAnimationFrame(updateGalleryZoom);
    }

    window.addEventListener('scroll', scheduleGalleryZoom, { passive: true });
    window.addEventListener('resize', scheduleGalleryZoom, { passive: true });
    scheduleGalleryZoom();

    // If the visitor enables reduced motion while the page is open, remove
    // the scroll transform immediately and stop listening for scroll updates.
    galleryReducedMotion.addEventListener?.('change', (event) => {
      if (event.matches) {
        if (galleryFrame !== null) window.cancelAnimationFrame(galleryFrame);
        galleryFrame = null;
        galleryImages.forEach((image) => image.style.removeProperty('--gallery-scroll-scale'));
        window.removeEventListener('scroll', scheduleGalleryZoom);
        window.removeEventListener('resize', scheduleGalleryZoom);
      } else {
        window.addEventListener('scroll', scheduleGalleryZoom, { passive: true });
        window.addEventListener('resize', scheduleGalleryZoom, { passive: true });
        scheduleGalleryZoom();
      }
    });
  }

  let lastFocusedElement = null;

  function setMenu(open) {
    if (!menuButton || !navigation) return;
    navigation.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    // Keep the button's icon node stable so the document-level outside-click
    // handler can still recognise taps on the icon itself.
    menuButton.classList.toggle('is-open', open);
  }

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('click', (event) => {
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) {
        setMenu(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) setMenu(false);
    });
  }

  function updateBackToTop() {
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 500);
  }
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const year = document.getElementById('currentYear');
  if (year) year.textContent = new Date().getFullYear();

  function openModal(modal) {
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const closeButton = modal.querySelector('.modal-close');
    if (closeButton) closeButton.focus();
  }

  function closeModal(modal, type) {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (type === 'video' && videoFrame) videoFrame.src = '';
    if (type === 'image' && lightboxImage) lightboxImage.src = '';
    if (!document.querySelector('.modal.open')) document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus();
  }

  document.querySelectorAll('[data-video]').forEach((button) => {
    button.addEventListener('click', () => {
      const videoId = button.dataset.video;
      if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId || '') || !videoFrame) return;
      videoFrame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
      videoFrame.title = button.dataset.title || 'Video player';
      openModal(videoModal);
    });
  });

  document.querySelectorAll('[data-image]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!lightboxImage) return;
      lightboxImage.src = button.dataset.image;
      lightboxImage.alt = button.querySelector('img')?.alt || 'Expanded gallery photograph';
      openModal(imageModal);
    });
  });

  document.querySelectorAll('[data-close="video"]').forEach((button) => {
    button.addEventListener('click', () => closeModal(videoModal, 'video'));
  });
  document.querySelectorAll('[data-close="image"]').forEach((button) => {
    button.addEventListener('click', () => closeModal(imageModal, 'image'));
  });

  [[videoModal, 'video'], [imageModal, 'image']].forEach(([modal, type]) => {
    if (!modal) return;
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal(modal, type);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (videoModal?.classList.contains('open')) closeModal(videoModal, 'video');
      if (imageModal?.classList.contains('open')) closeModal(imageModal, 'image');
      if (navigation?.classList.contains('open')) setMenu(false);
    }
  });
})();
