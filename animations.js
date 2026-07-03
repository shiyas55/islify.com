document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Progress Bar
  const progress = document.createElement('div');
  progress.id = 'scroll-progress';
  document.body.appendChild(progress);

  window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (windowHeight > 0) {
      const scrolled = (window.scrollY / windowHeight) * 100;
      progress.style.width = scrolled + '%';
    }
  });

  // 2. Sticky Header Shadow on Scroll
  const desktopHeader = document.querySelector('.desktop-header');
  const mHeader = document.querySelector('.m-header');

  const handleHeaderScroll = () => {
    const isScrolled = window.scrollY > 10;
    if (desktopHeader) {
      desktopHeader.classList.toggle('header-scrolled', isScrolled);
    }
    if (mHeader) {
      mHeader.classList.toggle('header-scrolled', isScrolled);
    }
  };
  window.addEventListener('scroll', handleHeaderScroll);
  handleHeaderScroll(); // Init status

  // 3. Scroll Reveal Observer
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => revealObserver.observe(el));

  // 4. Smooth FAQ Accordion Transition
  document.querySelectorAll('details.faq-item').forEach(details => {
    const summary = details.querySelector('summary');
    const content = details.querySelector('.faq-answer');
    if (!summary || !content) return;

    summary.addEventListener('click', (e) => {
      e.preventDefault();
      
      if (details.hasAttribute('open')) {
        // Slide up animation
        const height = content.scrollHeight;
        content.style.height = height + 'px';
        content.offsetHeight; // trigger reflow
        content.style.height = '0px';
        content.style.opacity = '0';
        
        const onTransitionEnd = (evt) => {
          if (evt.propertyName === 'height') {
            details.removeAttribute('open');
            content.style.height = '';
            content.style.opacity = '';
            content.removeEventListener('transitionend', onTransitionEnd);
          }
        };
        content.addEventListener('transitionend', onTransitionEnd);
      } else {
        // Slide down animation
        details.setAttribute('open', '');
        const height = content.scrollHeight;
        content.style.height = '0px';
        content.style.opacity = '0';
        content.offsetHeight; // trigger reflow
        content.style.height = height + 'px';
        content.style.opacity = '1';
        
        const onTransitionEnd = (evt) => {
          if (evt.propertyName === 'height') {
            content.style.height = '';
            content.style.opacity = '';
            content.removeEventListener('transitionend', onTransitionEnd);
          }
        };
        content.addEventListener('transitionend', onTransitionEnd);
      }
    });
  });

  // 5. Mobile Footer Accordion Toggles
  const accordionHeaders = document.querySelectorAll('.footer-accordion-header');
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        const parentCol = header.closest('.footer-col');
        if (!parentCol) return;
        
        document.querySelectorAll('.footer-col').forEach(col => {
          if (col !== parentCol) {
            col.classList.remove('expanded');
          }
        });
        
        parentCol.classList.toggle('expanded');
      }
    });
  });
});

// 6. Global Success Toast function
window.showSuccessToast = function(message) {
  let toast = document.getElementById('success-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'success-toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #38a169; margin-right: 8px;"></i> ${message}`;
  toast.offsetHeight; // trigger reflow
  toast.classList.add('show');
  
  if (toast.timeoutId) {
    clearTimeout(toast.timeoutId);
  }
  
  toast.timeoutId = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
};

// 7. Global Cart Badge Bounce function
window.bounceCartBadges = function() {
  const badges = document.querySelectorAll('.cart-badge, .m-cart-badge, #mobile-cart-badge');
  badges.forEach(badge => {
    badge.classList.remove('cart-badge-bounce');
    badge.offsetHeight; // force reflow
    badge.classList.add('cart-badge-bounce');
  });
};
