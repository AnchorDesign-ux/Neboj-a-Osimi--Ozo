
document.addEventListener("DOMContentLoaded", function () {

    // Postepeno pojavljivanje sadržajnih celina
    const sections = document.querySelectorAll(".content-section");

    if ("IntersectionObserver" in window) {
        sections.forEach(function (section) {
            section.style.opacity = "0";
            section.style.transform = "translateY(25px)";
            section.style.transition =
                "opacity 0.8s ease, transform 0.8s ease";
        });

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15
        });

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }

    // Glatko pomeranje do sekcija
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // Označavanje aktivne sekcije u navigaciji
    const navLinks = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    navLinks.forEach(function (link) {
                        link.removeAttribute("aria-current");

                        if (
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        ) {
                            link.setAttribute("aria-current", "location");
                        }
                    });
                }
            });
        }, {
            threshold: 0.5
        });

        sections.forEach(function (section) {
            if (section.id) {
                sectionObserver.observe(section);
            }
        });
    }

});
jesam
