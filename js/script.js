document.addEventListener("DOMContentLoaded", async () => {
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
        } catch (error) {
            console.error(error);
        }
    }));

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