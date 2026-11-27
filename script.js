
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

// Close mobile menu after clicking a navigation link
document.querySelectorAll("#navLinks a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// Highlight Active Navigation Section
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(
    "#navLinks a[href^='#']"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                navItems.forEach((item) => {

                    item.classList.toggle(
                        "active",
                        item.getAttribute("href") ===
                        `#${entry.target.id}`
                    );

                });

            }

        });
    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach((section) => {
    observer.observe(section);
});


// Contact Form Handling
const contactForm = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    // Validate form fields
    if (!contactForm.reportValidity()) {
        return;
    }

    // Get visitor name
    const visitorName = document
        .getElementById("name")
        .value
        .trim();

    // Display success message
    feedback.textContent =
        `Thank you, ${visitorName}! Your message is ready. Connect a form service to receive submissions.`;

    // Clear form fields
    contactForm.reset();

});
