document.addEventListener('DOMContentLoaded', () => {
    // ---- Particle Animation ----
    const particlesContainer = document.querySelector('.particles');
    if (particlesContainer) {
        const count = 20;
        particlesContainer.innerHTML = '';
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = 2 + Math.random() * 4;
            const left = Math.random() * 100;
            const duration = 12 + Math.random() * 18;
            const delay = Math.random() * 10;
            particle.style.cssText = `
                left: ${left}%;
                width: ${size}px;
                height: ${size}px;
                animation-duration: ${duration}s;
                animation-delay: ${delay}s;
                opacity: ${0.2 + Math.random() * 0.4};
            `;
            particlesContainer.appendChild(particle);
        }
    }

    // ---- Counter Animation ----
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.dataset.target);
                    animateCounter(entry.target, target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    }

    function animateCounter(element, target) {
        let current = 0;
        const increment = Math.ceil(target / 40);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = current;
        }, 40);
    }

    // ---- Scroll Animations ----
    const animElements = document.querySelectorAll('.step, .feature-card, .tech-item, .contact-info-item');
    if (animElements.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '0';
                    entry.target.style.transform = 'translateY(24px)';
                    setTimeout(() => {
                        entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, i * 80);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        animElements.forEach(el => observer.observe(el));
    }

    // ---- Prediction Bar Animation ----
    const bars = document.querySelectorAll('.pred-bar-fill');
    bars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = width;
        }, 200);
    });
});
