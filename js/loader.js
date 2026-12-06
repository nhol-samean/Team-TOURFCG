(function () {
    var root = document.documentElement;
    var done = false;

    root.classList.add("page-loading");          // បង្ហាញ spinner ភ្លាមៗ

    function hide() {
        if (done) return;
        done = true;
        root.classList.remove("page-loading");
    }
    function componentsReady() {
        var list = document.querySelectorAll("[data-component]");
        for (var i = 0; i < list.length; i++) {
            if (!list[i].children.length) return false;
        }
        return true;
    }

    window.addEventListener("load", function () {
        var timer = setInterval(function () {
            if (componentsReady()) {
                clearInterval(timer);
                hide();
            }
        }, 50);
    });

    setTimeout(hide, 4000);                       // ការពារមិនឲ្យជាប់ជារៀងរហូត

    window.addEventListener("pageshow", function (e) {
        if (e.persisted) hide();                  // ចុច Back
    });
    document.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("a[href]");
        if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;

        var u = new URL(a.href, location.href);
        if (u.origin !== location.origin) return;
        if (u.pathname === location.pathname && u.search === location.search) return;

        done = false;
        root.classList.add("page-loading");
    });
})();