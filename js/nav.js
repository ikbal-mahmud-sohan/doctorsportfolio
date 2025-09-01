document.addEventListener("DOMContentLoaded", function () {
    fetch("navbar.html")
        .then((response) => response.text())
        .then((html) => {
            document.getElementById("navbar-placeholder").innerHTML = html;

            // Highlight active link
            const currentPage = window.location.pathname.split("/").pop(); // e.g., 'about.html'
            const navLinks = document.querySelectorAll(".nav-link");

            navLinks.forEach((link) => {
                console.log("link", link); // Your debug log
                const href = link.getAttribute("href").split("/").pop(); // normalize ../about.html to about.html
                // console.log("href",href)
                console.log("currentPage", currentPage)
                if (href === currentPage) {
                    link.classList.remove("text-white");
                    link.classList.add("text-doctor-primary", "active");
                }
                let AboutNav = document.getElementById("AboutNav")

                let GalleryNav = document.getElementById("GalleryNav")

                if (currentPage == "education.html") {
                    AboutNav.classList.add("text-doctor-primary", "active")
                    AboutNav.classList.remove("text-white")
                }
                if (currentPage == "experience.html") {
                    AboutNav.classList.add("text-doctor-primary", "active")
                    AboutNav.classList.remove("text-white")
                }
                if (currentPage == "symptom.html") {
                    GalleryNav.classList.add("text-doctor-primary", "active")
                    GalleryNav.classList.remove("text-white")
                }
                if (currentPage == "reunion.html") {
                    GalleryNav.classList.add("text-doctor-primary", "active")
                    GalleryNav.classList.remove("text-white")
                }
                if (currentPage == "conference.html") {
                    GalleryNav.classList.add("text-doctor-primary", "active")
                    GalleryNav.classList.remove("text-white")
                }
            });
        })
        .catch((error) => {
            console.error("Error loading navbar:", error);
        });
});