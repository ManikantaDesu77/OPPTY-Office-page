const observerOptions = {
    threshold: 0.2
};

const innovationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Staggered animation: each card waits slightly longer
            setTimeout(() => {
                entry.target.classList.add('active');
            }, index * 200); 
        }
    });
}, observerOptions);

document.querySelectorAll('.innovation-card').forEach(card => {
    innovationObserver.observe(card);
});

const standardsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Fill the progress bar to 99%
            const bar = entry.target.querySelector('.maturity-bar-fill');
            if(bar) bar.style.width = '99.99%';
        }
    });
}, { threshold: 0.5 });

standardsObserver.observe(document.querySelector('.oppty-standards'));