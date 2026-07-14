/* =========================================================
   AA CLIQ PHOTOGRAPHY — Interactions
   ========================================================= */
 
document.addEventListener('DOMContentLoaded', () => {
 
  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
 
  /* ---------- Navbar scroll state ---------- */
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const onScroll = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
    backToTop.classList.toggle('is-visible', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
 
  /* ---------- Mobile menu ---------- */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  burgerBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    burgerBtn.setAttribute('aria-expanded', isOpen);
  });
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    burgerBtn.setAttribute('aria-expanded', 'false');
  }));
 
  /* ---------- Active nav link on scroll ---------- */
  const sections = ['home', 'portfolio', 'services', 'about', 'contact']
    .map(id => document.getElementById(id)).filter(Boolean);
  const navLinkEls = document.querySelectorAll('.navbar__links .nav-link');
  const setActiveLink = () => {
    let current = sections[0];
    sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 140) current = sec; });
    navLinkEls.forEach(link => {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + current.id);
    });
  };
  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();
 
  /* ---------- Hero parallax (soft) ---------- */
  const heroBg = document.getElementById('heroBg');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      heroBg.style.transform = `translateY(${y * 0.25}px)`;
    }
  }, { passive: true });
 
  /* ---------- Scroll-reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));
 
  // Safety net: force-reveal anything the observer missed (e.g. fast scrolls, screenshot tools)
  setTimeout(() => {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }, 3000);
 
  /* ---------- Back to top ---------- */
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
 
  /* =========================================================
     PORTFOLIO — data, render, filter, lightbox
     ========================================================= */
  const portfolioData = [
    { cat: 'wedding', tall: true,  src: 'assets/images/IMG_2754.JPG', alt: 'ahamad wedding' },
    { cat: 'birthday', tall: false, src: 'assets/images/IMG-20260712-WA0097.jpg', alt: 'child birthday party' },
    { cat: 'wedding', tall: true,  src: 'assets/images/IMG_2705.JPG', alt: 'Bride and groom wedding portrait' },
    { cat: 'wedding', tall: false, src: 'assets/images/IMG_2716.JPG', alt: 'Graduation portrait outdoors' },
    { cat: 'portrait', tall: true, src: 'assets/images/IMG-20260712-WA0121.jpg', alt: 'Studio portrait of a woman' },
    { cat: 'wedding', tall: false, src: 'assets/images/1000250184.jpg', alt: 'iros and saifa' },
    { cat: 'birthday', tall: true, src: 'assets/images/IMG-20260712-WA0103.jpg', alt: 'child birthday party' },
    { cat: 'portrait', tall: false, src: 'assets/images/IMG-20260712-WA0119.jpg', alt: 'wedding' },
    { cat: 'wedding', tall: true, src: 'assets/images/IMG_2693.JPG', alt: 'wedding' },
    { cat: 'wedding', tall: true, src: 'assets/images/1000254872.jpg', alt: '1000254872' },
    { cat: 'portrait', tall: false, src: 'assets/images/IMG_6312.JPG', alt: 'IMG 6312' },
    { cat: 'wedding', tall: true, src: 'assets/images/IMG-20260712-WA0096.jpg', alt: 'IMG 20260712 WA0096' },
    { cat: 'birthday', tall: false, src: 'assets/images/IMG-20260712-WA0101.jpg', alt: 'IMG 20260712 WA0101' },
    { cat: 'wedding', tall: true, src: 'assets/images/1001703045.jpg', alt: '1001703045' },
    { cat: 'wedding', tall: false, src: 'assets/images/IMG_2739.JPG', alt: 'IMG 2739' },
    { cat: 'wedding', tall: true, src: 'assets/images/1000250227.jpg', alt: '1000250227' },
    { cat: 'wedding', tall: true, src: 'assets/images/1001702933.jpg', alt: '1001702933' },
    { cat: 'birthday', tall: true, src: 'assets/images/IMG-20260712-WA0122.jpg', alt: 'IMG 20260712 WA0122' },
    { cat: 'wedding', tall: true, src: 'assets/images/1000254876.jpg', alt: '1000254876' },
    { cat: 'birthday', tall: true, src: 'assets/images/IMG-20260712-WA0126.jpg', alt: 'IMG 20260712 WA0126' },
    { cat: 'birthday', tall: true, src: 'assets/images/IMG-20260712-WA0128.jpg', alt: 'IMG 20260712 WA0128' },
    { cat: 'wedding', tall: true, src: 'assets/images/1000250201.jpg', alt: '1000250201' },
    { cat: 'wedding', tall: false, src: 'assets/images/1000250244.jpg', alt: '1000250244' },
    { cat: 'birthday', tall: true, src: 'assets/images/IMG-20260712-WA0102.jpg', alt: 'IMG 20260712 WA0102' },
    { cat: 'wedding', tall: true, src: 'assets/images/1001702851.jpg', alt: '1001702851' },
    { cat: 'wedding', tall: true, src: 'assets/images/IMG_2725.JPG', alt: 'IMG 2725' },
    { cat: 'couple', tall: true, src: 'assets/images/IMG_2278.JPG', alt: 'IMG 2278' },
    { cat: 'birthday', tall: true, src: 'assets/images/IMG-20260712-WA0100.jpg', alt: 'IMG 20260712 WA0100' },
    { cat: 'wedding', tall: true, src: 'assets/images/IMG-20260712-WA0130.jpg', alt: 'IMG 20260712 WA0130' },
    { cat: 'birthday', tall: true, src: 'assets/images/IMG-20260712-WA0098.jpg', alt: 'IMG 20260712 WA0098' },
    { cat: 'birthday', tall: true, src: 'assets/images/IMG-20260712-WA0128.jpg', alt: 'IMG 20260712 WA0128' },
    { cat: 'wedding', tall: true, src: 'assets/images/IMG-20260712-WA0115.jpg', alt: 'IMG 20260712 WA0115' },
    { cat: 'portrait', tall: true, src: 'assets/images/IMG-20260712-WA0120.jpg', alt: 'IMG 20260712 WA0120' },
    { cat: 'portrait', tall: true, src: 'assets/images/IMG_6317.JPG', alt: 'IMG 6317' },
    { cat: 'portrait', tall: true, src: 'assets/images/IMG_6304.JPG', alt: 'IMG 6304' },
    { cat: 'wedding', tall: true, src: 'assets/images/IMG_2774.JPG', alt: 'IMG 2774' },
    { cat: 'wedding', tall: true, src: 'assets/images/IMG_2730.JPG', alt: 'IMG 2730' },
    { cat: 'wedding', tall: true, src: 'assets/images/IMG_2787.JPG', alt: 'IMG 2787' }
 
  ];
  
 
  const catLabel = { 
    wedding: 'Wedding', portrait: 'Portrait', birthday: 'Birthday', events: 'Events',
    couple: 'Couple', graduation: 'Graduation', commercial: 'Commercial'
  };
 
  const masonry = document.getElementById('masonry');
 
  portfolioData.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'masonry-item';
    el.dataset.cat = item.cat;
    el.dataset.index = i;
    el.innerHTML = `
      <img src="${item.src}" alt="${item.alt}" loading="lazy">
      <div class="masonry-item__overlay">
        <span class="masonry-item__badge">${catLabel[item.cat]}</span>
        <span class="masonry-item__view">View Image &rarr;</span>
      </div>
    `;
    masonry.appendChild(el);
  });
 
  const masonryItems = Array.from(masonry.querySelectorAll('.masonry-item'));
 
  /* ---------- Filtering ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const filter = btn.dataset.filter;
      masonryItems.forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });
 
  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCounter = document.getElementById('lightboxCounter');
  let currentIndex = 0;
 
  function getVisibleItems() {
    return masonryItems.filter(item => !item.classList.contains('is-hidden'));
  }
 
  function openLightbox(index) {
    const visible = getVisibleItems();
    currentIndex = visible.findIndex(el => Number(el.dataset.index) === index);
    if (currentIndex === -1) currentIndex = 0;
    renderLightbox();
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
 
  function renderLightbox() {
    const visible = getVisibleItems();
    const idx = Number(visible[currentIndex].dataset.index);
    const item = portfolioData[idx];
    lightboxImg.src = item.src.replace('w=900', 'w=1600');
    lightboxImg.alt = item.alt;
    lightboxCounter.textContent = `${currentIndex + 1} / ${visible.length}`;
  }
 
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }
 
  masonryItems.forEach(item => {
    item.addEventListener('click', () => openLightbox(Number(item.dataset.index)));
  });
 
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
 
  document.getElementById('lightboxNext').addEventListener('click', () => {
    const visible = getVisibleItems();
    currentIndex = (currentIndex + 1) % visible.length;
    renderLightbox();
  });
 
  document.getElementById('lightboxPrev').addEventListener('click', () => {
    const visible = getVisibleItems();
    currentIndex = (currentIndex - 1 + visible.length) % visible.length;
    renderLightbox();
  });
 
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
    if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
  });
 
  /* =========================================================
     TESTIMONIAL SLIDER
     ========================================================= */
  const track = document.getElementById('testimonialTrack');
  const cards = track.querySelectorAll('.testimonial-card');
  const dotsWrap = document.getElementById('testimonialDots');
  let slideIndex = 0;
 
  cards.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    if (i === 0) dot.classList.add('is-active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
 
  const dots = dotsWrap.querySelectorAll('button');
 
  function goToSlide(i) {
    slideIndex = i;
    track.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach((d, di) => d.classList.toggle('is-active', di === i));
  }
 
  let testimonialTimer = setInterval(() => {
    goToSlide((slideIndex + 1) % cards.length);
  }, 5500);
 
  dotsWrap.addEventListener('click', () => {
    clearInterval(testimonialTimer);
    testimonialTimer = setInterval(() => goToSlide((slideIndex + 1) % cards.length), 5500);
  });
 
  /* =========================================================
     ANIMATED STAT COUNTERS
     ========================================================= */
  const statEls = document.querySelectorAll('.stat__number');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  statEls.forEach(el => statObserver.observe(el));
 
  function animateCount(el) {
    const target = Number(el.dataset.target);
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
 
  /* =========================================================
     CONTACT FORM — redirects to WhatsApp with prefilled enquiry
     ========================================================= */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  const WHATSAPP_NUMBER = '94763851665'; // AA CLIQ WhatsApp number, no + or spaces
 
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
 
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();
 
    const text =
      `New booking enquiry — AA CLIQ Photography\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `Message: ${message}`;
 
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
 
    formNote.textContent = 'Opening WhatsApp — send the message to confirm your enquiry.';
    window.open(waUrl, '_blank', 'noopener');
    contactForm.reset();
  });
 
});