document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const navLinks = document.querySelectorAll('#mobileNav a, #navLinks a');
  const backToTop = document.getElementById('backToTop');
  const themeToggle = document.getElementById('themeToggle');
  const themeToggleMobile = document.getElementById('themeToggleMobile');

  function setTheme(isDark) {
    if (isDark) {
      html.classList.add('dark');
      html.classList.remove('light');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      html.classList.add('light');
      localStorage.setItem('theme', 'light');
    }
  }

  const savedTheme = localStorage.getItem('theme');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemDark)) {
    setTheme(true);
  } else {
    setTheme(false);
  }

  [themeToggle, themeToggleMobile].forEach(btn => {
    btn?.addEventListener('click', () => {
      setTheme(!html.classList.contains('dark'));
    });
  });

  const headerEl = document.querySelector('header.header');
  headerEl?.classList.remove('-translate-y-full');

  menuToggle?.addEventListener('click', () => {
    mobileNav.classList.toggle('hidden');
    if (!mobileNav.classList.contains('hidden')) {
      const links = mobileNav.querySelectorAll('a');
      links.forEach((link, i) => {
        link.style.opacity = '0';
        link.style.transform = 'translateX(-20px)';
        setTimeout(() => {
          link.style.transition = 'all 0.3s ease-out';
          link.style.opacity = '1';
          link.style.transform = 'translateX(0)';
        }, 50 + i * 50);
      });
    }
  });

  navLinks.forEach(link => link.addEventListener('click', () => {
    mobileNav.classList.add('hidden');
  }));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-8', 'scale-95');
        observer.unobserve(entry.target);
      }
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  const cards = document.querySelectorAll('.tilt-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const sections = Array.from(document.querySelectorAll('main section[id], section[id]'));
  const observedSections = sections.filter(sec =>
    document.querySelector(`#navLinks a[href='#${sec.id}'], #mobileNav a[href='#${sec.id}']`)
  );

  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      if (!id) return;
      if (entry.isIntersecting) {
        const siblings = document.querySelectorAll(`#navLinks a[href='#${id}'], #mobileNav a[href='#${id}']`);
        if (siblings.length) {
          document.querySelectorAll('#navLinks a, #mobileNav a').forEach(a => a.classList.remove('text-brand', 'font-bold'));
          siblings.forEach(el => el.classList.add('text-brand', 'font-bold'));
        }
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 });
  observedSections.forEach(sec => spy.observe(sec));

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) backToTop?.classList.remove('translate-y-20', 'opacity-0');
    else backToTop?.classList.add('translate-y-20', 'opacity-0');
  });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

window.openLightbox = function(src) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  
  if (!lightbox || !lightboxImg) return;
  
  lightboxImg.src = src;
  lightbox.classList.remove('hidden');
  
  void lightbox.offsetWidth;
  
  lightbox.classList.remove('opacity-0');
  lightboxImg.classList.remove('scale-95');
  lightboxImg.classList.add('scale-100');
  
  document.body.style.overflow = 'hidden';
};

window.closeLightbox = function() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  
  if (!lightbox) return;
  
  lightbox.classList.add('opacity-0');
  lightboxImg?.classList.remove('scale-100');
  lightboxImg?.classList.add('scale-95');
  
  setTimeout(() => {
    lightbox.classList.add('hidden');
    if (lightboxImg) lightboxImg.src = '';
    document.body.style.overflow = '';
  }, 300);
};
