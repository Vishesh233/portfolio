
/* Links styled as buttons (gold .theme-btn etc.): the cursor ring hides
   over them and the cyan text spotlight leaves their text alone. */
var CURSOR_BUTTONS = '.theme-btn, .theme-btn2, .theme-btn3, .project-detail-github, .project-detail-demo, .project-view-details';

$(function () {
    /**
     * ===============================================
     *      TABLE OF CONTENT
     * ===============================================
     * # Loader
     * # Real Time
     * # Real Time Weather
     * # Popup Menu
     * # Gsap Smooth Scroll
     * # Experience Popup
     * # Custom Cursor
     *
     */


    /* ===== Loader ===== */
    $(window).on('load', function () {
        setTimeout(() => {
            $('.preloader-wrap').delay('500').fadeOut(1000);
            scroll_animations();
        }, 200);
        setTimeout(() => {
            $('.hero-sec .hero-footer-wrap.scroll-from-bottom').addClass('animated');
        }, 800);
    });



    /* ===== Real Time ===== */
    if ($('#realtime').length) {
        startTime();
    }
    function startTime() {
        var today = new Date();
        var h = today.getHours();
        var m = today.getMinutes();
        var s = today.getSeconds();
        m = checkTime(m);
        s = checkTime(s);
        document.getElementById('realtime').innerHTML =
            h + ":" + m + ":" + s;
        var t = setTimeout(startTime, 500);
    }
    function checkTime(i) {
        if (i < 10) { i = "0" + i };  // add zero in front of numbers < 10
        return i;
    }


    /* ===== Real Time Weather ===== */
    const apiKey = '1906ccd7aa6d7c3683f1b293ee212f01';
    const city = 'sylhet';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const temperature = data.main.temp;
            const latitude = data.coord.lat;
            const longitude = data.coord.lon;

            // Format latitude
            const latDegrees = Math.floor(latitude);
            const latMinutes = Math.floor((latitude - latDegrees) * 60);
            const latSeconds = ((latitude - latDegrees) * 60 - latMinutes) * 60;

            // Format longitude
            const lonDegrees = Math.floor(longitude);
            const lonMinutes = Math.floor((longitude - lonDegrees) * 60);
            const lonSeconds = ((longitude - lonDegrees) * 60 - lonMinutes) * 60;

            // document.getElementById('temperature').textContent = `${temperature}°C`;
            document.getElementById('coordinates').textContent = `${latDegrees}° ${latMinutes}' ${latSeconds.toFixed(4)}" N`; //, ${lonDegrees}° ${lonMinutes}' ${lonSeconds.toFixed(4)}" E
        })
        .catch(error => {
            console.log('Error fetching data:', error);
        });



        /* ===== Popup Menu ===== */
        $(document).on('click', '.header-wrap .header-middle .humberg-menu, .header-wrap .header-right .theme-btn', function (e) {
            e.preventDefault();
            $('.popup-menu-wrap').addClass('active');
            document.body.classList.add('popup-menu-open');
        });

        $(document).on('click', '.popup-menu-close-btn .icon', function () {
            $('.popup-menu-wrap').removeClass('active');
            document.body.classList.remove('popup-menu-open');
            if (window.__bronxSmoother) {
                setTimeout(() => { try { ScrollTrigger.refresh(); } catch (err) {} }, 300);
            }
        });


    



    /* ===== # Gsap Smooth Scroll ===== */
    // gsap.config({ trialWarn: false });
    // console.clear();
    // gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // let smoother = ScrollSmoother.create({ smooth: 2 });

    // let masks;

    // ScrollTrigger.create({
    //     trigger: "#smooth-content", // Change trigger to .line instead of .line span
    //     start: "top bottom",
    //     end: "bottom bottom",
    //     refreshPriority: -1,
    //     scrub: 5 // Adjust this value to control animation speed (higher value for slower animation)
    // });

    // const btt = document.querySelector("#back-to-top");

    // btt.addEventListener("click", () => gsap.to(window, { scrollTo: 0 }));
    // gsap.set(btt, { y: 50 });

    // gsap.to(btt, {
    //     y: 0,
    //     autoAlpha: 1,
    //     scrollTrigger: {
    //         trigger: "body",
    //         start: "top -20%",
    //         end: "top -20%",
    //         toggleActions: "play none reverse none"
    //     }
    // });








    /* Removed: `window.addEventListener('scroll', { scroll_animations })`
       passed an OBJECT LITERAL instead of a function, so it never ran and
       threw a TypeError on every scroll event. Scroll reveals are
       initialized exactly once on window load (see the loader handler
       above and the premium layer at the bottom of this file); re-running
       scroll_animations per scroll would create competing ScrollTriggers,
       which the animation budget explicitly forbids. */



    // $(window).scroll(function () {
    //     var windscroll = $(window).scrollTop();

    // }).scroll();



    // window.addEventListener("load", function() {
    //     // Add event listener for scroll
    //     window.addEventListener("scroll", function() {
    //     //   var stickyStatement = document.querySelector('.sticky-statement');
    //       stickyEls2.forEach((panel, i) => {
    //         var stickyPosition = panel.offsetTop;
    //         var scrollPosition = window.scrollY;
        
    //         // Add or remove 'sticky' class based on scroll position
    //         if (scrollPosition >= stickyPosition) {
    //             panel.classList.add('sticky');
    //         } else {
    //             panel.classList.remove('sticky');
    //         }
    //         })
    //     });
    //   });
      


    // gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    // var container = document.querySelector("#smooth-content");

    // var height;
    // function setHeight() {
    //     height = container.clientHeight;

    //     document.body.style.height = height + "px";
    // }
    // ScrollTrigger.addEventListener("refreshInit", setHeight);

    // gsap.to(container, {
    //     y: () => -(height - document.documentElement.clientHeight),
    //     ease: "none",
    //     scrollTrigger: {
    //         trigger: container,
    //         start: "top top",
    //         end: "bottom bottom",
    //         scrub: 1,
    //         invalidateOnRefresh: true,
    //     }
    // });




    // New Scroll start
    // function initSmoothScroll() {
    //     var html = document.documentElement;
    //     var body = document.body;

    //     var scroller = {
    //         target: document.querySelector("#smooth-content"),
    //         ease: 0.05, // <= scroll speed
    //         endY: 0,
    //         y: 0,
    //         resizeRequest: 1,
    //         scrollRequest: 0,
    //     };

    //     var requestId = null;

    //     TweenLite.set(scroller.target, {
    //         rotation: 0.01,
    //         force3D: true
    //     });

    //     window.addEventListener("load", onLoad);

    //     function onLoad() {    
    //         updateScroller();  
    //         window.focus();
    //         window.addEventListener("resize", onResize);
    //         document.addEventListener("scroll", onScroll); 
    //     }

    //     function updateScroller() {
        
    //         var resized = scroller.resizeRequest > 0;
                
    //         if (resized) {    
    //             var height = scroller.target.clientHeight;
    //             body.style.height = height + "px";
    //             scroller.resizeRequest = 0;
    //         }
                
    //         var scrollY = window.pageYOffset || html.scrollTop || body.scrollTop || 0;

    //         scroller.endY = scrollY;
    //         scroller.y += (scrollY - scroller.y) * scroller.ease;

    //         if (Math.abs(scrollY - scroller.y) < 0.05 || resized) {
    //             scroller.y = scrollY;
    //             scroller.scrollRequest = 0;
    //         }
            
    //         TweenLite.set(scroller.target, { 
    //             y: -scroller.y 
    //         });
            
    //         requestId = scroller.scrollRequest > 0 ? requestAnimationFrame(updateScroller) : null;
    //     }

    //     function onScroll() {
    //         scroller.scrollRequest++;
    //         if (!requestId) {
    //             requestId = requestAnimationFrame(updateScroller);
    //         }
    //     }

    //     function onResize() {
    //         scroller.resizeRequest++;
    //         if (!requestId) {
    //             requestId = requestAnimationFrame(updateScroller);
    //         }
    //     }
            
    // }
    // initSmoothScroll();
    // New Scroll End


    // window.onbeforeunload = function () {
    //     window.scrollTo(0, 0);
    //     $("#smooth-content").style.transform = 'translate3d(0px, 0px, 0px)';
    // }


    // Transform Text Anim Start

    // function ShowcaseOverlapping() {
		
        
    //     gsap.utils.toArray('#smooth-content').forEach((pinnedSection) => {
            
    //         const transformTextsAnim = pinnedSection.querySelectorAll('.sticky-statement2');
            
    //         function setImagesProperties() {								
    //             gsap.set(transformTextsAnim, { height: window.innerHeight});	
    //         }
            
    //         setImagesProperties();
            
    //         window.addEventListener('resize', setImagesProperties);	
        
    //         transformTextsAnim.forEach((transformTextAnim, i, arr) => {
    //                 const durationMultiplier = arr.length - i - 1;
                    
                    
    //                 ScrollTrigger.create({
    //                     trigger: transformTextAnim,
    //                     start: function() {
    //                         const centerPin = (window.innerHeight - transformTextAnim.offsetHeight) / 2;
    //                         return "top +=" + centerPin;
    //                     },
    //                     end: function() {
    //                         const durationHeight = transformTextAnim.offsetHeight * durationMultiplier + (transformTextAnim.offsetHeight - transformTextAnim.offsetHeight)/2;
    //                         return "+=" + durationHeight;
    //                     },
    //                     pin: true,
    //                     pinSpacing: false,
    //                     scrub: true,
    //                 });
                    
    //                 const animationProperties = {
    //                     y: 500,
    //                     scale: 0.65,
    //                     opacity: 0,
    //                     zIndex: 0,
    //                     duration: 0.05,
    //                     ease: 0.05,
    //                     // ease: Linear.easeNone
    //                 };
                    
    //                 // animationProperties.filter = "blur(10px)";
                    
    //                 ScrollTrigger.create({
    //                     trigger: transformTextAnim,
    //                     start: function() {
    //                         const centerPin = (window.innerHeight - transformTextAnim.offsetHeight) / 2;
    //                         console.log('center pin' , centerPin);
    //                         return "top top";
    //                     },
    //                     end: function() {
    //                         const durationHeight = transformTextAnim.offsetHeight + (transformTextAnim.offsetHeight - transformTextAnim.offsetHeight) / 2;
    //                         return "+=" + durationHeight;
    //                     },
    //                     scrub: true,
    //                     animation: gsap.to(transformTextAnim, animationProperties),
    //                 });

    //         });
        
    //     });
		
	// }
    // ShowcaseOverlapping();
    // Transform Text Anim End





    // window.addEventListener('scroll', {
    //     scroll_animations,
    // });


    // Array.prototype.slice.call(document.querySelectorAll(".page-section")).forEach(function (e, t) {
    //     ScrollTrigger.create({
    //         trigger: e,
    //         id: t + 1,
    //         start: "top center",
    //         end: function () {
    //             return "+=".concat(e.clientHeight - 30);
    //         },
    //         toggleActions: "play reverse none reverse",
    //         toggleClass: { targets: e, className: "active" },
    //         onToggle: function () {

    //         },
    //     });
    // });



    /* ===== # Experience Popup ===== */
    // Per-item Expertise photos: map each item's title (h4) to its screenshot.
    // There is one shared popup, so we swap the image src on open. Paths live in
    // this one place (spaces URL-encoded as %20); change them here only.
    // web/ holds 1600px WebP copies of the originals (the 9 MB / 5.6 MB
    // photos made the popup show the previous image while they loaded).
    const EXPERTISE_IMAGES = {
        'FULL-STACK DEVELOPMENT': './assets/imgs/expertise/web/full-stack.webp',
        'REACT.JS': './assets/imgs/expertise/web/react.webp',
        'NODE.JS + EXPRESS': './assets/imgs/expertise/web/node-express.webp',
        'DATABASES': './assets/imgs/expertise/web/databases.webp',
        'REST APIS & AUTHENTICATION': './assets/imgs/expertise/authentication.avif',
        'AI & LLM ENGINEERING': './assets/imgs/expertise/web/problem-solving.webp'
    };
    $(document).on('click', '.experience-box .experience-button-box .experience-button', function (e) {
        e.preventDefault();
        const box = this.closest('.experience-box');
        const titleEl = box ? box.querySelector('h4 span:last-child') : null;
        const title = titleEl ? titleEl.textContent.trim() : '';
        const src = EXPERTISE_IMAGES[title] || './assets/imgs/exp-popup.jpeg';
        const popupImg = document.querySelector('.experience-popup .experience-popup-img img');
        if (popupImg && popupImg.getAttribute('src') !== src) {
            // Fade the new image in once it has loaded (never flash the old one).
            popupImg.classList.add('is-swapping');
            popupImg.onload = popupImg.onerror = function () { popupImg.classList.remove('is-swapping'); };
            popupImg.src = src;
        }
        // The same image, blurred full-screen behind the card.
        const popupBackdrop = document.querySelector('.experience-popup .experience-popup-backdrop');
        if (popupBackdrop) popupBackdrop.style.backgroundImage = 'url("' + src + '")';
        $('.experience-popup').addClass('active');
        document.body.classList.add('popup-menu-open');
        if (window.__bronxSmoother) { try { window.__bronxSmoother.paused(true); } catch (err) {} }
    });
    $(document).on('click', '.experience-popup .experience-popup-content-wrap .close-experience-popup-btn', function () {
        $('.experience-popup').removeClass('active');
        document.body.classList.remove('popup-menu-open');
        if (window.__bronxSmoother) {
            try { window.__bronxSmoother.paused(false); } catch (err) {}
            setTimeout(() => { try { ScrollTrigger.refresh(); } catch (err2) {} }, 200);
        }
    });
    // Escape closes any fullscreen overlay so keyboard users never get trapped.
    $(document).on('keydown', function (e) {
        if (e.key !== 'Escape') return;
        $('.experience-popup').removeClass('active');
        $('.project-detail-popup').removeClass('active');
        $('.popup-menu-wrap').removeClass('active');
        document.body.classList.remove('popup-menu-open');
        if (window.__bronxSmoother) {
            try { window.__bronxSmoother.paused(false); } catch (err) {}
        }
    });


    /* ==== # Project Detail Popup ===== */
    const projectDetailPopup = document.querySelector('.project-detail-popup');
    const pdTitle = document.getElementById('project-detail-title');
    const pdYear = document.getElementById('project-detail-year');
    const pdDesc = document.getElementById('project-detail-desc');
    const pdStack = document.getElementById('project-detail-stack');
    const pdGithub = document.getElementById('project-detail-github');
    const pdDemo = document.getElementById('project-detail-demo');
    const pdNote = document.getElementById('project-detail-note');

    /* ===== LIVE DEMO URLS — single source of truth =====
       Fill in each project's real deployed (Vercel) URL below.
       Until a URL is set, that project's "Live Demo" action stays
       visible but renders as a disabled "Soon" state — never a dead
       href and never a fake/placeholder link. A per-button
       data-demo="..." attribute overrides this map if you prefer. */
    const PROJECT_DEMO_URLS = {
        // /demo opens the role picker (Student / Librarian / Admin), no sign-in.
        'LibVerse: Smart Library Management System': 'https://lib-verse.vercel.app/demo',
        'Mosaiq QR Studio': 'https://mosaiq-qr-studio.vercel.app',  // download page (Microsoft Store app)
        'InterviewPilot': 'https://interview-pilot-ten.vercel.app/demo'
    };

    function closeProjectDetail() {
        if (projectDetailPopup) projectDetailPopup.classList.remove('active');
        document.body.classList.remove('popup-menu-open');
        if (window.__bronxSmoother) {
            try { window.__bronxSmoother.paused(false); } catch (err) {}
            setTimeout(() => { try { ScrollTrigger.refresh(); } catch (err2) {} }, 200);
        }
    }

    $(document).on('click', '.project-view-details', function (e) {
        e.preventDefault();
        const btn = this;
        const title = btn.dataset.title || '';
        const desc = btn.dataset.desc || '';
        const stack = (btn.dataset.stack || '').split(',').map(s => s.trim()).filter(Boolean);
        const github = btn.dataset.github || '';
        const demo = btn.dataset.demo || PROJECT_DEMO_URLS[title] || '';
        const contentBox = btn.closest('.content');
        const yearEl = contentBox ? contentBox.querySelector('.date') : null;
        const year = yearEl ? yearEl.textContent.trim() : '';

        if (pdTitle) pdTitle.textContent = title;
        if (pdYear) { pdYear.textContent = year; pdYear.style.display = year ? '' : 'none'; }
        if (pdDesc) pdDesc.textContent = desc;
        // Optional highlights: data-points="one|two|three".
        const pdPoints = document.getElementById('project-detail-points');
        if (pdPoints) {
            const points = (btn.dataset.points || '').split('|').map(s => s.trim()).filter(Boolean);
            pdPoints.innerHTML = '';
            points.forEach(t => {
                const li = document.createElement('li');
                li.textContent = t;
                pdPoints.appendChild(li);
            });
            pdPoints.hidden = !points.length;
        }
        if (pdStack) {
            pdStack.innerHTML = '';
            stack.forEach(t => {
                const chip = document.createElement('span');
                chip.className = 'stack-chip';
                chip.textContent = t;
                pdStack.appendChild(chip);
            });
        }
        // Actions render only when a real URL exists — never invent links.
        if (pdGithub) {
            if (github) { pdGithub.href = github; pdGithub.style.display = ''; }
            else { pdGithub.removeAttribute('href'); pdGithub.style.display = 'none'; }
        }
        if (pdDemo) {
            const demoSpan = pdDemo.querySelector('.project-detail-soon');
            const demoLabel = document.getElementById('project-detail-demo-label');
            if (demoLabel) demoLabel.textContent = btn.dataset.demoLabel || 'Live Demo';
            if (demo) {
                pdDemo.href = demo;
                pdDemo.target = '_blank';
                pdDemo.rel = 'noopener noreferrer';
                pdDemo.classList.remove('is-disabled');
                pdDemo.removeAttribute('aria-disabled');
                pdDemo.removeAttribute('role');
                pdDemo.removeAttribute('tabindex');
                if (demoSpan) demoSpan.style.display = 'none';
            } else {
                pdDemo.removeAttribute('href');
                pdDemo.removeAttribute('target');
                pdDemo.removeAttribute('rel');
                pdDemo.classList.add('is-disabled');
                pdDemo.setAttribute('role', 'link');
                pdDemo.setAttribute('aria-disabled', 'true');
                pdDemo.setAttribute('tabindex', '0');
                if (demoSpan) demoSpan.style.display = '';
            }
        }
        if (pdNote) pdNote.style.display = (github || demo) ? 'none' : '';

        // Popup image + full-viewport blurred backdrop: the button's own
        // data-image (artwork, e.g. Mosaiq's Ultraviolet splash) or else the
        // card's cover screenshot, read from the sibling <img>.
        const coverImg = btn.closest('.featured-card')
            ? btn.closest('.featured-card').querySelector('.project-cover-img') : null;
        const art = btn.dataset.image || '';
        const shot = art || (coverImg ? (coverImg.getAttribute('src') || '') : '');
        const pdMedia = document.getElementById('project-detail-media');
        const pdImg = document.getElementById('project-detail-img');
        if (pdMedia && pdImg) {
            pdMedia.style.display = shot ? '' : 'none';
            pdMedia.classList.toggle('is-art', !!art);
            if (shot) { pdImg.src = shot; pdImg.alt = title + ' preview'; }
        }
        const pdBackdrop = document.querySelector('.project-detail-backdrop');
        if (pdBackdrop) {
            pdBackdrop.style.backgroundImage = shot ? 'url("' + shot + '")' : 'none';
        }

        if (projectDetailPopup) projectDetailPopup.classList.add('active');
        document.body.classList.add('popup-menu-open');
        if (window.__bronxSmoother) { try { window.__bronxSmoother.paused(true); } catch (err) {} }
    });

    // A disabled "Live Demo" (no URL yet) must not navigate or activate.
    $(document).on('click', '.project-detail-demo.is-disabled', function (e) {
        e.preventDefault();
    });

    if (projectDetailPopup) {
        const pdClose = projectDetailPopup.querySelector('.close-project-detail-btn');
        if (pdClose) pdClose.addEventListener('click', closeProjectDetail);
        // Backdrop click closes (only when the overlay itself is clicked).
        projectDetailPopup.addEventListener('click', function (e) {
            if (e.target === projectDetailPopup) closeProjectDetail();
        });
    }

    // Missing cover screenshots: hide the broken <img> so the gradient
    // placeholder stays clean until the real .webp is supplied.
    document.querySelectorAll('.project-cover-img').forEach(function (img) {
        const hide = function () { img.classList.add('is-missing'); };
        if (img.complete && img.naturalWidth === 0) hide();
        img.addEventListener('error', hide);
    });


    /* ==== # Custom Cursor ===== */
    // Mouse only: touch / coarse pointers never get the ring. With
    // reduced motion it snaps to the pointer instead of trailing it.
    const cursorBall = document.getElementById('ball');
    const cursorFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cursorDuration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.3;

    if (cursorBall && cursorFine) {
        document.addEventListener('mousemove', function (e) {
            // Update cursor position and opacity on mousemove
            gsap.to(cursorBall, {
                duration: cursorDuration,
                x: e.clientX,
                y: e.clientY,
                opacity: 1, // Ensure cursor is visible
                ease: 'power2.out'
            });
        });

        // Hover effect: the ring hides over buttons and icon-only links.
        // Text links (nav, social, footer) keep it, so their text can
        // turn cyan inside the ring like any other text.
        const hoverElements = Array.prototype.filter.call(document.querySelectorAll('a, .project-view-details'), function (a) {
            return a.matches(CURSOR_BUTTONS) || !a.textContent.trim();
        });
        hoverElements.forEach(function (element) {
            element.addEventListener('mouseenter', function () {
                // Animate cursorBall on mouseenter
                cursorBall.classList.add('hovered');
                gsap.to(cursorBall, {
                    duration: cursorDuration,
                    scale: 2, // Increase scale
                    opacity: 0, // Set opacity to 0
                    ease: 0.1
                });
            });

            element.addEventListener('mouseleave', function () {
                // Restore cursorBall on mouseleave
                cursorBall.classList.remove('hovered');
                gsap.to(cursorBall, {
                    duration: cursorDuration,
                    scale: 1, // Restore scale to normal
                    opacity: 1, // Restore opacity
                    ease: 'power2.out'
                });
            });
        });
    }




        


});



function scroll_animations() {
    // var allow_on_mobile = !0;
    // if (typeof config_scroll_animation_on_mobile !== "undefined") allow_on_mobile = config_scroll_animation_on_mobile;
    // if (allow_on_mobile == !1 && is_mobile_device) return;
    var defaults = {
        ease: 0.05,
        animation: "fade_from_bottom",
        once: !1,
    };
    gsap.utils.toArray(".scroll-animation").forEach(function (box) {
        var gsap_obj = {};
        var settings = {
            // ease: box.dataset.animationEase || defaults.ease,
            duration: box.dataset.animationDuration || defaults.duration,
        };
        var animations = {
            slide_up: {
                y: -180,
            },
            slide_down: {
                y: 180,
            },
            slide_up2: {
                y: -100,
            },
            slide_down2: {
                y: 100,
            },
            fade_from_bottom: {
                y: 180,
                opacity: 0,
            },
            fade_from_top: {
                y: -180,
                opacity: 0,
            },
            fade_from_left: {
                x: -180,
                opacity: 0,
            },
            fade_from_right: {
                x: 180,
                opacity: 0,
            },
            fade_in: {
                opacity: 0,
            },
            rotate_up: {
                y: 180,
                rotation: 10,
                opacity: 0,
            },
            bronx_zoom_out: {
                scale: 2,
            },
            slide_and_scale: {
                // y: 180,
                scale: 1,
                opacity: 1
            },
        };
        var globalWidth = window.innerWidth;
        if (globalWidth > 809) {
            var transWidth = '10%';
        } else {
            var transWidth = '30%';
        }
        var scroll_trigger = {
            scrollTrigger: {
                trigger: box,
                once: defaults.once,
                // start: "top bottom+=20%",
                start: "top bottom+="+transWidth,
                toggleActions: "play none none reverse",
                markers: !1,
                onUpdate: function(self) {
                    // Get the current position of the box relative to the viewport
                    // var bounding = box.getBoundingClientRect();
                    // var offsetTopFromViewport = bounding.top;

                    
                    // if (box.dataset.animation == 'slide_and_scale') {
                    //     console.log("Offset from top:", offsetTopFromViewport);

                    //     // Example: Toggle opacity and scale based on offset
                    //     if (offsetTopFromViewport < 0) {
                    //         const replaceVal = Math.abs(offsetTopFromViewport);
                    //         console.log(replaceVal, 'if');
                    //         // box.style.transform = `translateY(${replaceVal}px)`;
                    //         gsap.to(box, { y: replaceVal, duration: 0.5 });
                    //     } else {
                    //         console.log('else');
                    //         // box.style.transform = `translateY(0px)`;
                    //         gsap.to(box, { y: 0, duration: 0.5 });
                    //     }
                    // }
                }
            },
        };
        if (box.dataset.animation == 'bronx_zoom_out') {
            scroll_trigger = {
                scrollTrigger: {
                    trigger: box,
                    once: defaults.once,
                    // start: "top bottom+=20%",
                    start: "top bottom",
                    toggleActions: "play none none reverse",
                    markers: !1,
                },
            };
        }
        jQuery.extend(gsap_obj, settings);
        jQuery.extend(gsap_obj, animations[box.dataset.animation || defaults.animation]);
        jQuery.extend(gsap_obj, scroll_trigger);
        gsap.from(box, gsap_obj);
    });
}


/* ===============================================
   Premium interactions layer
   - hero + tech-strip marquees pause while off-screen
   - "MY EXPERTISE" heading follows the cursor (gold -> ice fill)
   - tech-stack cards get a cyan-glow 3D tilt
   - expertise popup gets keyboard focus management
   - subtle one-shot scroll reveal on the expertise grid
   Every piece is gated on prefers-reduced-motion, so the static
   experience stays fully intact for users who ask for it.
   =============================================== */
(function () {
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Off-screen CSS-marquee pause (hero role line + tech strip). */
    function pauseWhenOffscreen(target, watch) {
        if (!target || reducedMotion || !('IntersectionObserver' in window)) return;
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                target.style.animationPlayState = entry.isIntersecting ? 'running' : 'paused';
            });
        });
        observer.observe(watch || target);
    }
    var marquee = document.querySelector('.hero-role-marquee');
    pauseWhenOffscreen(
        marquee ? marquee.querySelector('.hero-role-marquee__track') : null,
        marquee
    );
    var stackTrack = document.querySelector('.stack-marquee .stack-marquee__track');
    pauseWhenOffscreen(stackTrack);

    /* "MY EXPERTISE" and the footer name: move the gold->ice gradient
       with the cursor. */
    [
        [document.querySelector('.experience-sec .section-header h3'), '55%'],
        [document.querySelector('.footer-area .footer-big-text'), '50%']
    ].forEach(function (pair) {
        var heading = pair[0];
        if (!heading || reducedMotion) return;
        heading.addEventListener('mousemove', function (e) {
            var rect = heading.getBoundingClientRect();
            var pct = ((e.clientX - rect.left) / rect.width) * 100;
            heading.style.setProperty('--fill-x', Math.min(100, Math.max(0, pct)).toFixed(1) + '%');
        });
        heading.addEventListener('mouseleave', function () {
            heading.style.setProperty('--fill-x', pair[1]);
        });
    });

    /* Tech-stack cards: subtle 3D tilt + .tech-card--hovered
       (the cyan border/glow class is styled in dark-mode.css). */
    if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        Array.prototype.forEach.call(document.querySelectorAll('.stack-card'), function (card) {
            card.addEventListener('mousemove', function (e) {
                var rect = card.getBoundingClientRect();
                var px = (e.clientX - rect.left) / rect.width - 0.5;
                var py = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.setProperty('--ry', (px * 10).toFixed(2) + 'deg');
                card.style.setProperty('--rx', (-py * 10).toFixed(2) + 'deg');
                card.classList.add('tech-card--hovered');
            });
            /* mouseleave (not mouseout) so moving between the card's
               inner children never flickers the glow off. */
            card.addEventListener('mouseleave', function () {
                card.classList.remove('tech-card--hovered');
                card.style.setProperty('--rx', '0deg');
                card.style.setProperty('--ry', '0deg');
            });
        });
    }

    /* Project cards, technical-stack cards + FAQ items: cyan edge light that
       follows the cursor (paint rules: .edge-light in dark-mode.css). One
       write per frame, element-local coordinates. */
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        Array.prototype.forEach.call(document.querySelectorAll('.project-sec-night .featured-card, .favourite-stack-box, .faq-item'), function (card) {
            var raf = 0, ex = 0, ey = 0;
            card.classList.add('edge-light');
            card.addEventListener('pointermove', function (e) {
                var rect = card.getBoundingClientRect();
                ex = e.clientX - rect.left;
                ey = e.clientY - rect.top;
                if (raf) return;
                raf = requestAnimationFrame(function () {
                    raf = 0;
                    card.style.setProperty('--ex', ex.toFixed(1) + 'px');
                    card.style.setProperty('--ey', ey.toFixed(1) + 'px');
                });
            });
        });
    }

    /* Expertise popup: keyboard support for the div-based close
       button (Enter/Space) + focus management on open/close. */
    var expertisePopupOpener = null;
    $(document).on('keydown', '.experience-popup .close-experience-popup-btn', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
            e.preventDefault();
            $(this).trigger('click');
        }
    });
    $(document).on('click', '.experience-box .experience-button-box .experience-button', function () {
        expertisePopupOpener = this;
        var closeBtn = document.querySelector('.experience-popup .close-experience-popup-btn');
        if (closeBtn) {
            setTimeout(function () { try { closeBtn.focus(); } catch (err) {} }, 60);
        }
    });
    function restoreExpertiseFocus() {
        var active = document.activeElement;
        if (expertisePopupOpener && active && active.closest &&
            active.closest('.experience-popup')) {
            try { expertisePopupOpener.focus(); } catch (err) {}
        }
    }
    $(document).on('click', '.experience-popup .close-experience-popup-btn', restoreExpertiseFocus);
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') restoreExpertiseFocus();
    });

    /* Subtle one-shot reveals. Runs on window load so ScrollSmoother
       (themescroll.js) is already up and trigger positions measure
       against the smoothed page. Everything here is gated on
       prefers-reduced-motion and on gsap actually being present, so if
       animation init fails the content simply stays visible. */
    window.addEventListener('load', function () {
        if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
        gsap.registerPlugin(ScrollTrigger);

        /* Expertise grid: restrained stagger, plays once. */
        var boxes = document.querySelectorAll('.experience-list-wrap .experience-box');
        if (boxes.length) {
            gsap.from(boxes, {
                y: 40,
                opacity: 0,
                duration: 0.7,
                ease: 'power2.out',
                stagger: 0.08,
                scrollTrigger: {
                    trigger: '.experience-list-wrap',
                    start: 'top 82%',
                    toggleActions: 'play none none none',
                    once: true
                }
            });
        }

        /* Technical Stack: gentle one-shot entrance for the section shell.
           Only the OUTER containers are tweened (.stack-marquee, never the
           animated .stack-marquee__track), so the marquee loop, the card
           tilt and hover states are untouched — no jitter, no re-layout. */
        var techSec = document.querySelector('.tech-strip-sec');
        var techParts = techSec
            ? techSec.querySelectorAll('.section-header, .stack-marquee')
            : [];
        if (techParts.length) {
            gsap.from(techParts, {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out',
                stagger: 0.12,
                scrollTrigger: {
                    trigger: techSec,
                    start: 'top 80%',
                    toggleActions: 'play none none none',
                    once: true
                }
            });
        }
    });
})();
/* ===============================================
   Cyan cursor spotlight
   ---------------------------------------------------------------
   Text inside the #ball cursor ring turns ice-cyan, cut to the ring's
   exact circle (paint rules: .spot-t / .spot-on in dark-mode.css).

   - Targets: every element that directly holds visible text, found on
     load and again whenever the DOM changes (popups, the live clock).
     Elements with a background of their own (pills, badges) get their
     text wrapped in a span, so only glyphs are ever recoloured; button
     links (CURSOR_BUTTONS) are skipped.
   - Geometry: centre and radius come from the ring's RENDERED box, so
     the GSAP trailing lag, the hover scale and the border all match.
     The point is converted into each target's own padding box
     (scale-corrected for scaled / pinned headings).
   - Cost: one update per frame while the pointer, the ring or the page is
     moving; only on-screen targets (IntersectionObserver) are measured
     and only those the ring touches are written to. When everything is
     still it drops to a light poll, so text sliding under a resting
     ring (marquees) still lights up.
   - Off on touch / coarse pointers. Reduced motion keeps it on: it
     only changes colour, and the ring itself stops trailing (above).
   =============================================== */
(function () {
    var ball = document.getElementById('ball');
    var media = window.matchMedia;
    if (!ball || !media || !media('(hover: hover) and (pointer: fine)').matches) return;
    if (!document.body.classList.contains('dark-mode')) return;
    if (!window.CSS || !CSS.supports('(-webkit-background-clip: text) or (background-clip: text)')) return;
    if (!('IntersectionObserver' in window) || !('MutationObserver' in window)) return;

    var SKIP = 'script, style, noscript, template, svg, video, canvas, iframe, textarea, select, option, ' +
        '#magic-cursor, .preloader-wrap, ' + CURSOR_BUTTONS;
    var known = new WeakSet();   /* elements already classified */
    var keys = new WeakMap();    /* last geometry written per target */
    var visible = new Set();     /* targets currently on screen */
    var lit = new Set();         /* targets carrying .spot-on */

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                visible.add(entry.target);
            } else {
                visible.delete(entry.target);
                unlight(entry.target);
            }
        });
    });

    function ownText(el) {
        var nodes = [];
        for (var n = el.firstChild; n; n = n.nextSibling) {
            if (n.nodeType === 3 && /\S/.test(n.nodeValue)) nodes.push(n);
        }
        return nodes;
    }

    function addTarget(el) {
        el.classList.add('spot-t');
        io.observe(el);
    }

    function classify(el) {
        if (known.has(el)) return;
        known.add(el);
        if (el.closest(SKIP)) return;
        var cs = getComputedStyle(el);
        /* Gradient text ("MY EXPERTISE"): dark-mode.css layers the circle on top. */
        if (cs.webkitBackgroundClip === 'text' || cs.backgroundClip === 'text') {
            addTarget(el);
            return;
        }
        /* Outline / custom-fill text keeps its own look (ignore the
           transparent fill a lit parent passes down). */
        if (cs.webkitTextFillColor !== cs.color && !el.closest('.spot-on')) return;
        /* Pill or badge: clip a text-only span, never the fill itself. */
        if (cs.backgroundImage !== 'none' || !/^(transparent|rgba\(.*, 0\))$/.test(cs.backgroundColor)) {
            ownText(el).forEach(function (node) {
                var span = document.createElement('span');
                span.className = 'spot-txt';
                node.parentNode.insertBefore(span, node);
                span.appendChild(node);
                known.add(span);
                addTarget(span);
            });
            return;
        }
        /* Plain inline text inside a target (an <i> in a paragraph) is
           already covered by that target's clip. */
        var parent = el.parentElement;
        if (parent && ownText(parent).length) classify(parent);
        if (cs.display === 'inline' && cs.position === 'static' && cs.transform === 'none' &&
            cs.opacity === '1' && parent && parent.classList.contains('spot-t') &&
            getComputedStyle(parent).color === cs.color) return;
        addTarget(el);
    }

    var scanTimer = 0;
    function scan() {
        scanTimer = 0;
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        for (var n = walker.nextNode(); n; n = walker.nextNode()) {
            if (n.parentElement && /\S/.test(n.nodeValue)) classify(n.parentElement);
        }
    }
    scan();
    new MutationObserver(function () {
        if (!scanTimer) scanTimer = setTimeout(scan, 200);
    }).observe(document.body, { childList: true, subtree: true });

    function unlight(el) {
        if (lit.delete(el)) el.classList.remove('spot-on');
    }

    /* The frame runs on GSAP's ticker when available: GSAP renders its
       tweens first in each tick, so the ring position read here is the
       one painted this frame (no one-frame lag behind the ring). */
    var ticker = window.gsap && gsap.ticker;
    var pointerIn = false, running = false, raf = 0, poll = 0, lastChange = 0;

    function start() {
        clearTimeout(poll);
        poll = 0;
        if (running || !pointerIn) return;
        running = true;
        if (ticker) ticker.add(frame);
        else raf = requestAnimationFrame(rafLoop);
    }
    function stop() {
        running = false;
        if (ticker) ticker.remove(frame);
        else cancelAnimationFrame(raf);
    }
    function rafLoop() {
        frame();
        if (running) raf = requestAnimationFrame(rafLoop);
    }

    function frame() {
        var now = performance.now();
        /* Reads first ... */
        var b = ball.getBoundingClientRect();
        var R = b.width / 2, cx = b.left + R, cy = b.top + b.height / 2;
        var show = pointerIn && R > 0 && !ball.classList.contains('hovered') &&
            parseFloat(getComputedStyle(ball).opacity) > 0.05;
        var hits = [];
        if (show) {
            visible.forEach(function (el) {
                var r = el.getBoundingClientRect();
                var dx = Math.max(r.left - cx, 0, cx - r.right);
                var dy = Math.max(r.top - cy, 0, cy - r.bottom);
                if (r.width < 1 || r.height < 1 || dx * dx + dy * dy > R * R) return;
                /* A fill gained on hover (a button turning solid) would be
                   clipped to the glyphs and hide the label: skip it. */
                var bg = getComputedStyle(el).backgroundColor;
                if (bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return;
                var sx = el.offsetWidth ? r.width / el.offsetWidth : 1;
                var sy = el.offsetHeight ? r.height / el.offsetHeight : 1;
                hits.push([el,
                    (cx - r.left) / sx - el.clientLeft,
                    (cy - r.top) / sy - el.clientTop,
                    R / sx]);
            });
        }
        /* ... then writes, only where something changed. */
        var changed = false, next = new Set();
        hits.forEach(function (h) {
            var el = h[0];
            var key = h[1].toFixed(2) + ' ' + h[2].toFixed(2) + ' ' + h[3].toFixed(2);
            next.add(el);
            if (keys.get(el) !== key) {
                keys.set(el, key);
                el.style.setProperty('--spot-x', h[1].toFixed(2) + 'px');
                el.style.setProperty('--spot-y', h[2].toFixed(2) + 'px');
                el.style.setProperty('--spot-r', h[3].toFixed(2) + 'px');
                changed = true;
            }
            if (!lit.has(el)) {
                lit.add(el);
                el.classList.add('spot-on');
                changed = true;
            }
        });
        lit.forEach(function (el) {
            if (!next.has(el)) {
                unlight(el);
                changed = true;
            }
        });

        if (changed) lastChange = now;
        if (!pointerIn) {
            stop();
        } else if (now - lastChange >= 1300) {
            /* Idle: check again shortly instead of every frame. */
            stop();
            poll = setTimeout(start, 150);
        }
    }

    function wake() {
        lastChange = performance.now();
        start();
    }
    function leave() {
        pointerIn = false;
        clearTimeout(poll);
        poll = 0;
        stop();
        lit.forEach(unlight);
    }

    document.addEventListener('mousemove', function () {
        pointerIn = true;
        wake();
    }, { passive: true });
    /* Scroll (incl. ScrollSmoother's catch-up), clicks that open popups or
       accordions, and resizes all move text under a still ring. */
    window.addEventListener('scroll', wake, { passive: true, capture: true });
    window.addEventListener('wheel', wake, { passive: true });
    window.addEventListener('resize', wake);
    document.addEventListener('click', wake, true);
    document.addEventListener('keydown', wake);
    document.addEventListener('mouseout', function (e) {
        if (!e.relatedTarget) leave();
    });
    window.addEventListener('blur', leave);
})();
