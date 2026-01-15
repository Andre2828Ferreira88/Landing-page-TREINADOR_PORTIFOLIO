// Seleciona automaticamente os elementos que devem animar
const animatedElements = document.querySelectorAll(
    'section, .benefit, .step, .testimonial'
);

// Aplica classe inicial
animatedElements.forEach(el => {
    el.classList.add('scroll-animate');
});

const animateOnScroll = () => {
    const windowHeight = window.innerHeight;

    animatedElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const offset = 120;

        if (elementTop < windowHeight - offset) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);
