
document.addEventListener("DOMContentLoaded", async () => {

    // LOAD NAVBAR PROFILE
    function loadNavbarProfile() {

        const email = sessionStorage.getItem("tourfcg_user");

        const profileLink = document.getElementById("profileLink");
        const profileIcon = document.getElementById("profileIcon");
        const navPic = document.getElementById("navProfilePic");

        if (!profileLink || !profileIcon || !navPic) return;

        // Default icon
        navPic.hidden = true;
        profileIcon.style.display = "block";

        if (!email) return;

        const saved = localStorage.getItem("tourfcg_" + email);

        if (!saved) return;

        try {
            const account = JSON.parse(saved);

            profileLink.href =
                "/components/pages/contact/profile.html";

            if (account.photo) {
    navPic.onload = () => {
        navPic.hidden = false;
        profileIcon.style.display = "none";
    };

    navPic.onerror = () => {
        navPic.hidden = true;
        profileIcon.style.display = "block";
        console.error("Profile image failed to load");
    };

    navPic.src = account.photo;
}

        } catch (error) {
            console.error("Profile error:", error);
        }
    }
document.addEventListener("DOMContentLoaded", function () {

    const email = sessionStorage.getItem("tourfcg_user");

    const signInBtn = document.querySelector(".sign-in-btn");
    const navPic = document.getElementById("navProfilePic");
    const profileIcon = document.getElementById("profileIcon");

    if (!email) return;

    const savedAccount = localStorage.getItem("tourfcg_" + email);

    if (!savedAccount) return;

    const account = JSON.parse(savedAccount);

    if (signInBtn) {
        signInBtn.style.display = "none";
    }

    if (account.photo && navPic && profileIcon) {

        navPic.onload = function () {
            navPic.style.display = "block";
            profileIcon.style.display = "none";
        };

        navPic.onerror = function () {
            navPic.style.display = "none";
            profileIcon.style.display = "inline-block";
        };

        navPic.src = account.photo;
    }

});
    // LOAD COMPONENTS
    const components = document.querySelectorAll("[data-component]");

    await Promise.all(Array.from(components).map(async (element) => {
        const name = element.dataset.component;

        try {
            const response = await fetch(`/components/${name}.html`);
            if (!response.ok) throw new Error(`Cannot load ${name}`);
            element.innerHTML = await response.text();

            const href = `/css/${name.toLowerCase()}.css`;
            if (!document.querySelector(`link[href="${href}"]`)) {
                const link = document.createElement("link");
                link.rel = "stylesheet";
                link.href = href;
                document.head.appendChild(link);
            }

            const html = await response.text();

            element.innerHTML = html;

            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = `/css/${name}.css`;
            document.head.appendChild(link);

            // Update profile after component loads
            loadNavbarProfile();

        } catch (error) {
            console.error(error);
        }
    }));

    });
fetch("/components/header.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;
    })
    .catch(error => console.error("Header loading error:", error));
fetch("/components/header.html")
    .then(response => {
        if (!response.ok) {
            throw new Error("Header not found");
        }
        return response.text();
    })
    .then(data => {
        document.getElementById("header").innerHTML = data;

        const currentPage = window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();

        const links = document.querySelectorAll(".header li a");

        links.forEach(link => {
            const linkPage = new URL(
                link.href,
                window.location.href
            ).pathname.split("/").pop().toLowerCase();

            if (linkPage === currentPage) {
                link.classList.add("active");
            }
        });
    })
    .catch(error => console.error(error));
    function setActiveLink(headerElement) {

    const currentPage = window.location.pathname
        .replace(/\/+$/, "")
        .toLowerCase();

    const links = headerElement.querySelectorAll(
        ".head a, .mobile-menu a"
    );

    links.forEach(link => {

        const linkPage = new URL(
            link.getAttribute("href"),
            window.location.href
        ).pathname.replace(/\/+$/, "").toLowerCase();

        link.classList.toggle(
            "active",
            linkPage === currentPage
        );

    });
}

