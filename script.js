document.addEventListener("DOMContentLoaded", () => {
    // 1. Loading Screen Logic
    const loader = document.getElementById("loading-screen");
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            setTimeout(() => {
                loader.style.display = "none";
            }, 1000);
        }, 1500); 
    }

    // 2. Mobile Sidebar & Overlay Logic
    const mobileToggle = document.getElementById("mobile-toggle");
    const closeMenu = document.getElementById("close-menu");
    const navLinks = document.getElementById("nav-links");
    const mobileOverlay = document.getElementById("mobile-overlay");

    function openNav() {
        navLinks.classList.add("active");
        mobileOverlay.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent background scrolling
    }

    function closeNav() {
        navLinks.classList.remove("active");
        mobileOverlay.classList.remove("active");
        document.body.style.overflow = "auto";
    }

    if (mobileToggle) mobileToggle.addEventListener("click", openNav);
    if (closeMenu) closeMenu.addEventListener("click", closeNav);
    if (mobileOverlay) mobileOverlay.addEventListener("click", closeNav);

    // Mobile Dropdown Toggle
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 900) {
                e.preventDefault();
                toggle.parentElement.classList.toggle('active');
            }
        });
    });

    // 3. High-End Scroll Reveal
    const revealOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("active");
            observer.unobserve(entry.target); 
        });
    }, revealOptions);

    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

    // 4. Staggered reveals for grids
    const staggerContainers = document.querySelectorAll(".grid-4, .grid-3, .grid-2");
    staggerContainers.forEach(container => {
        const items = container.querySelectorAll(".reveal-stagger");
        if (items.length === 0) return;

        const staggerObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    items.forEach((item, index) => {
                        setTimeout(() => { item.classList.add("active"); }, index * 150);
                    });
                    obs.unobserve(entry.target);
                }
            });
        }, revealOptions);
        staggerObserver.observe(container);
    });
});