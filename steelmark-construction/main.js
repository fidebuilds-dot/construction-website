document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // MOBILE NAVIGATION MENU
  // ==========================================
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close mobile menu when links are clicked
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // ==========================================
  // PORTFOLIO FILTERING
  // ==========================================
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-grid .project-card');

  if (filterTabs.length > 0 && projectCards.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Toggle Active Tab Style
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filterValue = tab.getAttribute('data-filter');

        projectCards.forEach(card => {
          const projectCategory = card.getAttribute('data-category');

          if (filterValue === 'all' || filterValue === projectCategory) {
            // Show card
            card.style.display = 'flex';
            // Trigger quick animation re-render
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 10);
          } else {
            // Hide card
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 200); // match transition speed
          }
        });
      });
    });
  }

  // ==========================================
  // FAQ ACCORDION TRANSITIONS
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');

  if (faqItems.length > 0) {
    faqItems.forEach(item => {
      const button = item.querySelector('.faq-question-btn');
      const answer = item.querySelector('.faq-answer');

      if (button && answer) {
        button.addEventListener('click', () => {
          const isActive = item.classList.contains('active');

          // Close all FAQ items first
          faqItems.forEach(otherItem => {
            otherItem.classList.remove('active');
            const otherAnswer = otherItem.querySelector('.faq-answer');
            if (otherAnswer) {
              otherAnswer.style.maxHeight = null;
            }
          });

          // Open current item if it wasn't already active
          if (!isActive) {
            item.classList.add('active');
            // Dynamically set max-height based on content height
            answer.style.maxHeight = answer.scrollHeight + 'px';
          }
        });
      }
    });
  }

  // ==========================================
  // CONTACT FORM SIMULATION
  // ==========================================
  const contactForm = document.getElementById('steelmark-contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Get fields for validation/processing
      const name = document.getElementById('full-name').value.trim();
      const email = document.getElementById('email-address').value.trim();
      const phone = document.getElementById('phone-number').value.trim();
      const projectType = document.getElementById('project-type').value;

      if (!name || !email || !phone) {
        alert('Please fill out all required fields.');
        return;
      }

      // Simulate network request
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending Request...';
      submitBtn.disabled = true;

      setTimeout(() => {
        // Show success Toast Notification
        const toast = document.getElementById('success-toast');
        if (toast) {
          toast.classList.add('show');
          setTimeout(() => {
            toast.classList.remove('show');
          }, 4000);
        }

        // Reset Form
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }
});
