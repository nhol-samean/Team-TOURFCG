function togglePassword(id, button) {
    const input = document.getElementById(id);

    if (input.type === "password") {
        input.type = "text";
        button.textContent = "Hide";
    } else {
        input.type = "password";
        button.textContent = "Show";
    }
}
const registerForm = document.getElementById("registerForm");
const nameInput = document.getElementById("fullName");
const initial = document.getElementById("profileInitial");

if (nameInput && initial) {
    nameInput.addEventListener("input", function() {
        initial.textContent =
            this.value.trim().charAt(0).toUpperCase() || "?";
    });
}

const profileInput = document.getElementById("profilePicture");

if (profileInput) {
    profileInput.addEventListener("change", function() {
        const file = this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image.");
            this.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function(e) {
            document.getElementById("profilePreview").src =
                e.target.result;

            document.getElementById("profilePreview").style.display = "block";
            document.getElementById("profileInitial").style.display = "none";
        };

        reader.readAsDataURL(file);
    });
}
if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("fullName").value;
        const email = document.getElementById("registerEmail").value;
        const password = document.getElementById("registerPassword").value;
        const confirm = document.getElementById("confirmPassword").value;

        if (password !== confirm) {
            alert("Passwords do not match!");
            return;
        }

        if (localStorage.getItem("florynahh_" + email)) {
            alert("This email is already registered!");
            return;
        }

        const account = { name, email, password };

        localStorage.setItem(
            "florynahh_" + email,
            JSON.stringify(account)
        );

        alert("Account created successfully!");
        window.location.href = "login.html";
    });
}

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const saved = localStorage.getItem("florynahh_" + email);

        if (!saved) {
            alert("Account not found. Please register first.");
            return;
        }

        const account = JSON.parse(saved);

        if (account.password !== password) {
            alert("Incorrect password!");
            return;
        }

        sessionStorage.setItem("florynahh_user", account.name);

        alert("Welcome back, " + account.name + "!");
        window.location.href = "index.html";
    });
}