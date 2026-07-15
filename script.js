// =====================================
// Fast Premium Scroll Animation
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const elements = document.querySelectorAll(
        "h1, h2, h3, h4, p, img, button, section, .rounded-3xl"
    );

    elements.forEach((el) => {

        el.style.opacity = "0";
        el.style.transform = "translateY(35px)";
        el.style.transition = "all 0.55s cubic-bezier(0.22,1,0.36,1)";
    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.02,
        rootMargin: "0px 0px -40px 0px"
    });

    elements.forEach((el) => observer.observe(el));

});