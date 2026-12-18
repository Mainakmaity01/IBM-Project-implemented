
// ========================================
// 1. INITIALIZATION
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    // ========================================
    // 2. MOBILE HAMBURGER MENU
    // ========================================

    const menuBtn = document.getElementById("menu-btn");
    const navbar = document.getElementById("navbar");

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", () => {

            navbar.classList.toggle("show");

            const isOpen = navbar.classList.contains("show");

            menuBtn.setAttribute("aria-expanded", isOpen);

            menuBtn.innerHTML = isOpen
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';

        });

        // Close menu after clicking a navigation link

        document.querySelectorAll("#navbar a").forEach(link => {

            link.addEventListener("click", () => {

                navbar.classList.remove("show");

                menuBtn.setAttribute("aria-expanded", "false");

                menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

            });

        });

        // Close menu when clicking outside

        document.addEventListener("click", (event) => {

            if (
                !navbar.contains(event.target) &&
                !menuBtn.contains(event.target)
            ) {
                navbar.classList.remove("show");

                menuBtn.setAttribute("aria-expanded", "false");

                menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }

        });

    }


    // ========================================
    // 3. DARK / LIGHT MODE
    // ========================================

    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;

    function updateThemeIcon() {

        if (!themeToggle) return;

        const icon = themeToggle.querySelector("i");

        if (!icon) return;

        if (body.classList.contains("dark-mode")) {

            icon.className = "fas fa-sun";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

        } else {

            icon.className = "fas fa-moon";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

        }

    }

    // Load saved theme

    try {

        const savedTheme = localStorage.getItem("portfolio-theme");

        if (savedTheme === "dark") {
            body.classList.add("dark-mode");
        }

    } catch (error) {
        console.warn("Theme preference could not be loaded.");
    }

    updateThemeIcon();

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            body.classList.toggle("dark-mode");

            const currentTheme = body.classList.contains("dark-mode")
                ? "dark"
                : "light";

            try {
                localStorage.setItem("portfolio-theme", currentTheme);
            } catch (error) {
                console.warn("Theme preference could not be saved.");
            }

            updateThemeIcon();

        });

    }


    // ========================================
    // 4. GALLERY CATEGORY FILTER
    // ========================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            // Remove active class from all buttons

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const filterValue = button.dataset.filter;

            galleryItems.forEach(item => {

                const category = item.dataset.category;

                if (
                    filterValue === "all" ||
                    category === filterValue
                ) {

                    item.classList.remove("hide");

                } else {

                    item.classList.add("hide");

                }

            });

        });

    });


    // ========================================
    // 5. IMAGE LIGHTBOX
    // ========================================

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");

    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    const imageButtons = document.querySelectorAll(".view-image");

    let currentImageIndex = 0;
    let visibleImages = [];
    let previousFocus = null;

    function getVisibleImages() {

        return Array.from(galleryItems).filter(item => {

            return !item.classList.contains("hide");

        });

    }

    function openLightbox(index) {

        if (!lightbox || !lightboxImg) return;

        visibleImages = getVisibleImages();

        if (visibleImages.length === 0) return;

        currentImageIndex =
            (index + visibleImages.length) % visibleImages.length;

        const image = visibleImages[currentImageIndex]
            .querySelector("img");

        if (!image) return;

        previousFocus = document.activeElement;

        lightboxImg.src = image.src;
        lightboxImg.alt = image.alt;

        lightbox.classList.add("active");

        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        closeBtn?.focus();

    }

    function closeLightbox() {

        if (!lightbox) return;

        lightbox.classList.remove("active");

        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (lightboxImg) {
            lightboxImg.src = "";
        }

        if (previousFocus && previousFocus.isConnected) {
            previousFocus.focus();
        }

    }

    function changeLightboxImage(direction) {

        if (!lightbox || !lightbox.classList.contains("active")) {
            return;
        }

        visibleImages = getVisibleImages();

        if (visibleImages.length === 0) {
            closeLightbox();
            return;
        }

        currentImageIndex =
            (currentImageIndex + direction + visibleImages.length)
            % visibleImages.length;

        const image = visibleImages[currentImageIndex]
            .querySelector("img");

        if (image && lightboxImg) {

            lightboxImg.src = image.src;
            lightboxImg.alt = image.alt;

        }

    }

    // Open image

    imageButtons.forEach(button => {

        button.addEventListener("click", () => {

            const galleryItem = button.closest(".gallery-item");

            visibleImages = getVisibleImages();

            const index = visibleImages.indexOf(galleryItem);

            if (index !== -1) {
                openLightbox(index);
            }

        });

    });

    // Close button

    closeBtn?.addEventListener("click", closeLightbox);

    // Previous button

    prevBtn?.addEventListener("click", () => {
        changeLightboxImage(-1);
    });

    // Next button

    nextBtn?.addEventListener("click", () => {
        changeLightboxImage(1);
    });

    // Close when clicking background

    lightbox?.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    // ========================================
    // 6. KEYBOARD CONTROLS
    // ========================================

    document.addEventListener("keydown", event => {

        if (!lightbox || !lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {

            closeLightbox();

        } else if (event.key === "ArrowRight") {

            changeLightboxImage(1);

        } else if (event.key === "ArrowLeft") {

            changeLightboxImage(-1);

        }

    });


    // ========================================
    // 7. NAVBAR BACKGROUND & ACTIVE LINK
    // ========================================

    const header = document.querySelector("header");

    const navLinks = document.querySelectorAll(".nav-link");

    const sections = document.querySelectorAll("section[id]");

    function updateNavbar() {

        // Header shadow

        if (header) {

            header.classList.toggle(
                "scrolled",
                window.scrollY > 50
            );

        }

        // Active navigation link

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - (header?.offsetHeight || 80) - 20;

            const sectionBottom =
                sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === `#${currentSection}`
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateNavbar);

    window.addEventListener("load", updateNavbar);

    updateNavbar();


    // ========================================
    // 8. SMOOTH NAVIGATION SCROLL
    // ========================================

    navLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const headerHeight = header
                ? header.offsetHeight
                : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

        });

    });


    // ========================================
    // 9. CONTACT FORM VALIDATION
    // ========================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const name =
                document.getElementById("name")?.value.trim();

            const email =
                document.getElementById("email")?.value.trim();

            const subject =
                document.getElementById("subject")?.value.trim();

            const message =
                document.getElementById("message")?.value.trim();

            if (!name || !email || !subject || !message) {

                alert("Please fill in all fields.");

                return;

            }

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                alert("Please enter a valid email address.");

                return;

            }

            alert(
                "Thank you, " + name +
                "! Your form has been validated."
            );

            contactForm.reset();

        });

    }


    // ========================================
    // 10. BACK TO TOP
    // ========================================

    const backToTop = document.getElementById("back-to-top");

    window.scrollToTop = function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

    if (backToTop) {

        backToTop.addEventListener("click", scrollToTop);

    }


    // ========================================
    // 11. IMAGE LOADING ERROR HANDLING
    // ========================================

    document.querySelectorAll("img").forEach(image => {

        image.addEventListener("error", () => {

            console.warn(
                "Image could not be loaded:",
                image.getAttribute("src")
            );

        });

    });

});
