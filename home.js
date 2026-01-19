document.addEventListener('DOMContentLoaded', () => {
    // 1. Slider Logic (Exactly 2 Seconds)
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.nav-dot');
    let currentSlide = 0;
    const slideTime = 2000; // 2 Seconds

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }

    function autoPlay() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    let interval = setInterval(autoPlay, slideTime);

    // 2. Counter Animation
    const counters = document.querySelectorAll('.counter');
    const countObserver = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting) {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const update = () => {
                    const count = +counter.innerText;
                    const speed = target / 100;
                    if(count < target) {
                        counter.innerText = Math.ceil(count + speed);
                        setTimeout(update, 20);
                    } else { counter.innerText = target; }
                };
                update();
            });
            countObserver.unobserve(entries[0].target);
        }
    }, { threshold: 0.5 });

    countObserver.observe(document.querySelector('.metrics-section'));

    // 3. Scroll Reveal for 8 Boxes
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.solution-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        card.style.transition = 'all 0.8s ease-out';
        revealObserver.observe(card);
    });
});


// 4. Parallax Effect for CTA Banner
    window.addEventListener('scroll', () => {
        const cta = document.querySelector('.cta-banner');
        if (cta) {
            let offset = window.pageYOffset;
            cta.style.backgroundPositionY = (offset * 0.4) + 'px';
        }
    });

    // 5. Reveal Animation for CTA Content
    const ctaObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active-reveal');
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.cta-content .scroll-reveal').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 1s ease-out';
        ctaObserver.observe(el);
    });