/* ==========================================================
   ENGINEERING JOURNEY — GALLERY INTERACTIONS
   GSAP ScrollTrigger + Clip-Path + Lenis Smooth Scroll
   Adapted from CodePen: moussamamadou/XJWrMEx
   ========================================================== */

document.addEventListener('DOMContentLoaded', function () {

    gsap.registerPlugin(ScrollTrigger);

    // ──────────────────────────────────────────────────────
    //  REFERENCES
    // ──────────────────────────────────────────────────────
    const workSection = document.querySelector('[data-work="section"]');
    const workItems = document.querySelectorAll('[data-work="item"]');
    const nav = document.querySelector('.nav');

    // ── NAV COLOR SWITCH ──
    ScrollTrigger.create({
        trigger: workSection,
        start: 'top 50px',
        end: 'bottom 50px',
        onEnter: () => nav.classList.add('is-dark'),
        onLeave: () => nav.classList.remove('is-dark'),
        onEnterBack: () => nav.classList.add('is-dark'),
        onLeaveBack: () => nav.classList.remove('is-dark')
    });

    // ──────────────────────────────────────────────────────
    //  GHOST SCROLL CONTAINERS
    //  Each ghost div is 300vh tall — provides the scroll
    //  distance that drives each panel's clip-path reveal.
    // ──────────────────────────────────────────────────────
    const ghostContainer = document.createElement('div');
    ghostContainer.className = 'ghost_work-container';
    workSection.appendChild(ghostContainer);

    const ghostItems = Array.from(workItems).map(() => {
        const ghostItem = document.createElement('div');
        ghostItem.className = 'ghost_work-item';
        ghostItem.style.cssText = 'width: 100%; height: 300vh;';
        ghostContainer.appendChild(ghostItem);
        return ghostItem;
    });

    // ──────────────────────────────────────────────────────
    //  INITIAL SETUP
    //  All panels start fixed, fully clipped (hidden)
    // ──────────────────────────────────────────────────────
    gsap.set(workItems, {
        position: 'fixed',
        top: '0',
        clipPath: 'inset(0 0% 0 100%)'
    });

    // ──────────────────────────────────────────────────────
    //  SCROLL TRIGGER BASE CONFIG
    // ──────────────────────────────────────────────────────
    const getBaseScrollTrigger = (ghostItem) => ({
        trigger: ghostItem,
        scrub: true,
        start: 'top bottom',
        end: '+200vh top'
    });

    // ──────────────────────────────────────────────────────
    //  IMAGE POSITIONS — Engineering-style entrance
    //  Images fly in from scattered positions and settle
    //  into a composed arrangement.
    // ──────────────────────────────────────────────────────
    const getImageInitialPosition = (index, imageIndex) => {
        const positions = {
            0: {
                scale: 0.8,
                y: index % 2 === 0 ? '175vh' : '-120vh',
                rotateZ: index % 2 === 0 ? '-5deg' : '5deg',
                zIndex: index % 2 === 0 ? '3' : '1'
            },
            1: {
                scale: 0.8,
                y: index % 2 === 0 ? '-225vh' : '300vh',
                zIndex: index % 2 === 0 ? '1' : '3',
                rotateZ: index % 2 === 0 ? '5deg' : '-5deg'
            },
            2: {
                scale: 0.8,
                y: index % 2 === 0 ? '300vh' : '-120vh',
                zIndex: index % 2 === 0 ? '3' : '3',
                rotateZ: index % 2 === 0 ? '5deg' : '5deg'
            },
            3: {
                scale: 0.8,
                y: index % 2 === 0 ? '-100vh' : '175vh',
                zIndex: index % 2 === 0 ? '1' : '1',
                rotateZ: index % 2 === 0 ? '-5deg' : '-5deg'
            }
        };
        return positions[imageIndex] || positions[0];
    };

    const getImageFinalPosition = (index, imageIndex) => ({
        scale: 1,
        y: index % 2 === 0
            ? (imageIndex % 2 === 0 ? '2vh' : '-2vh')
            : (imageIndex % 2 === 0 ? '-2vh' : '2vh'),
        rotateZ: index % 2 === 0
            ? (imageIndex % 2 === 0 ? '2.5deg' : '-2.5deg')
            : (imageIndex % 2 === 0 ? '-2.5deg' : '2.5deg')
    });

    // ──────────────────────────────────────────────────────
    //  PROCESS EACH WORK ITEM
    // ──────────────────────────────────────────────────────
    workItems.forEach((element, index) => {
        const lines = element.querySelectorAll('[data-line]');
        const itemBackground = element.querySelector('[data-work="item-background"]');
        const itemContainer = element.querySelector('[data-work="item-container"]');
        const itemImages = gsap.utils.toArray(
            element.querySelectorAll('[data-work="item-image"]')
        );

        // Initial states
        gsap.set(itemBackground, { scale: 1.2 });
        gsap.set(itemContainer, { xPercent: 40 });

        // ── CLIP-PATH REVEAL (right-to-left wipe) ──
        gsap.to(element, {
            clipPath: 'inset(0 0 0 0%)',
            scrollTrigger: getBaseScrollTrigger(ghostItems[index])
        });

        // ── CONTAINER PARALLAX SHIFT ──
        gsap.to(itemContainer, {
            xPercent: 0,
            scrollTrigger: getBaseScrollTrigger(ghostItems[index])
        });

        // ── BACKGROUND SCALE DOWN ──
        gsap.to(itemBackground, {
            scale: 1,
            scrollTrigger: getBaseScrollTrigger(ghostItems[index])
        });

        // ── TEXT LINE ANIMATIONS ──
        if (lines.length >= 2) {
            [0, 1].forEach(i => {
                gsap.set(lines[i], {
                    zIndex: 2,
                    opacity: 0.9
                });
                gsap.from(lines[i], {
                    opacity: i === 0 ? 0.95 : 0.5,
                    yPercent: i === 0 ? 125 : -125,
                    ease: 'power2.inOut',
                    duration: 1.25,
                    scrollTrigger: {
                        trigger: ghostItems[index],
                        scrub: true,
                        start: '-25% top',
                        end: '15% top',
                        toggleActions: 'play reverse restart reverse'
                    }
                });
            });
        }

        // ── IMAGE SCATTER → COMPOSE ANIMATION ──
        itemImages.forEach((image, imageIndex) => {
            gsap.set(image, getImageInitialPosition(index, imageIndex));
            gsap.to(image, {
                ...getImageFinalPosition(index, imageIndex),
                scrollTrigger: {
                    trigger: ghostItems[index],
                    scrub: true,
                    start: '5% top',
                    end: '50% top'
                }
            });
        });

        // ── BACKGROUND BLUR (as images arrive) ──
        gsap.to(itemBackground, {
            filter: 'blur(0px)',
            scrollTrigger: {
                trigger: ghostItems[index],
                scrub: true,
                start: '20% top',
                end: '55% top'
            }
        });

        // ── EXIT ANIMATION (slide out when next panel comes) ──
        gsap.to(element, {
            xPercent: index === workItems.length - 1 ? 0 : -40,
            yPercent: index === workItems.length - 1 ? -40 : 0,
            scrollTrigger: {
                trigger: ghostItems[index],
                scrub: true,
                start: '100% bottom',
                toggleActions: 'play reverse play reverse'
            }
        });

        // ── OVERLAY DARKEN (Removed) ──
        // gsap.to(itemOverlay, {
        //     opacity: 0.85,
        //     scrollTrigger: {
        //         trigger: ghostItems[index],
        //         scrub: true,
        //         start: '100% bottom',
        //         toggleActions: 'play reverse play reverse'
        //     }
        // });
    });

    // ──────────────────────────────────────────────────────
    //  SCROLL PROGRESS BAR
    // ──────────────────────────────────────────────────────
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            progressBar.style.width = progress + '%';
        }, { passive: true });
    }

    // ──────────────────────────────────────────────────────
    //  NAV STAGE INDICATOR
    // ──────────────────────────────────────────────────────
    const stageIndicator = document.querySelector('.nav_stage');
    if (stageIndicator) {
        const stageNames = [
            'Industrial Drawing',
            'Sketching',
            '3D Modelling',
            'Assembly Design',
            'Drafting',
            'GD&T Analysis',
            'Industrial Projects'
        ];

        ghostItems.forEach((ghost, i) => {
            ScrollTrigger.create({
                trigger: ghost,
                start: 'top center',
                end: 'bottom center',
                onEnter: () => {
                    stageIndicator.textContent = `${String(i + 1).padStart(2, '0')} / ${String(ghostItems.length).padStart(2, '0')}  —  ${stageNames[i] || ''}`;
                },
                onEnterBack: () => {
                    stageIndicator.textContent = `${String(i + 1).padStart(2, '0')} / ${String(ghostItems.length).padStart(2, '0')}  —  ${stageNames[i] || ''}`;
                }
            });
        });
    }

    // ──────────────────────────────────────────────────────
    //  LENIS SMOOTH SCROLL
    // ──────────────────────────────────────────────────────
    new Lenis({
        autoRaf: true,
        lerp: 0.05,
        wheelMultiplier: 0.7
    });

});
