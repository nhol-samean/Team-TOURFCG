document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-component]").forEach(async element => {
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

            if (name === "Header") {
                setupAccount();
                setActiveLink(element);
            }
        } catch (error) {
            console.error(error);
        }
    });
});

// SETUP USER ACCOUNT
function setupAccount() {
    const signInBtn = document.getElementById("signInBtn")
        || document.querySelector(".sign-in-btn");
    const profileLink = document.getElementById("profileLink");
    const profileIcon = document.getElementById("profileIcon");
    const navPic = document.getElementById("navProfilePic");
    const email = sessionStorage.getItem("tourfcg_user");

    let account = null;
    try {
        account = email
            ? JSON.parse(localStorage.getItem("tourfcg_" + email) || "null")
            : null;
    } catch (error) {
        console.error("Profile error:", error);
    }

    if (!account) return;

    // LOGOUT
    if (signInBtn) {
        signInBtn.textContent = "Logout";
        signInBtn.href = "#";
        signInBtn.addEventListener("click", e => {
            e.preventDefault();
            sessionStorage.removeItem("tourfcg_user");
            sessionStorage.removeItem("booking");
            location.reload();
        });
    }

    // PROFILE
    if (!profileLink || !profileIcon || !navPic) return;

    profileLink.href = "/components/pages/contact/profile.html";
    profileLink.title = account.name || "My Profile";

    const photo = account.photo || localStorage.getItem("profilePic");

    if (photo) {
        navPic.onload = () => {
            navPic.hidden = false;
            navPic.style.display = "block";
            profileIcon.style.display = "none";
        };
        navPic.onerror = () => {
            navPic.hidden = true;
            navPic.style.display = "none";
            profileIcon.style.display = "inline-block";
        };
        navPic.src = photo;
    }
}

// HIGHLIGHT CURRENT PAGE IN MENU
function setActiveLink(headerElement) {
    const normalize = path => path.toLowerCase().replace(/\/(index\.html)?$/, "") || "/";
    const currentPage = normalize(window.location.pathname);

    headerElement.querySelectorAll(".head a, .mobile-menu a").forEach(link => {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;
        const linkPage = normalize(new URL(href, window.location.href).pathname);
        link.classList.toggle("active", linkPage === currentPage);
    });
}