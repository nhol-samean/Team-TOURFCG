
document.addEventListener("DOMContentLoaded", () => {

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
                };

                navPic.src = account.photo;
            }

        } catch (error) {
            console.error("Profile error:", error);
        }
    }

    // LOAD COMPONENTS
    const components = document.querySelectorAll("[data-component]");

    components.forEach(async (element) => {

        const name = element.dataset.component;

        try {
            const response = await fetch(`/components/${name}.html`);

            if (!response.ok) {
                throw new Error(`Cannot load ${name}`);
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

    });

    // Also check if navbar already exists
    loadNavbarProfile();

});
