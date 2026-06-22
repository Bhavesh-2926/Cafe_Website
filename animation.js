document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       CUSTOM CURSOR MOVEMENT
       ========================================================================== */
    const cursor = document.getElementById('custom-cursor');
    
    // Only track cursor on non-touch devices
    if (window.matchMedia('(hover: hover)').matches) {
        let cursorScale = 1;
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let currentX = mouseX;
        let currentY = mouseY;
        let hasMoved = false;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            if (!hasMoved) {
                currentX = mouseX;
                currentY = mouseY;
                cursor.style.display = 'block'; // Show custom star cursor on first movement
                hasMoved = true;
            }
        });

        // Hide and show cursor when mouse leaves/enters the document window
        document.addEventListener('mouseleave', () => {
            cursor.style.display = 'none';
        });
        
        document.addEventListener('mouseenter', () => {
            if (hasMoved) {
                cursor.style.display = 'block';
            }
        });

        function updateCursor() {
            if (hasMoved) {
                // Apply fast organic easing to cursor movement for premium hover feedback
                currentX += (mouseX - currentX) * 0.2;
                currentY += (mouseY - currentY) * 0.2;
                cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${cursorScale})`;
            }
            requestAnimationFrame(updateCursor);
        }
        requestAnimationFrame(updateCursor);

        // Hover scale effects on clickable elements
        const clickables = document.querySelectorAll('a, button, .nav-plank, .polaroid-card, .highlight-card, .close-modal-btn');
        clickables.forEach(item => {
            item.addEventListener('mouseenter', () => {
                cursorScale = 1.5;
                const path = cursor.querySelector('path');
                if (path) path.setAttribute('fill', '#d97706');
            });
            item.addEventListener('mouseleave', () => {
                cursorScale = 1;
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
            
            // Calculate rotation angles (max 12 degrees)
            const rotateX = ((centerY - y) / centerY) * 12;
            const rotateY = ((x - centerX) / centerX) * 12;
            
            // Correctly find card target: check if elem itself is the card, otherwise search descendants
            const card = elem.classList.contains('polaroid-card') || elem.classList.contains('highlight-card') || elem.classList.contains('qr-polaroid')
                ? elem
                : (elem.querySelector('.polaroid-card') || elem.querySelector('.highlight-card') || elem.querySelector('.qr-polaroid'));
            
            if (card) {
                card.classList.add('tilting'); // Disable CSS transition temporarily during active tilt tracking
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                card.style.boxShadow = `${-rotateY * 2}px ${rotateX * 2 + 15}px 30px rgba(120, 53, 15, 0.22)`;
            }
        });
        
        elem.addEventListener('mouseleave', () => {
            const card = elem.classList.contains('polaroid-card') || elem.classList.contains('highlight-card') || elem.classList.contains('qr-polaroid')
                ? elem
                : (elem.querySelector('.polaroid-card') || elem.querySelector('.highlight-card') || elem.querySelector('.qr-polaroid'));
            
            if (card) {
                card.classList.remove('tilting'); // Re-enable CSS transition so it resets back smoothly
                // Return to original state defined in CSS
                card.style.transform = '';
                card.style.boxShadow = '';
            }
        });
    });

    /* ==========================================================================
       GSAP INTRODUCTION & IN-VIEW ANIMATIONS
       ========================================================================== */
    // Register ScrollTrigger & ScrollToPlugin plugins
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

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
    gsap.fromTo('.cafe-building-illustration', 
        { scale: 0, opacity: 0 },
        {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            delay: 1.1,
            ease: "elastic.out(1, 0.75)",
            onStart: () => {
                const el = document.querySelector('.cafe-building-illustration');
                if (el) el.classList.add('gsap-animating');
            },
            onComplete: () => {
                const el = document.querySelector('.cafe-building-illustration');
                if (el) el.classList.remove('gsap-animating');
            }
        }
    );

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
        ease: "back.out(1.5)",
        onStart: () => {
            document.querySelectorAll('.highlight-card').forEach(el => el.classList.add('gsap-animating'));
        },
        onComplete: () => {
            document.querySelectorAll('.highlight-card').forEach(el => el.classList.remove('gsap-animating'));
        }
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

    // Contact info panel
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

    /* ==========================================================================
       FLOATING SCRAPBOOK PARTICLES SYSTEM
       ========================================================================== */
    const particleColors = ['#fbcfe8', '#fef08a', '#d1fae5', '#ffedd5'];
    const particleSymbols = ['♥', '★', '✿', '🍃'];
    
    // Optimize performance: create a fixed pool of 12 particles once and animate in loop, preventing DOM thrashing / garbage collection lag
    const numParticles = 12;
    const initialDocHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    
    function animateParticle(particle) {
        const xOffset = (Math.random() - 0.5) * 50;
        const yDrift = Math.random() * 150 + 100;
        
        gsap.to(particle, {
            y: `-=${yDrift}`,
            x: `+=${xOffset}`,
            opacity: 0,
            duration: Math.random() * 6 + 4,
            ease: "sine.inOut",
            onComplete: () => {
                // Reset positioning and animate again without deleting/re-appending DOM elements
                const currentDocHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
                particle.style.left = `${Math.random() * 95}%`;
                particle.style.top = `${Math.random() * currentDocHeight}px`;
                gsap.set(particle, { x: 0, y: 0, opacity: Math.random() * 0.4 + 0.1 });
                animateParticle(particle);
            }
        });
    }

    for (let i = 0; i < numParticles; i++) {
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
        particle.style.top = `${Math.random() * initialDocHeight}px`;
        particle.style.opacity = Math.random() * 0.4 + 0.1;
        
        document.body.appendChild(particle);
        animateParticle(particle);
    }

    /* ==========================================================================
       QR MENU MODAL INTERACTION
       ========================================================================== */
    const qrModal = document.getElementById('qr-modal');
    const openModalBtns = document.querySelectorAll('.open-qr-modal, .qr-polaroid');
    const closeModalBtn = document.querySelector('.close-modal-btn');
    
    function openModal() {
        qrModal.classList.add('active');
        document.documentElement.style.overflow = 'hidden'; // Stop background scrolling (fixes double scrollbar)
    }
    
    function closeModal() {
        qrModal.classList.remove('active');
        document.documentElement.style.overflow = ''; // Resume scrolling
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
                    scrollTo: { y: contactSection, autoKill: false },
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

    /* ==========================================================================
       SMOOTH SCROLLING FOR ALL SECTION LINKS (PREVENTS LAGGING/JUMPING)
       ========================================================================== */
    const allLinks = document.querySelectorAll('a[href^="#"]');
    allLinks.forEach(link => {
        // Skip opening modal triggers, booking buttons, or generic hashes
        if (link.classList.contains('open-qr-modal') || link.classList.contains('btn-book-table') || link.id === 'qr-modal') return;
        
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                e.preventDefault();
                gsap.to(window, {
                    duration: 1.0,
                    scrollTo: { y: targetSection, autoKill: false },
                    ease: "power2.inOut"
                });
            }
        });
    });

    /* ==========================================================================
       LOCK ZOOM IN/OUT ON WEB (DESKTOP CONTROLS)
       ========================================================================== */
    // Prevent keyboard zoom shortcuts (Ctrl + / - / 0)
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && (e.key === '=' || e.key === '-' || e.key === '+' || e.key === '0')) {
            e.preventDefault();
        }
    });
    
    // Prevent trackpad / mousewheel zoom gestures (Ctrl + Scrollwheel)
    document.addEventListener('wheel', (e) => {
        if (e.ctrlKey) {
            e.preventDefault();
        }
    }, { passive: false });

});
