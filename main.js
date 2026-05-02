gsap.registerPlugin(ScrollTrigger);

const scrollContainer = document.querySelector('.scroll-container');

// Hero Açılış
const tl = gsap.timeline();
tl.from("nav", {y: -100, opacity: 0, duration: 1, ease: "power3.out"})
  .from(".location", {y: 20, opacity: 0, duration: 0.8}, "-=0.5")
  .from("#hero h1", {y: 50, opacity: 0, duration: 1, ease: "power4.out"}, "-=0.6")
  .from(".gold-line", {width: 0, duration: 0.8, ease: "power2.out"}, "-=0.4")
  .from(".slogan", {x: -20, opacity: 0, duration: 0.8}, "-=0.4");

// Scroll ile Gelen Animasyonlar
document.querySelectorAll('.snap-section').forEach(section => {
    
    const revealLeft = section.querySelector('.reveal-left');
    if(revealLeft) {
        gsap.from(revealLeft, {
            scrollTrigger: { trigger: section, scroller: scrollContainer, start: "top 60%" },
            x: -100, opacity: 0, duration: 1.2, ease: "power3.out"
        });
    }

    const revealRight = section.querySelector('.reveal-right');
    if(revealRight) {
        gsap.from(revealRight, {
            scrollTrigger: { trigger: section, scroller: scrollContainer, start: "top 60%" },
            x: 100, opacity: 0, duration: 1.2, ease: "power3.out"
        });
    }

    const revealUp = section.querySelector('.reveal-up');
    if(revealUp) {
        gsap.from(revealUp.children, {
            scrollTrigger: { trigger: section, scroller: scrollContainer, start: "top 70%" },
            y: 50, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out"
        });
    }

    const revealScale = section.querySelector('.reveal-scale');
    if(revealScale) {
        gsap.from(revealScale, {
            scrollTrigger: { trigger: section, scroller: scrollContainer, start: "top 60%" },
            scale: 0.9, opacity: 0, duration: 1.5, ease: "power2.out"
        });
    }
});