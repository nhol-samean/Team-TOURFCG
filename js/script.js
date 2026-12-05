
document.addEventListener("DOMContentLoaded", async () => {

    // LOAD COMPONENTS
    const components = document.querySelectorAll("[data-component]");

    await Promise.all(
        Array.from(components).map(async (element) => {

            const name = element.dataset.component;

            try {
                const response = await fetch(`/components/${name}.html`);

                if (!response.ok) {
                    throw new Error(`Cannot load ${name}`);
                }

                const html = await response.text();
                element.innerHTML = html;

                // LOAD COMPONENT CSS
                const href = `/css/${name.toLowerCase()}.css`;

                if (!document.querySelector(`link[href="${href}"]`)) {
                    const link = document.createElement("link");
                    link.rel = "stylesheet";
                    link.href = href;
                    document.head.appendChild(link);
                }

                // SETUP ACCOUNT AFTER HEADER LOAD
                if (name === "Header") {
                    setupAccount();
                }

            } catch (error) {
                console.error(error);
            }
        })
    );

});


// SETUP USER ACCOUNT
function setupAccount() {

    const signInBtn =
        document.getElementById("signInBtn") ||
        document.querySelector(".sign-in-btn");

    const profileLink = document.getElementById("profileLink");
    const profileIcon = document.getElementById("profileIcon");
    const navPic = document.getElementById("navProfilePic");

    const email = sessionStorage.getItem("tourfcg_user");

    const saved = email
        ? localStorage.getItem("tourfcg_" + email)
        : null;

    let account = null;

    try {
        account = saved ? JSON.parse(saved) : null;
    } catch (error) {
        console.error("Profile error:", error);
    }

    // DEFAULT PROFILE ICON
    if (navPic) navPic.hidden = true;
    if (profileIcon) profileIcon.style.display = "block";

    if (!account) return;

    // LOGOUT
    if (signInBtn) {

        signInBtn.textContent = "Logout";
        signInBtn.href = "#";

        signInBtn.addEventListener("click", (e) => {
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
            profileIcon.style.display = "block";
        };

        navPic.src = photo;
    }
}
