document.addEventListener("DOMContentLoaded", () => {
    // Current Year for Footer
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Theme Toggle
    const themeBtn = document.getElementById("theme-btn");
    const sunIcon = document.querySelector(".sun-icon");
    const moonIcon = document.querySelector(".moon-icon");

    // Check for saved user preference
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        document.body.setAttribute("data-theme", "light");
        if (sunIcon && moonIcon) {
            sunIcon.style.display = "none";
            moonIcon.style.display = "block";
        }
    }

    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            if (document.body.getAttribute("data-theme") === "light") {
                document.body.removeAttribute("data-theme");
                sunIcon.style.display = "block";
                moonIcon.style.display = "none";
                localStorage.setItem("theme", "dark");
            } else {
                document.body.setAttribute("data-theme", "light");
                sunIcon.style.display = "none";
                moonIcon.style.display = "block";
                localStorage.setItem("theme", "light");
            }
        });
    }

    // Custom Cursor
    const cursorDot = document.querySelector("[data-cursor-dot]");
    const cursorOutline = document.querySelector("[data-cursor-outline]");

    window.addEventListener("mousemove", (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        if (cursorDot && cursorOutline) {
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Adding a slight delay to the outline for a smooth trailing effect
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        }
    });

    // Hover effect for cursor
    const clickableElements = document.querySelectorAll("a, button, .hover-glow, .skill-tag, input, textarea");

    clickableElements.forEach(el => {
        el.addEventListener("mouseenter", () => {
            if (cursorOutline) {
                cursorOutline.style.width = "50px";
                cursorOutline.style.height = "50px";
                cursorOutline.style.backgroundColor = "rgba(247, 37, 133, 0.1)";
            }
        });

        el.addEventListener("mouseleave", () => {
            if (cursorOutline) {
                cursorOutline.style.width = "30px";
                cursorOutline.style.height = "30px";
                cursorOutline.style.backgroundColor = "transparent";
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Reveal Animations on Scroll
    const revealElements = document.querySelectorAll(".reveal, .fade-in");

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);

    // Trigger once on load
    revealOnScroll();

    // Mobile Menu Toggle
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const navLinksItems = document.querySelectorAll(".nav-link");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navLinks.classList.toggle("active");
        });

        // Close menu when a link is clicked
        navLinksItems.forEach(item => {
            item.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navLinks.classList.remove("active");
            });
        });
    }

    // Smooth Scrolling for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Code Block Animation Typing Effect
    const codeBlock = document.querySelector("code");
    if (codeBlock) {
        const codeText = codeBlock.innerHTML;
        codeBlock.innerHTML = '';

        let i = 0;
        const typeWriter = () => {
            if (i < codeText.length) {
                codeBlock.innerHTML += codeText.charAt(i);
                i++;
                setTimeout(typeWriter, 5); // Fast typing speed
            }
        };

        // Check if code block is in view before starting to type
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeWriter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(codeBlock);
    }
});
