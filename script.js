// ===== SCROLL ANIMATIONS =====
document.addEventListener('DOMContentLoaded', () => {
  // Intersection Observer for fade-in animations
  const fadeElements = document.querySelectorAll('.fade-in');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => fadeObserver.observe(el));


  // ===== BEFORE/AFTER SLIDER =====
  const sliderWrapper = document.getElementById('demo-slider');
  const sliderHandle = document.getElementById('slider-handle');
  const demoBefore = document.getElementById('demo-before');
  let isDragging = false;

  if (sliderWrapper && sliderHandle && demoBefore) {
    // Set the inner content width to match wrapper width
    const setInnerWidth = () => {
      const inner = demoBefore.querySelector('.demo-inner');
      if (inner) {
        inner.style.width = sliderWrapper.offsetWidth + 'px';
        inner.style.minWidth = sliderWrapper.offsetWidth + 'px';
      }
    };
    setInnerWidth();
    window.addEventListener('resize', setInnerWidth);

    const updateSlider = (clientX) => {
      const rect = sliderWrapper.getBoundingClientRect();
      let percentage = ((clientX - rect.left) / rect.width) * 100;
      percentage = Math.max(5, Math.min(95, percentage));

      demoBefore.style.width = percentage + '%';
      sliderHandle.style.left = percentage + '%';
    };

    sliderHandle.addEventListener('mousedown', (e) => {
      isDragging = true;
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (isDragging) {
        updateSlider(e.clientX);
      }
    });

    document.addEventListener('mouseup', () => {
      isDragging = false;
    });

    // Touch support
    sliderHandle.addEventListener('touchstart', (e) => {
      isDragging = true;
      e.preventDefault();
    });

    document.addEventListener('touchmove', (e) => {
      if (isDragging) {
        updateSlider(e.touches[0].clientX);
      }
    });

    document.addEventListener('touchend', () => {
      isDragging = false;
    });
  }


  // ===== EMBER PRESET SELECTOR =====
  const presets = document.querySelectorAll('.ember-preset');
  const emberPreview = document.getElementById('ember-preview');
  const previewLabel = document.getElementById('preview-label');
  const previewFilter = document.getElementById('preview-filter');

  const presetData = {
    candlelight: {
      name: 'Candlelight',
      mode: 'candlelight-mode',
      filter: 'filter: sepia(0.4) brightness(0.75) hue-rotate(-5deg);'
    },
    amber: {
      name: 'Amber',
      mode: 'amber-mode',
      filter: 'filter: sepia(0.6) brightness(0.68) hue-rotate(-10deg);'
    },
    ember: {
      name: 'Ember',
      mode: 'ember-mode',
      filter: 'filter: sepia(0.8) brightness(0.55) hue-rotate(-15deg) saturate(1.4);'
    }
  };

  presets.forEach(preset => {
    preset.addEventListener('click', () => {
      // Remove active state from all
      presets.forEach(p => p.classList.remove('active'));
      preset.classList.add('active');

      const key = preset.dataset.preset;
      const data = presetData[key];

      // Update preview
      emberPreview.className = 'ember-preview ' + data.mode;
      previewLabel.textContent = 'Preview · ' + data.name;
      previewFilter.textContent = data.filter;
    });
  });


  // ===== SMOOTH SCROLL FOR NAV LINKS =====
  const navLinks = document.querySelectorAll('.nav-links a, .footer-links a');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const navHeight = document.querySelector('.navbar').offsetHeight;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Ritual button in hero
  const ritualBtn = document.getElementById('hero-ritual');
  if (ritualBtn) {
    ritualBtn.addEventListener('click', () => {
      const target = document.getElementById('ritual');
      if (target) {
        const navHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  }


  // ===== NAVBAR BACKGROUND ON SCROLL =====
  const navbar = document.getElementById('navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      navbar.style.background = 'rgba(42, 37, 32, 0.95)';
      navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    } else {
      navbar.style.background = '';
      navbar.style.boxShadow = '';
    }

    lastScroll = currentScroll;
  });
});
