import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import { WaterParticles } from './particles.js';

gsap.registerPlugin(ScrollTrigger);

// ==========================================================================
// 1. SMOOTH SCROLL (LENIS)
// ==========================================================================
const lenis = new Lenis({
  duration: 1.5,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
});

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// ==========================================================================
// 2. WATER PARTICLES
// ==========================================================================
const particlesCanvas = document.getElementById('particles-canvas');
if (particlesCanvas) {
  new WaterParticles(particlesCanvas);
}

// ==========================================================================
// 3. MOBILE NAVIGATION
// ==========================================================================
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileNav = document.getElementById('mobile-nav');
const mobileNavClose = document.getElementById('mobile-nav-close');

if (hamburgerBtn && mobileNav) {
  hamburgerBtn.addEventListener('click', () => {
    mobileNav.classList.add('is-open');
    lenis.stop();
  });
  
  const closeMobileNav = () => {
    mobileNav.classList.remove('is-open');
    lenis.start();
  };
  
  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMobileNav);
  
  // Close on link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });
}

// ==========================================================================
// 4. CINEMATIC GSAP TIMELINES
// ==========================================================================
window.addEventListener('load', () => {
    document.body.classList.remove('loading');

    // INITIAL LOAD — hero entrance
    const heroTl0 = gsap.timeline();
    heroTl0
      .from('.hero-subtitle', { opacity: 0, y: 20, duration: 1.2, delay: 0.3, ease: "power3.out" })
      .from('.hero-title', { opacity: 0, y: 30, duration: 1.5, ease: "power3.out" }, "-=0.8")
      .from('.hero-cta', { opacity: 0, y: 20, duration: 1, ease: "power3.out" }, "-=0.6");

    // A. HERO SHRINK REVEAL (The Awwwards Masking Effect)
    const heroTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.hero-sequence',
            start: "top top",
            end: "+=100%",
            scrub: true,
            pin: '.hero-pin-wrapper'
        }
    });

    heroTl.to('.hero-video-container', {
        scale: 0.55,
        borderRadius: "20px",
        ease: "none"
    }, 0)
    .to('.hero-ui', {
        opacity: 0,
        y: -50,
        ease: "none"
    }, 0)
    .to('.bg-typography', {
        yPercent: -20,
        ease: "none"
    }, 0);


    // B. 3D SECTION REVEALS
    const sections3d = gsap.utils.toArray('.gs-fade-3d');
    sections3d.forEach(el => {
        gsap.to(el, {
            opacity: 1,
            rotateX: 0,
            y: 0,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            clearProps: "transform"
        });
    });


    // C. HORIZONTAL SCROLL GALLERY
    const horizSection = document.querySelector('.horizontal-scroll-section');
    const horizWrapper = document.querySelector('.horizontal-wrapper');
    
    if (horizSection && horizWrapper) {
      let totalScrollWidth = 0;
      
      function calculateScroll() {
         totalScrollWidth = horizWrapper.scrollWidth - window.innerWidth;
         return totalScrollWidth;
      }

      gsap.to(horizWrapper, {
          x: () => `-${calculateScroll()}px`,
          ease: "none",
          scrollTrigger: {
              trigger: horizSection,
              start: "top top",
              end: () => `+=${calculateScroll()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
          }
      });

      // 3D Perspective on horizontal items
      const hItems = gsap.utils.toArray('.h-item');
      hItems.forEach((item, i) => {
          gsap.fromTo(item, {
              rotateY: 8,
              opacity: 0.6,
              scale: 0.95,
          }, {
              rotateY: 0,
              opacity: 1,
              scale: 1,
              ease: "power2.out",
              scrollTrigger: {
                  trigger: item,
                  containerAnimation: gsap.getById && gsap.getById('horizScroll'),
                  start: "left 80%",
                  end: "left 20%",
                  scrub: true,
                  // Using parent section scroll
              }
          });
      });
    }


    // D. GENERIC CONTENT FADES
    const reveals = gsap.utils.toArray('.gs-fade');
    reveals.forEach(el => {
        gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%", 
                toggleActions: "play none none reverse"
            }
        });
    });


    // E. COUNTER ANIMATION
    const counters = document.querySelectorAll('[data-target]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const suffix = target >= 1000 ? '+' : target === 100 ? '%' : '+';
        
        ScrollTrigger.create({
            trigger: counter,
            start: "top 85%",
            onEnter: () => {
                gsap.to(counter, {
                    duration: 2.5,
                    ease: "power2.out",
                    onUpdate: function() {
                        const progress = this.progress();
                        const current = Math.round(target * progress);
                        counter.textContent = current.toLocaleString() + suffix;
                    }
                });
            },
            once: true
        });
    });


    // F. TILT EFFECT ON SERVICE CARDS
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;
            
            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                duration: 0.4,
                ease: "power2.out",
                transformPerspective: 800
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.6,
                ease: "power3.out"
            });
        });
    });


    // G. PARALLAX EFFECTS
    // Subtle parallax on stats numbers
    const statNumbers = gsap.utils.toArray('.stat-number');
    statNumbers.forEach(num => {
        gsap.to(num, {
            yPercent: -15,
            ease: "none",
            scrollTrigger: {
                trigger: num,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            }
        });
    });
});

// ==========================================================================
// 5. MODAL LOGIC
// ==========================================================================
const triggers = document.querySelectorAll('[data-modal-target]');
const closeBtn = document.getElementById('modal-close');
const modal = document.getElementById('booking-modal');

if (modal) {
  const openModal = (e) => {
    e.preventDefault();
    modal.classList.add('is-open');
    lenis.stop();
    
    // GSAP entrance
    gsap.fromTo('.modal-window', {
      scale: 0.9,
      opacity: 0,
      y: 30
    }, {
      scale: 1,
      opacity: 1,
      y: 0,
      duration: 0.5,
      ease: "power3.out"
    });
  };

  const closeModal = () => {
    gsap.to('.modal-window', {
      scale: 0.9,
      opacity: 0,
      y: 30,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => {
        modal.classList.remove('is-open');
        lenis.start();
      }
    });
  };

  triggers.forEach(btn => btn.addEventListener('click', openModal));
  if(closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  
  // Form submission
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      
      btn.textContent = 'ОТПРАВЛЕНО ✓';
      btn.style.background = '#1DA1F2';
      btn.style.color = '#fff';
      
      setTimeout(() => {
        if(form.id === 'modal-form') { closeModal(); }
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.color = '';
        form.reset();
      }, 2000);
    });
  });
}
