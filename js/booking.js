const box = document.getElementById("bookingBox");
const data = JSON.parse(sessionStorage.getItem("booking") || "null");
const user = sessionStorage.getItem("tourfcg_user");
const account = JSON.parse(localStorage.getItem("tourfcg_" + user) || "null");
const tour = data && (data.list === "top" ? topTour : tours).find(t => t.id === data.tourId);

if (!tour) {
    box.innerHTML = `<div class="card"><p>No booking selected.</p><a href="../tours/Tour.html">View tours</a></div>`;
} else if (!user) {
    location.href = "../contact/login.html";
} else {
    const total = (Number(tour.price) || 0) * data.guests;
    const summary = `<p>${tour.title}<br>Date: ${data.date}<br>Guests: ${data.guests}<br><b>Total: $${total}</b></p>`;

    box.innerHTML = `
        <form id="confirmForm" class="card">
            <h2>Confirm Booking</h2>
            ${summary}
            <input id="name" placeholder="Full name" required>
            <input id="phone" type="tel" placeholder="Phone number" required>
            <select id="payment">
                <option>Pay on arrival</option>
                <option>KHQR (Demo)</option>
            </select>
            <button type="submit">Confirm Booking</button>
        </form>`;
    document.getElementById("name").value = account ? account.name : "";

    document.getElementById("confirmForm").addEventListener("submit", e => {
        e.preventDefault();
        const bookings = JSON.parse(localStorage.getItem("tourfcg_bookings") || "[]");
        const code = "TFCG-" + Date.now().toString().slice(-6);
        bookings.push({
            code, user, tour: tour.title, date: data.date, guests: data.guests, total,
            name: document.getElementById("name").value,
            phone: document.getElementById("phone").value,
            payment: document.getElementById("payment").value,
            status: "Pending"
        });
        localStorage.setItem("tourfcg_bookings", JSON.stringify(bookings));
        sessionStorage.removeItem("booking");
        box.innerHTML = `<div class="card"><h2>✅ Booking successful</h2><p>Code: <b>${code}</b></p>${summary}<a href="../tours/Tour.html">Back to Tours</a></div>`;
    });
}
