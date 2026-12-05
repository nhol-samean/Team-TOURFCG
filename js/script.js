<<<<<<< HEAD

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
=======
document.addEventListener("DOMContentLoaded", async () => {
>>>>>>> de37fbdc5e4511574aa8bcbb2c09c1dd1229bfa8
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
<<<<<<< HEAD

            const html = await response.text();

            element.innerHTML = html;

            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = `/css/${name}.css`;
            document.head.appendChild(link);

            // Update profile after component loads
            loadNavbarProfile();

=======
>>>>>>> de37fbdc5e4511574aa8bcbb2c09c1dd1229bfa8
        } catch (error) {
            console.error(error);
        }
    }));

<<<<<<< HEAD
    });

    // Also check if navbar already exists
    loadNavbarProfile();

});
=======
    // ដំណើរការក្រោយ Header ផ្ទុករួច
    setupAccount();
});

function setupAccount() {
    const signInBtn = document.getElementById("signInBtn")
        || document.querySelector(".sign-in-btn");
    const profileLink = document.getElementById("profileLink");
    const profileIcon = document.getElementById("profileIcon");
    const navPic = document.getElementById("navProfilePic");

    const email = sessionStorage.getItem("tourfcg_user");
    const account = email
        ? JSON.parse(localStorage.getItem("tourfcg_" + email) || "null")
        : null;

    if (!account) return;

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

    if (!profileLink || !profileIcon || !navPic) return;

    profileLink.href = "/components/pages/contact/profile.html";
    profileLink.title = account.name;

    // រូបពី account ឬ "profilePic" ដែលសមាជិកក្រុមប្រើ
    const photo = account.photo || localStorage.getItem("profilePic");

    if (photo) {
        navPic.src = photo;
        navPic.hidden = false;
        navPic.style.display = "block";
        profileIcon.style.display = "none";
    }
}
>>>>>>> de37fbdc5e4511574aa8bcbb2c09c1dd1229bfa8
