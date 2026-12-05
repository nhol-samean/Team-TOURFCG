document.addEventListener("DOMContentLoaded", () => {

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

        } catch (error) {
            console.error(error);
        }

    });

});
document.addEventListener("DOMContentLoaded", function () {

    const email = sessionStorage.getItem("tourfcg_user");

    const profileLink = document.getElementById("profileLink");
    const profileIcon = document.getElementById("profileIcon");
    const navPic = document.getElementById("navProfilePic");

    if (!email || !profileLink || !profileIcon || !navPic) return;

    const saved = localStorage.getItem("tourfcg_" + email);

    if (saved) {
        const account = JSON.parse(saved);

        profileLink.href = "profile.html";

        if (account.photo) {
            navPic.src = account.photo;
            navPic.hidden = false;
            profileIcon.style.display = "none";
        }
    }
});
Document.addEventListener("DOMContectLoaded", function(){
    const savedPic = localStorage.getItem("profilePic");
    const navPic = document.getElementById("navProfilePic");
    if(savedPic && navPic){
        navPic.src =savedPic;
    }
});
