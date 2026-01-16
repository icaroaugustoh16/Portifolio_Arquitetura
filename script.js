/* ===========================================
   RODRIGO PELLENZ ARQUITETURA - JAVASCRIPT
   Clean & Professional Interactions
   =========================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize loader first
  initLoader();
  
  // Initialize all modules
  initScrollProgress();
  initNavigation();
  initSmoothScroll();
  initScrollAnimations();
  initParallax();
  initPortfolioFilter();
  initPortfolio3DTilt();
  initMagneticButtons();
  initContactForm();
  initHeaderScroll();
  initComparisonSlider();
  initImageLazyLoad();
  initTimelineAnimation();
  initDarkMode();
  initStatsCounter();
  initGLightbox();
  initSubtleAnimations();
  initBackToTop();
  
  // Trigger reveal animations on load
  setTimeout(() => {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('visible');
      }
    });
  }, 100);
});

/* ============ LOADER ============ */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  
  // Carregamento mais rápido
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.classList.add('loaded');
    }, 500); // Reduzido de 800ms para 500ms
  });
  
  // Fallback mais rápido
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.add('loaded');
  }, 1500); // Reduzido de 2000ms para 1500ms
}

/* ============ SUBTLE ANIMATIONS (GSAP) ============ */
function initSubtleAnimations() {
  // Verificar se GSAP está disponível
  if (typeof gsap === 'undefined') return;
  
  // Registrar ScrollTrigger
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  } else {
    return;
  }
  
  // Hero Animation - Mais impactante
  const heroElements = document.querySelector('.hero-content');
  if (heroElements) {
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" }});
    
    heroTl.from(".hero-label", { 
      y: 30, 
      opacity: 0, 
      duration: 0.8,
      delay: 0.3
    })
    .from(".title-line", { 
      y: 80, 
      opacity: 0, 
      stagger: 0.15,
      duration: 1
    }, "-=0.4")
    .from(".hero-description", { 
      y: 30, 
      opacity: 0, 
      duration: 0.7 
    }, "-=0.5")
    .from(".hero-cta .btn", { 
      y: 25, 
      opacity: 0, 
      stagger: 0.12,
      duration: 0.6
    }, "-=0.4")
    .from(".scroll-indicator", {
      y: 20,
      opacity: 0,
      duration: 0.5
    }, "-=0.2");
  }
  
  // Animações de reveal mais sofisticadas
  gsap.utils.toArray('.reveal').forEach((el) => {
    gsap.fromTo(el, 
      { 
        y: 50, 
        opacity: 0,
        scale: 0.98
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
  
  // Stats - animação em cascata
  gsap.utils.toArray('.stat-item').forEach((stat, i) => {
    gsap.fromTo(stat,
      { y: 40, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        delay: i * 0.12,
        ease: 'back.out(1.2)',
        scrollTrigger: {
          trigger: '.stats-bar',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
  
  // Portfolio items - entrada com efeito
  gsap.utils.toArray('.portfolio-item').forEach((item, i) => {
    gsap.fromTo(item,
      { 
        y: 60, 
        opacity: 0,
        scale: 0.92
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.7,
        delay: (i % 2) * 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
  
  // Section headers - entrada elegante
  gsap.utils.toArray('.section-header').forEach((header) => {
    const label = header.querySelector('.section-label');
    const title = header.querySelector('h2');
    const desc = header.querySelector('p');
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: header,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });
    
    if (label) tl.from(label, { y: 20, opacity: 0, duration: 0.5 });
    if (title) tl.from(title, { y: 30, opacity: 0, duration: 0.6 }, "-=0.3");
    if (desc) tl.from(desc, { y: 20, opacity: 0, duration: 0.5 }, "-=0.3");
  });
  
  // Timeline items - entrada sequencial
  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.fromTo(item,
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        delay: i * 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
  
  // Skills grid - entrada em grid
  gsap.utils.toArray('.skill-item').forEach((skill, i) => {
    gsap.fromTo(skill,
      { y: 20, opacity: 0, scale: 0.8 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.4,
        delay: i * 0.05,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: '.skills-grid',
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
  
  // Contact items - entrada lateral
  gsap.utils.toArray('.contact-item').forEach((item, i) => {
    gsap.fromTo(item,
      { x: -40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.5,
        delay: i * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
  
  // Testimonial cards
  gsap.utils.toArray('.testimonial-card').forEach((card, i) => {
    gsap.fromTo(card,
      { y: 50, opacity: 0, rotateX: 10 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 0.7,
        delay: i * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });
}

/* ============ SCROLL PROGRESS ============ */
function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgress');
  if (!progressBar) return;
  
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = `${progress}%`;
  }
  
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

/* ============ NAVIGATION ============ */
function initNavigation() {
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');

  // Mobile menu toggle
  menuToggle?.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
  });

  // Close menu when clicking on a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle?.classList.remove('active');
      nav?.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Active link on scroll (only on index page)
  if (document.querySelectorAll('section[id]').length > 1) {
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
      const scrollY = window.scrollY;

      sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 120;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => link.classList.remove('active'));
          navLink?.classList.add('active');
        }
      });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();
  }
}

/* ============ SMOOTH SCROLL ============ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');

      if (href === '#') return;

      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
        const targetPosition = target.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ============ SCROLL ANIMATIONS ============ */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if (!animatedElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  animatedElements.forEach(element => {
    observer.observe(element);
  });
}

/* ============ PORTFOLIO FILTER ============ */
function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll('.category-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item[data-category]');

  if (!filterButtons.length || !portfolioItems.length) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      // Update active button with smooth transition
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Filter items with enhanced animation
      let visibleIndex = 0;

      portfolioItems.forEach((item, index) => {
        const category = item.dataset.category;
        const shouldShow = filter === 'all' || category === filter;

        if (shouldShow) {
          item.style.display = 'block';
          item.style.opacity = '0';
          item.style.transform = 'translateY(30px) scale(0.9)';

          setTimeout(() => {
            item.style.transition = 'all 0.6s cubic-bezier(0.19, 1, 0.22, 1)';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0) scale(1)';
          }, visibleIndex * 100);

          visibleIndex++;
        } else {
          item.style.transition = 'all 0.4s ease';
          item.style.opacity = '0';
          item.style.transform = 'translateY(-20px) scale(0.8)';

          setTimeout(() => {
            item.style.display = 'none';
          }, 400);
        }
      });
    });
  });
}

/* ============ COMPARISON SLIDER (BEFORE/AFTER) ============ */
function initComparisonSlider() {
  const slider = document.getElementById('comparisonSlider');
  if (!slider) return;

  const handle = document.getElementById('comparisonHandle');
  const afterImage = slider.querySelector('.after-image');

  let isDragging = false;
  let sliderRect = slider.getBoundingClientRect();

  // Update slider rect on resize
  window.addEventListener('resize', () => {
    sliderRect = slider.getBoundingClientRect();
  }, { passive: true });

  // Get position from event (mouse or touch)
  function getPositionX(e) {
    return e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
  }

  // Update slider position with liquid motion
  function updateSliderPosition(clientX) {
    sliderRect = slider.getBoundingClientRect();
    let position = ((clientX - sliderRect.left) / sliderRect.width) * 100;

    // Clamp between 2% and 98%
    position = Math.max(2, Math.min(98, position));

    // Apply with CSS custom property for smooth interpolation
    handle.style.left = `${position}%`;
    afterImage.style.clipPath = `inset(0 ${100 - position}% 0 0)`;
  }

  // Start dragging
  function startDrag(e) {
    isDragging = true;
    slider.style.cursor = 'grabbing';
    updateSliderPosition(getPositionX(e));
    e.preventDefault();
  }

  // During drag
  function onDrag(e) {
    if (!isDragging) return;

    // Use requestAnimationFrame for liquid motion
    requestAnimationFrame(() => {
      updateSliderPosition(getPositionX(e));
    });
  }

  // End drag
  function endDrag() {
    isDragging = false;
    slider.style.cursor = 'ew-resize';
  }

  // Mouse events
  slider.addEventListener('mousedown', startDrag);
  window.addEventListener('mousemove', onDrag, { passive: true });
  window.addEventListener('mouseup', endDrag);

  // Touch events
  slider.addEventListener('touchstart', startDrag, { passive: false });
  window.addEventListener('touchmove', onDrag, { passive: true });
  window.addEventListener('touchend', endDrag);

  // Click to move
  slider.addEventListener('click', (e) => {
    if (!isDragging) {
      updateSliderPosition(e.clientX);
    }
  });

  // Keyboard accessibility
  slider.setAttribute('tabindex', '0');
  slider.setAttribute('role', 'slider');
  slider.setAttribute('aria-label', 'Comparação antes e depois');
  slider.setAttribute('aria-valuemin', '0');
  slider.setAttribute('aria-valuemax', '100');
  slider.setAttribute('aria-valuenow', '50');

  slider.addEventListener('keydown', (e) => {
    const currentLeft = parseFloat(handle.style.left) || 50;
    let newPosition = currentLeft;

    if (e.key === 'ArrowLeft') {
      newPosition = Math.max(2, currentLeft - 5);
    } else if (e.key === 'ArrowRight') {
      newPosition = Math.min(98, currentLeft + 5);
    }

    if (newPosition !== currentLeft) {
      e.preventDefault();
      handle.style.left = `${newPosition}%`;
      afterImage.style.clipPath = `inset(0 ${100 - newPosition}% 0 0)`;
      slider.setAttribute('aria-valuenow', Math.round(newPosition));
    }
  });
}

/* ============ CONTACT FORM ============ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // Real-time validation
  const inputs = form.querySelectorAll('.form-input, .form-textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        validateField(input);
      }
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    // Validate all fields
    let isValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) {
        isValid = false;
      }
    });

    if (!isValid) {
      showNotification('Por favor, corrija os erros no formulário.', 'error');
      return;
    }

    // Get form values
    const formData = {
      name: document.getElementById('name')?.value,
      phone: document.getElementById('phone')?.value,
      email: document.getElementById('email')?.value,
      projectType: document.getElementById('project-type')?.value,
      message: document.getElementById('message')?.value
    };

    // Simulate form submission
    const submitButton = form.querySelector('button[type="submit"]');
    const originalHTML = submitButton.innerHTML;
    submitButton.innerHTML = '<span style="opacity: 0.7;">Enviando...</span>';
    submitButton.disabled = true;
    submitButton.style.pointerEvents = 'none';

    setTimeout(() => {
      showNotification('Mensagem enviada com sucesso! Entrarei em contato em breve.', 'success');
      form.reset();
      inputs.forEach(input => {
        input.classList.remove('error', 'success');
        const errorMsg = input.closest('.form-group')?.querySelector('.form-error-message');
        if (errorMsg) errorMsg.remove();
      });
      submitButton.innerHTML = originalHTML;
      submitButton.disabled = false;
      submitButton.style.pointerEvents = '';
    }, 1800);
  });

  // Phone mask with Brazilian format
  const phoneInput = document.getElementById('phone');
  phoneInput?.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length <= 11) {
      if (value.length > 6) {
        value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
      } else if (value.length > 2) {
        value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
      } else if (value.length > 0) {
        value = `(${value}`;
      }
    }

    e.target.value = value;
  });
}

function validateField(input) {
  const formGroup = input.closest('.form-group');
  let errorMsg = formGroup?.querySelector('.form-error-message');
  
  // Remove previous error message
  if (errorMsg) {
    errorMsg.remove();
  }

  // Reset classes
  input.classList.remove('error', 'success');

  // Validation rules
  const value = input.value.trim();
  let isValid = true;
  let message = '';

  if (input.hasAttribute('required') && !value) {
    isValid = false;
    message = 'Este campo é obrigatório.';
  } else if (input.type === 'email' && value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      isValid = false;
      message = 'Por favor, insira um e-mail válido.';
    }
  } else if (input.id === 'phone' && value) {
    const phoneDigits = value.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      isValid = false;
      message = 'Telefone deve ter no mínimo 10 dígitos.';
    }
  } else if (input.id === 'message' && value && value.length < 10) {
    isValid = false;
    message = 'A mensagem deve ter no mínimo 10 caracteres.';
  }

  if (!isValid) {
    input.classList.add('error');
    formGroup?.classList.add('error');
    
    // Add error message
    errorMsg = document.createElement('span');
    errorMsg.className = 'form-error-message';
    errorMsg.textContent = message;
    input.after(errorMsg);
  } else if (value) {
    input.classList.add('success');
    formGroup?.classList.remove('error');
  }

  return isValid;
}

/* ============ NOTIFICATION ============ */
function showNotification(message, type = 'success') {
  // Remove existing notifications
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <span>${message}</span>
    <button class="notification-close" aria-label="Fechar">&times;</button>
  `;

  // Add styles
  const bgColor = type === 'success' ? '#0D0D0D' : '#B91C1C';
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 24px;
    padding: 18px 24px;
    background: ${bgColor};
    color: #FAFAFA;
    display: flex;
    align-items: center;
    gap: 16px;
    z-index: 9999;
    max-width: 400px;
    font-size: 0.9rem;
    animation: notificationSlideIn 0.4s cubic-bezier(0.19, 1, 0.22, 1);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  `;

  // Add animation keyframes
  if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      @keyframes notificationSlideIn {
        from {
          transform: translateX(120%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes notificationSlideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(120%);
          opacity: 0;
        }
      }
      .notification-close {
        background: none;
        border: none;
        color: rgba(255, 255, 255, 0.6);
        font-size: 22px;
        cursor: pointer;
        padding: 0;
        line-height: 1;
        transition: color 0.2s ease;
      }
      .notification-close:hover {
        color: #fff;
      }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(notification);

  // Close button
  notification.querySelector('.notification-close').addEventListener('click', () => {
    notification.style.animation = 'notificationSlideOut 0.3s cubic-bezier(0.19, 1, 0.22, 1) forwards';
    setTimeout(() => notification.remove(), 300);
  });

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.animation = 'notificationSlideOut 0.3s cubic-bezier(0.19, 1, 0.22, 1) forwards';
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

/* ============ HEADER SCROLL EFFECT ============ */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  // Skip if header already has scrolled class (project page)
  if (header.classList.contains('scrolled')) return;

  let lastScroll = 0;
  let ticking = false;

  function updateHeader() {
    const currentScroll = window.scrollY;

    if (currentScroll > 80) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });
}

/* ============ PARALLAX EFFECT ============ */
function initParallax() {
  const heroImage = document.querySelector('.hero-bg img');
  if (!heroImage) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
          // Efeito parallax mais perceptível
          const parallaxSpeed = 0.5;
          const scale = 1.1 + (scrolled * 0.0001);
          heroImage.style.transform = `scale(${Math.min(scale, 1.2)}) translateY(${scrolled * parallaxSpeed}px)`;
          
          // Fade out gradual do hero content
          const heroContent = document.querySelector('.hero-content');
          if (heroContent && scrolled < window.innerHeight * 0.6) {
            const opacity = 1 - (scrolled / (window.innerHeight * 0.6));
            heroContent.style.opacity = Math.max(opacity, 0);
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
          }
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ============ PORTFOLIO 3D TILT ============ */
function initPortfolio3DTilt() {
  const items = document.querySelectorAll('.portfolio-item');
  
  items.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;
      
      item.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    item.addEventListener('mouseleave', () => {
      item.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
  });
}

/* ============ MAGNETIC BUTTONS ============ */
function initMagneticButtons() {
  const magnetics = document.querySelectorAll('.magnetic');
  
  magnetics.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
      
      const span = el.querySelector('span');
      if (span) {
        span.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
      }
    });
    
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0, 0)';
      const span = el.querySelector('span');
      if (span) {
        span.style.transform = 'translate(0, 0)';
      }
    });
  });
}

/* ============ IMAGE LAZY LOAD ============ */
function initImageLazyLoad() {
  const images = document.querySelectorAll('img');
  
  images.forEach(img => {
    if (img.complete) {
      img.classList.add('loaded');
    } else {
      img.addEventListener('load', () => {
        img.classList.add('loaded');
      });
    }
  });
}

/* ============ TIMELINE ANIMATION ============ */
function initTimelineAnimation() {
  const timelineItems = document.querySelectorAll('.timeline-item');
  
  if (!timelineItems.length) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  });
  
  timelineItems.forEach(item => observer.observe(item));
}

/* ============ DARK MODE ============ */
function initDarkMode() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
  }

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Save theme preference
    const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
  });
}

/* ============ STATS COUNTER ANIMATION ============ */
function initStatsCounter() {
  const stats = document.querySelectorAll('.stat-number');
  if (!stats.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5
  };

  const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
      }
    };

    updateCounter();
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  stats.forEach(stat => observer.observe(stat));
}

/* ============ GLIGHTBOX INITIALIZATION ============ */
function initGLightbox() {
  if (typeof GLightbox === 'undefined') return;

  const lightbox = GLightbox({
    selector: '.glightbox',
    touchNavigation: true,
    loop: true,
    autoplayVideos: false,
    closeButton: true,
    closeOnOutsideClick: true,
    openEffect: 'zoom',
    closeEffect: 'fade',
    slideEffect: 'slide',
    moreLength: 0,
    skin: 'modern'
  });
}

/* ============ BACK TO TOP BUTTON ============ */
function initBackToTop() {
  const backToTopBtn = document.getElementById('backToTop');
  if (!backToTopBtn) return;
  
  // Show/hide button based on scroll position
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });
  
  // Scroll to top on click
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

