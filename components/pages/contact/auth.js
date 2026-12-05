// SHOW / HIDE PASSWORD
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


// REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    const nameInput = document.getElementById("fullName");
    const initial = document.getElementById("profileInitial");
    const profileInput = document.getElementById("profilePicture");

    let profilePhoto = "";

    // Show first letter of name
    nameInput.addEventListener("input", function() {
        initial.textContent =
            this.value.trim().charAt(0).toUpperCase() || "?";
    });

    // Upload profile picture
    profileInput.addEventListener("change", function() {

        const file = this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select an image.");
            this.value = "";
            return;
        }

        if (file.size > 1024 * 1024) {
            alert("Please select an image smaller than 1 MB.");
            this.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function(e) {
            profilePhoto = e.target.result;

            const preview = document.getElementById("profilePreview");

            preview.src = profilePhoto;
            preview.style.display = "block";
            initial.style.display = "none";
        };

        reader.readAsDataURL(file);
    });

    // Create account
    registerForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = nameInput.value.trim();
        const email = document.getElementById("registerEmail")
            .value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;
        const confirm = document.getElementById("confirmPassword").value;

        if (password !== confirm) {
            alert("Passwords do not match!");
            return;
        }

        if (password.length < 8) {
            alert("Password must be at least 8 characters.");
            return;
        }

        const accountKey = "tourfcg_" + email;

        if (localStorage.getItem(accountKey)) {
            alert("This email is already registered!");
            return;
        }

        const account = {
            name: name,
            email: email,
            password: password,
            phone: "",
            address: "",
            photo: profilePhoto
        };

        try {
            localStorage.setItem(accountKey, JSON.stringify(account));

            alert("Account created successfully!");

            window.location.href = "login.html";

        } catch (error) {
            alert("Unable to save your account. Try a smaller profile picture.");
        }
    });
}


// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail")
            .value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const saved = localStorage.getItem("tourfcg_" + email);

        if (!saved) {
            alert("Account not found. Please register first.");
            return;
        }

        const account = JSON.parse(saved);

        if (account.password !== password) {
            alert("Incorrect password!");
            return;
        }

        // Remember which customer is logged in
        sessionStorage.setItem("tourfcg_user", email);

        alert("Welcome back, " + account.name + "!");

        // Resume a pending booking, otherwise open the account page
        window.location.href = sessionStorage.getItem("booking")
            ? "/components/pages/toursDetail/Booking.html"
            : "contact1.html";
    });
}