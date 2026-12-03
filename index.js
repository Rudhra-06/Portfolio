// Small progressive enhancements: current year and reveal-on-scroll.
document.addEventListener("DOMContentLoaded", () => {
    const yearLabel = document.querySelector(".footer-links span");
    if (yearLabel) yearLabel.textContent = `© ${new Date().getFullYear()} RUDHRASHINI M S`;

    const items = document.querySelectorAll(".panel, .project-card");
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        items.forEach(item => {
            item.classList.add("reveal");
            observer.observe(item);
        });
    }
});
