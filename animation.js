document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       CUSTOM CURSOR MOVEMENT
       ========================================================================== */
    const cursor = document.getElementById('custom-cursor');
    
    // Only track cursor on non-touch devices
    if (window.matchMedia('(hover: hover)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        });

        // Hover scale effects on clickable elements
        const clickables = document.querySelectorAll('a, button, .nav-plank, .polaroid-card, .highlight-card, .close-modal-btn');
        clickables.forEach(item => {
            item.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                const path = cursor.querySelector('path');
                if (path) path.setAttribute('fill', '#f59e0b');
            });
            item.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                const path = cursor.querySelector('path');
                if (path) path.setAttribute('fill', 'none');
            });
        });
    } else {
        if (cursor) cursor.style.display = 'none';
    }

    /* ==========================================================================
       3D TILT EFFECT FOR POLAROIDS & CARDS
       ========================================================================== */
    const tiltElements = document.querySelectorAll('.tilt-element');
    
    tiltElements.forEach(elem => {
        elem.addEventListener('mousemove', (e) => {
            const rect = elem.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within element
            const y = e.clientY - rect.top;  // y position within element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation angles (max 15 degrees)
            const rotateX = ((centerY - y) / centerY) * 12;
            const rotateY = ((x - centerX) / centerX) * 12;
            
            // Apply transformations
            const card = elem.querySelector('.polaroid-card') || elem.querySelector('.highlight-card') || elem.querySelector('.qr-polaroid');
            if (card) {
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                card.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2 + 15}px 30px rgba(120, 53, 15, 0.22)`;
            }
        });
        
        elem.addEventListener('mouseleave', () => {
            const card = elem.querySelector('.polaroid-card') || elem.querySelector('.highlight-card') || elem.querySelector('.qr-polaroid');
            if (card) {
                // Return to original state defined in CSS
                card.style.transform = '';
                card.style.boxShadow = '';
            }
        });
    });

    /* ==========================================================================
       GSAP INTRODUCTION & IN-VIEW ANIMATIONS
       ========================================================================== */
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // 1. Initial Page Load Animations (Navbar Wooden Planks Swinging In)
    const navPlanks = document.querySelectorAll('.nav-item-wrapper');
    gsap.from(navPlanks, {
        y: -100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "back.out(2)",
        onComplete: () => {
            // Once introduction finishes, let standard CSS swing animation run
            navPlanks.forEach(plank => plank.style.animationPlayState = 'running');
        }
    });

    // Hero main content landing
    gsap.from('.cafe-main-title', {
        opacity: 0,
        y: 40,
        duration: 1,
        delay: 0.5,
        ease: "power2.out"
    });
    
    gsap.from('.cafe-tagline', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.7,
        ease: "power2.out"
    });

    gsap.from('.hero-action-buttons', {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.9,
        ease: "power2.out"
    });

    // Left and Right polaroids swooping in
    gsap.from('.left-polaroid', {
        x: -200,
        opacity: 0,
        rotation: -25,
        duration: 1.4,
        delay: 0.4,
        ease: "power3.out"
    });

    gsap.from('.right-polaroid', {
        x: 200,
        opacity: 0,
        rotation: 25,
        duration: 1.4,
        delay: 0.4,
        ease: "power3.out"
    });

    // Cafe building sketch growing
    gsap.from('.cafe-building-illustration', {
        scale: 0,
        opacity: 0,
        duration: 1.2,
        delay: 1.1,
        ease: "elastic.out(1, 0.75)"
    });

    // 2. Scroll Trigger Animations for Highlight Cards
    gsap.from('.highlight-card', {
        scrollTrigger: {
            trigger: '.highlight-cards-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "back.out(1.5)"
    });

    // 3. Scroll Trigger Animations for Menu categories
    gsap.from('.menu-category-card', {
        scrollTrigger: {
            trigger: '.menu-layout-grid',
            start: 'top 80%'
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });

    // QR Banner
    gsap.from('.qr-menu-banner', {
        scrollTrigger: {
            trigger: '.qr-menu-banner',
            start: 'top 85%'
        },
        scale: 0.95,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });

    // About section cards
    gsap.from('.about-info-panel', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 75%'
        },
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from('.about-polaroid', {
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 75%'
        },
        x: 100,
        opacity: 0,
        rotation: 15,
        duration: 1,
        ease: "power3.out"
    });

    // Gallery Polaroids staggered entrance
    gsap.from('.gallery-item', {
        scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 80%'
        },
        y: 80,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "back.out(1.2)"
    });

    // Contact info and Map elements
    gsap.from('.contact-info-panel', {
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 80%'
        },
        x: -80,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out"
    });

    gsap.from('.map-polaroid-frame', {
        scrollTrigger: {
            trigger: '.contact-section',
            start: 'top 80%'
        },
        x: 80,
        opacity: 0,
        rotation: -10,
        duration: 0.9,
        ease: "power2.out"
    });

    /* ==========================================================================
       FLOATING SCRAPBOOK PARTICLES SYSTEM
       ========================================================================== */
    const particleColors = ['#fbcfe8', '#fef08a', '#d1fae5', '#ffedd5'];
    const particleSymbols = ['♥', '★', '✿', '🍃'];
    
    function createParticle() {
        const particle = document.createElement('div');
        const symbol = particleSymbols[Math.floor(Math.random() * particleSymbols.length)];
        const color = particleColors[Math.floor(Math.random() * particleColors.length)];
        
        particle.innerText = symbol;
        particle.style.position = 'absolute';
        particle.style.color = color;
        particle.style.fontSize = `${Math.random() * 15 + 10}px`;
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1';
        particle.style.userSelect = 'none';
        particle.style.left = `${Math.random() * 95}%`;
        
        // Randomly place particles across the document height
        const docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        particle.style.top = `${Math.random() * docHeight}px`;
        particle.style.opacity = Math.random() * 0.4 + 0.1;
        
        document.body.appendChild(particle);
        
        // Drift animation
        const xOffset = (Math.random() - 0.5) * 50;
        gsap.to(particle, {
            y: `-=${Math.random() * 150 + 100}`,
            x: `+=${xOffset}`,
            opacity: 0,
            duration: Math.random() * 6 + 4,
            ease: "sine.inOut",
            onComplete: () => {
                particle.remove();
                createParticle(); // Maintain constant particles
            }
        });
    }

    // Seed initial particles
    for (let i = 0; i < 25; i++) {
        createParticle();
    }

    /* ==========================================================================
       QR MENU MODAL INTERACTION
       ========================================================================== */
    const qrModal = document.getElementById('qr-modal');
    const openModalBtns = document.querySelectorAll('.open-qr-modal, .qr-polaroid');
    const closeModalBtn = document.querySelector('.close-modal-btn');
    
    function openModal() {
        qrModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    }
    
    function closeModal() {
        qrModal.classList.remove('active');
        document.body.style.overflow = ''; // Resume scrolling
    }
    
    openModalBtns.forEach(btn => btn.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
    }));
    
    closeModalBtn.addEventListener('click', closeModal);
    qrModal.addEventListener('click', (e) => {
        if (e.target === qrModal) {
            closeModal();
        }
    });

    // Close modal on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && qrModal.classList.contains('active')) {
            closeModal();
        }
    });

    /* ==========================================================================
       SCROLL-ACTIVE STATE FOR ROPE NAVBAR
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navPlanksList = document.querySelectorAll('.nav-plank');
    
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -40% 0px', // Trigger activation when section reaches middle of screen
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeId = entry.target.getAttribute('id');
                navPlanksList.forEach(plank => {
                    if (plank.getAttribute('href') === `#${activeId}`) {
                        plank.classList.add('active');
                    } else {
                        plank.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));

    /* ==========================================================================
       TABLE BOOKING BUTTON SCROLL EFFECT
       ========================================================================== */
    const bookingButtons = document.querySelectorAll('.btn-book-table');
    bookingButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                // Highlight the booking box for emphasis after scrolling
                const bookingBox = document.querySelector('.booking-cta-box');
                
                gsap.to(window, {
                    duration: 1.2,
                    scrollTo: contactSection,
                    ease: "power3.inOut",
                    onComplete: () => {
                        // Flash booking box highlight border
                        gsap.fromTo(bookingBox, 
                            { outline: '4px solid #f59e0b', scale: 1.02 }, 
                            { outline: '0px solid transparent', scale: 1, duration: 1.2, ease: "power2.out" }
                        );
                    }
                });
            }
        });
    });

});
