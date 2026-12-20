$(function() {


    gsap.config({ trialWarn: false });
    console.clear();
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

    // Single ScrollSmoother instance — reused for anchor navigation.
    let smoother = ScrollSmoother.get();
    if (!smoother) {
        smoother = ScrollSmoother.create({
            wrapper: '#smooth-wrapper',
            content: '#smooth-content',
            smooth: 1.2,
            effects: true,
            normalizeScroll: false
        });
    }
    // Expose for anchor handler in main.js
    window.__bronxSmoother = smoother;

    // Sync ScrollTrigger measurements once fonts/images settle.
    const refreshAll = () => { try { ScrollTrigger.refresh(); } catch (e) {} };
    if (document.fonts && document.fonts.ready) { document.fonts.ready.then(refreshAll); }
    window.addEventListener('load', refreshAll);

    const btt = document.querySelector("#back-to-top");

    if (btt) {
        btt.addEventListener("click", (e) => {
            e.preventDefault();
            try {
                if (smoother && typeof smoother.scrollTo === 'function') {
                    smoother.scrollTo(0, true);
                } else {
                    gsap.to(window, { duration: 1, ease: 'power2.out', scrollTo: 0 });
                }
            } catch (err) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
        gsap.set(btt, { y: 50 });

        gsap.to(btt, {
            y: 0,
            autoAlpha: 1,
            scrollTrigger: {
                trigger: "#smooth-content",
                start: "top -20%",
                end: "max",
                // Hide again only when scrolled back above the start (not at the
                // very bottom), so the link never drops out of the footer row.
                toggleActions: "play none none reverse"
            }
        });
    }


    // Sticky Elements
    const stickyEls = document.querySelectorAll('.sticky-statement');
    const stickyEls2 = document.querySelectorAll('.sticky-statement2');
    const stickyEls3 = document.querySelectorAll('.sticky-statement3');
    const stickyEls4 = document.querySelectorAll('.sticky-statement4');
    const isMobile = () => window.innerWidth < 809;

    // stickyEls.forEach((panel, i) => {
    //     ScrollTrigger.create({
    //         trigger: panel,
    //         start: () => panel.offsetHeight < window.innerHeight ? "top 10%" : "bottom bottom", // if it's shorter than the viewport, we prefer to pin it at the top
    //         // start: "top top", // Pin from the top of the trigger element
    //         // end: "bottom bottom",
    //         pin: true,
    //         pinSpacing: true,
    //         scrub: true,
    //     });
    // });

    // stickyEls2.forEach((panel, i) => {
    //     ScrollTrigger.create({
    //         trigger: panel,
    //         start: () => panel.offsetHeight < window.innerHeight ? "top 10%" : "bottom bottom", // if it's shorter than the viewport, we prefer to pin it at the top
    //         pin: true,
    //         pinSpacing: false,
    //         onUpdate: self => {
    //             if (self.direction === -1) { // Scroll direction is up
    //                 gsap.to(panel, { duration: 0.5, scale: 1, opacity: 1 }); // Scale back to original size
    //             } else {
    //                 gsap.to(panel, { duration: 0.5, scale: 0.3, opacity: 0 }); // Scale down
    //             }
    //         }
    //     });
    // });



    stickyEls.forEach((panel, i) => {
        gsap.to(panel, {
            y: () => panel.offsetHeight < window.innerHeight ? 0 : -(panel.offsetHeight - window.innerHeight),
            ease: "none",
            scrollTrigger: {
                trigger: panel,
                start: () => panel.offsetHeight < window.innerHeight ? "top 10%" : "bottom bottom",
                end: () => panel.offsetHeight < window.innerHeight ? "bottom 90%" : "bottom bottom",
                scrub: true,
                pin: !isMobile(),
                // Reserve pin space so forward AND reverse scrolling stay in sync.
                // pinSpacing:false here collapsed layout and trapped reverse scroll.
                pinSpacing: true,
                invalidateOnRefresh: true
            }
        });
    });

    // NOTE: removed a second duplicate ScrollTrigger.create() on .sticky-statement
    // (pin start "top top+=100", end "+=1000"). Two pins on the same element fought
    // each other and locked scrolling after anchor navigation. Single pin above wins.
    stickyEls3.forEach(element => {
        ScrollTrigger.create({
            trigger: element,
            pin: !isMobile(),
            start: "top top+=100",
            end: "+=700",
            anticipatePin: 1,
            invalidateOnRefresh: true,
            markers: false
        });
    });
    stickyEls4.forEach(element => {
        ScrollTrigger.create({
            trigger: element,
            pin: !isMobile(),
            start: "top top+=100",
            end: "+=1400",
            anticipatePin: 1,
            invalidateOnRefresh: true,
            markers: false
        });
    });



    /* ===== Transform ===== */
    function ShowcaseOverlapping() {
        gsap.utils.toArray('.about-sec').forEach((pinnedSection) => {
            
            const transformTextsAnim = pinnedSection.querySelectorAll('.sticky-statement2');
            
            function setImagesProperties() {								
                gsap.set(transformTextsAnim, { height: window.innerHeight});	
            }
            
            setImagesProperties();
            
            window.addEventListener('resize', setImagesProperties);	
        
            transformTextsAnim.forEach((transformTextAnim, i, arr) => {
                    const durationMultiplier = arr.length - i - 1;
                    
                    
                    ScrollTrigger.create({
                        trigger: transformTextAnim,
                        start: function() {
                            const centerPin = (window.innerHeight - transformTextAnim.offsetHeight) / 2;
                            return "top +=" + centerPin;
                        },
                        end: function() {
                            const durationHeight = transformTextAnim.offsetHeight * durationMultiplier + (transformTextAnim.offsetHeight - transformTextAnim.offsetHeight)/2;
                            return "+=" + durationHeight;
                        },
                        pin: true,
                        pinSpacing: true,
                        anticipatePin: 1,
                        invalidateOnRefresh: true,
                        scrub: true,
                    });
                    
                    const animationProperties = {
                        y: 500,
                        scale: 0.65,
                        opacity: 0,
                        zIndex: 0,
                        duration: 0.05,
                        ease: 0.05,
                        // ease: Linear.easeNone
                    };
                    
                    // animationProperties.filter = "blur(10px)";
                    
                    ScrollTrigger.create({
                        trigger: transformTextAnim,
                        start: function() {
                            return "top top";
                        },
                        end: function() {
                            const durationHeight = transformTextAnim.offsetHeight + (transformTextAnim.offsetHeight - transformTextAnim.offsetHeight) / 2;
                            return "+=" + durationHeight;
                        },
                        scrub: true,
                        animation: gsap.to(transformTextAnim, animationProperties),
                    });

            });
        
        });
        
    }
    if (!isMobile()) {
    
        ShowcaseOverlapping();
    }
    /* ===== Transform — per-image zoom, correctly scoped ===== */
    gsap.utils.toArray('.full-image-box').forEach((box) => {
        const img = box.querySelector('.scaleDown');
        if (!img) return;
        // Hero portrait opts into a gentler intro zoom (data-scale-from) so the
        // square source is not over-cropped by cover; wide banners keep 1.4.
        const fromScale = parseFloat(box.dataset.scaleFrom) || 1.4;
        gsap.fromTo(
            img,
            { scale: fromScale },
            {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: box,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                    markers: false
                }
            }
        );
    });

    /* ===== Cinematic video frames: settle in, then recede =====
       One scrubbed timeline per frame over its whole pass through the
       viewport, so scrolling up plays it backwards. First half: the frame
       tilts up from below, scales in and brightens while the HUD corners
       and the ambient glow come up. Second half: it tips back, shrinks a
       little and dims. Transforms + opacity only (compositor-friendly). */
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.utils.toArray('.full-image-box--cinematic').forEach((box) => {
            const sec = box.closest('.full-image-sec');
            const glow = sec ? sec.querySelector('.frame-glow') : null;
            const shade = box.querySelector('.frame-shade');
            const hud = box.querySelector('.frame-hud');
            const small = isMobile();
            gsap.set(box, { transformPerspective: 1400, transformOrigin: '50% 50%' });
            const tl = gsap.timeline({
                defaults: { ease: 'none' },
                scrollTrigger: {
                    trigger: box,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.8,
                    invalidateOnRefresh: true
                }
            });
            tl.fromTo(box,
                { scale: small ? 0.92 : 0.86, rotateX: small ? 8 : 16, y: small ? 30 : 70 },
                { scale: 1, rotateX: 0, y: 0, duration: 1 })
              .to(box, { scale: small ? 0.96 : 0.93, rotateX: small ? -5 : -10, y: small ? -10 : -30, duration: 1 });
            if (shade) {
                tl.fromTo(shade, { opacity: 0.7 }, { opacity: 0, duration: 0.8 }, 0)
                  .to(shade, { opacity: 0.5, duration: 0.8 }, 1.2);
            }
            if (hud) {
                tl.fromTo(hud, { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.6 }, 0.4)
                  .to(hud, { opacity: 0, duration: 0.5 }, 1.3);
            }
            if (glow) {
                tl.fromTo(glow, { opacity: 0 }, { opacity: 1, duration: 0.9 }, 0.1)
                  .to(glow, { opacity: 0, duration: 0.8 }, 1.2);
            }
        });
    }

    /* ===== Smoother-aware anchor navigation =====
       Native anchor jumps fight ScrollSmoother's transform and land behind
       pins, which reads as "locked". Route same-page anchors through the
       smoother (fallback: ScrollToPlugin on window). */
    const scrollToTarget = (target) => {
        if (!target || target === '#') return;
        const el = document.querySelector(target);
        if (!el) return;
        try {
            if (smoother && typeof smoother.scrollTo === 'function') {
                smoother.scrollTo(el, true);
            } else {
                gsap.to(window, { duration: 1, ease: 'power2.out', scrollTo: el });
            }
        } catch (e) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        const href = link.getAttribute('href');
        if (!href || href.length < 2) {
            if (href === '#') e.preventDefault();
            return;
        }
        // Let back-to-top handler own its link.
        if (link.id === 'back-to-top') return;
        e.preventDefault();
        // Close fullscreen popup menu first so it never traps scroll.
        document.querySelector('.popup-menu-wrap')?.classList.remove('active');
        document.body.classList.remove('popup-menu-open');
        scrollToTarget(href);
        // Keep ScrollTrigger measurements honest after the tween.
        setTimeout(refreshAll, 900);
    });

    // Popup menu itself must not trap page scroll after closing.
    const popupWrap = document.querySelector('.popup-menu-wrap');
    if (popupWrap) {
        const closePopup = () => {
            popupWrap.classList.remove('active');
            document.body.classList.remove('popup-menu-open');
            setTimeout(refreshAll, 300);
        };
        popupWrap.querySelector('.popup-menu-close-btn .icon')?.addEventListener('click', closePopup);
        popupWrap.querySelectorAll('.popup-menu nav a').forEach(a => {
            a.addEventListener('click', () => setTimeout(refreshAll, 900));
        });
    }
    
});