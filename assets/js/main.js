/* ============================================
   INFRANETIX SOLUTIONS — main.js
   ============================================ */

/* --- Navbar Scroll Effect --- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

/* --- Hamburger / Mobile Menu --- */
function toggleMenu() {
  const ham = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!ham || !menu) return;
  ham.classList.toggle('open');
  menu.classList.toggle('open');
}
// Close menu on outside click
document.addEventListener('click', (e) => {
  const ham = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (menu && ham && !ham.contains(e.target) && !menu.contains(e.target)) {
    ham.classList.remove('open');
    menu.classList.remove('open');
  }
});

/* --- Scroll To Top --- */
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  if (scrollTopBtn) {
    if (window.scrollY > 400) scrollTopBtn.classList.add('show');
    else scrollTopBtn.classList.remove('show');
  }
});

/* --- Animate on Scroll --- */
const animateEls = document.querySelectorAll('.animate-on-scroll');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('animated');
      observer.unobserve(el.target);
    }
  });
}, { threshold: 0.12 });
animateEls.forEach(el => observer.observe(el));

/* --- Speed Counter Animation (Hero) --- */
const speedEl = document.getElementById('speedCounter');
if (speedEl) {
  let count = 0;
  const target = 940;
  const duration = 2200;
  const step = target / (duration / 16);
  const interval = setInterval(() => {
    count += step;
    if (count >= target) { count = target; clearInterval(interval); }
    speedEl.textContent = Math.floor(count);
  }, 16);
}

/* --- Active Nav Link --- */
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.navbar-menu a, .mobile-menu a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});

/* --- Form Validation Helper --- */
function validateField(input, errorEl, message) {
  if (!input.value.trim()) {
    input.classList.add('error');
    if (errorEl) { errorEl.textContent = message; errorEl.classList.add('show'); }
    return false;
  }
  input.classList.remove('error');
  if (errorEl) errorEl.classList.remove('show');
  return true;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(phone.replace(/\s/g, ''));
}

/* --- Quote Form --- */
const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
  quoteForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'fullName', msg: 'Please enter your full name.' },
      { id: 'mobile', msg: 'Please enter your mobile number.' },
      { id: 'email', msg: 'Please enter your email address.' },
      { id: 'location', msg: 'Please enter your installation location.' },
      { id: 'serviceType', msg: 'Please select a service type.' },
      { id: 'bandwidth', msg: 'Please enter your required bandwidth.' },
      { id: 'usageType', msg: 'Please select your usage type.' },
    ];

    fields.forEach(f => {
      const input = document.getElementById(f.id);
      const err = document.getElementById(f.id + 'Error');
      if (input && !validateField(input, err, f.msg)) valid = false;
    });

    // Extra validations
    const mobileInput = document.getElementById('mobile');
    const mobileErr = document.getElementById('mobileError');
    if (mobileInput && mobileInput.value && !validatePhone(mobileInput.value)) {
      mobileInput.classList.add('error');
      if (mobileErr) { mobileErr.textContent = 'Please enter a valid 10-digit mobile number.'; mobileErr.classList.add('show'); }
      valid = false;
    }
    const emailInput = document.getElementById('email');
    const emailErr = document.getElementById('emailError');
    if (emailInput && emailInput.value && !validateEmail(emailInput.value)) {
      emailInput.classList.add('error');
      if (emailErr) { emailErr.textContent = 'Please enter a valid email address.'; emailErr.classList.add('show'); }
      valid = false;
    }

    if (!valid) return;

    // Save to localStorage
    const enquiry = {
      id: 'ENQ-' + Date.now(),
      date: new Date().toLocaleDateString('en-IN'),
      time: new Date().toLocaleTimeString('en-IN'),
      fullName: document.getElementById('fullName').value.trim(),
      mobile: mobileInput.value.trim(),
      email: emailInput.value.trim(),
      location: document.getElementById('location').value.trim(),
      serviceType: document.getElementById('serviceType').value,
      bandwidth: document.getElementById('bandwidth').value.trim(),
      usageType: document.getElementById('usageType').value,
      staticIP: document.getElementById('staticIP') ? document.getElementById('staticIP').value : 'No',
      sla: document.getElementById('sla') ? document.getElementById('sla').value : 'Standard',
      requirements: document.getElementById('requirements') ? document.getElementById('requirements').value.trim() : '',
      status: 'New',
      quotation: ''
    };

    const existing = JSON.parse(localStorage.getItem('infranetix_enquiries') || '[]');
    existing.push(enquiry);
    localStorage.setItem('infranetix_enquiries', JSON.stringify(existing));

    // Show success
    quoteForm.style.display = 'none';
    const success = document.getElementById('quoteSuccess');
    if (success) {
      success.style.display = 'block';
      success.innerHTML = `
        <div style="text-align:center;padding:40px 20px;">
          <div style="font-size:4rem;margin-bottom:20px;">✅</div>
          <h3 style="color:#10b981;margin-bottom:12px;">Enquiry Submitted Successfully!</h3>
          <p style="color:#64748b;margin-bottom:8px;">Your Reference ID: <strong style="color:#0066ff;">${enquiry.id}</strong></p>
          <p style="color:#64748b;margin-bottom:24px;">Our team will contact you within 24 hours with a customized quotation.</p>
          <a href="index.html" class="btn btn-primary">Back to Home</a>
        </div>
      `;
    }
  });
}

/* --- Contact Form --- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;
    const fields = [
      { id: 'cName', msg: 'Please enter your name.' },
      { id: 'cMobile', msg: 'Please enter your mobile.' },
      { id: 'cEmail', msg: 'Please enter your email.' },
      { id: 'cMessage', msg: 'Please enter your message.' },
    ];
    fields.forEach(f => {
      const input = document.getElementById(f.id);
      const err = document.getElementById(f.id + 'Error');
      if (input && !validateField(input, err, f.msg)) valid = false;
    });
    if (!valid) return;
    const success = document.getElementById('contactSuccess');
    if (success) { success.classList.add('show'); }
    contactForm.reset();
  });
}

/* --- Support Form --- */
const supportForm = document.getElementById('supportForm');
if (supportForm) {
  supportForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('sName');
    const mobile = document.getElementById('sMobile');
    const issue = document.getElementById('sIssue');
    const desc = document.getElementById('sDescription');
    let valid = true;
    if (name && !name.value.trim()) { name.classList.add('error'); valid = false; } else if (name) name.classList.remove('error');
    if (mobile && !mobile.value.trim()) { mobile.classList.add('error'); valid = false; } else if (mobile) mobile.classList.remove('error');
    if (issue && !issue.value) { issue.classList.add('error'); valid = false; } else if (issue) issue.classList.remove('error');
    if (desc && !desc.value.trim()) { desc.classList.add('error'); valid = false; } else if (desc) desc.classList.remove('error');
    if (!valid) return;
    const success = document.getElementById('supportSuccess');
    if (success) { success.classList.add('show'); }
    supportForm.reset();
  });
}

/* --- Smooth scroll for anchor links --- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* --- FAQ Accordion (shared) --- */
function toggleFaq(el) {
  const ans = el.nextElementSibling;
  const icon = el.querySelector('.faq-icon');
  const isOpen = ans.style.display === 'block';
  document.querySelectorAll('.faq-answer').forEach(a => a.style.display = 'none');
  document.querySelectorAll('.faq-icon').forEach(i => i.textContent = '+');
  if (!isOpen) { ans.style.display = 'block'; if (icon) icon.textContent = '−'; }
}

/* --- WhatsApp Selector Popup --- */
function showWASelector() {
  const popup = document.getElementById('waSelectorPopup');
  if (!popup) return;
  popup.style.display = popup.style.display === 'none' ? 'block' : 'none';
}

function closeWASelector() {
  const popup = document.getElementById('waSelectorPopup');
  if (popup) popup.style.display = 'none';
}

// Close popup if clicked outside
document.addEventListener('click', function(e) {
  const popup = document.getElementById('waSelectorPopup');
  const btn = document.querySelector('.whatsapp-btn');
  if (popup && btn && !popup.contains(e.target) && !btn.contains(e.target)) {
    popup.style.display = 'none';
  }
});
