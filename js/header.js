function updateHeader() {
    const btn = document.getElementById("signInBtn");
    const user = sessionStorage.getItem("florynahh_user");
    if (!btn) return false;

    if (user) {
        btn.textContent = "Logout";
        btn.href = "#";
        document.getElementById("profileLink").title = user;
        document.getElementById("profileLink").removeAttribute("href");
        btn.addEventListener("click", function(e) {
            e.preventDefault();
            sessionStorage.removeItem("florynahh_user");
            sessionStorage.removeItem("booking");
            location.reload();
        });
    }
    return true;
}
if (!updateHeader()) {
    const observer = new MutationObserver(function() {
        if (updateHeader()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
}