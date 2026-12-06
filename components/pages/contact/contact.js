const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async e => {
    e.preventDefault();

    const button = contactForm.querySelector("button");
    const value = id => document.getElementById(id).value.trim();

    const text = [
        "📩 NEW CONTACT MESSAGE",
        `Name: ${value("name")}`,
        `Email: ${value("email")}`,
        `Message: ${value("message")}`
    ].join("\n");

    button.disabled = true;
    formStatus.textContent = "Sending...";

    try {
        const res = await fetch(TELEGRAM_URL, {
            method: "POST",
            body: JSON.stringify({ text })
        });
        const result = await res.json();
        if (!result.ok) throw new Error("Telegram failed");

        formStatus.textContent = "✅ Message sent. Thank you!";
        contactForm.reset();
    } catch (error) {
        console.error(error);
        formStatus.textContent = "⚠️ Message not sent. Please call or email us.";
    } finally {
        button.disabled = false;
    }
});