const box = document.getElementById("bookingBox");
const data = JSON.parse(sessionStorage.getItem("booking") || "null");
const user = sessionStorage.getItem("tourfcg_user");
const account = JSON.parse(localStorage.getItem("tourfcg_" + user) || "null");
const tour = data && (data.list === "top" ? topTour : tours).find(t => t.id === data.tourId);

function showInvoice(code, note) {
    const b = getBookings().find(x => x.code === code);
    box.innerHTML = `
        <div class="card invoice">
            ${invoiceHtml(b)}
            <p class="note">${note}</p>
            <div class="actions">
                <button type="button" onclick="print()">Print</button>
                ${b.status !== "Cancelled" ? `<button type="button" id="cancelBtn" class="danger">Cancel Booking</button>` : ""}
                <a href="/components/pages/contact/profile.html">Booking History</a>
                <a href="/components/pages/tours/tour.html">Back to Tours</a>
            </div>
        </div>`;
    document.getElementById("cancelBtn")?.addEventListener("click", async () => {
        await cancelBooking(code, user);
        showInvoice(code, "");
    });
}

if (!tour) {
    box.innerHTML = `<div class="card"><p>No booking selected.</p><a href="/components/pages/tours/tour.html">View tours</a></div>`;
} else if (!user) {
    location.href = "/components/pages/contact/login.html";
} else if (findActiveBookingOnDate(user, data.date)) {
    const existing = findActiveBookingOnDate(user, data.date);
    showInvoice(existing.code, existing.tour === tour.title
        ? "You already booked this tour for this date. Cancel it before booking again."
        : `You already have a booking on this date (${existing.tour}). Cancel it before booking another tour.`);
} else {
    const total = (Number(tour.price) || 0) * data.guests;
    box.innerHTML = `
        <form id="confirmForm" class="card">
            <h2>Confirm Booking</h2>
            <p>${escapeHtml(tour.title)}<br>Date: ${escapeHtml(data.date)}<br>Guests: ${Number(data.guests)}<br><b>Total: $${total}</b></p>
            <input id="name" placeholder="Full name" required>
            <input id="phone" type="tel" placeholder="Phone number" required>
            <select id="payment"><option>Pay on arrival</option><option>KHQR</option></select>
            <button type="submit">Confirm Booking</button>
        </form>`;
    document.getElementById("name").value = account?.name || "";
    document.getElementById("phone").value = account?.phone || "";

    document.getElementById("confirmForm").addEventListener("submit", async e => {
        e.preventDefault();
        if (e.submitter) e.submitter.disabled = true;

        const active = findActiveBookingOnDate(user, data.date);
        if (active) return showInvoice(active.code, "You already have a booking on this date. Cancel it first.");
        const booking = {
            code: "TFCG-" + Date.now().toString().slice(-8),
            user, tour: tour.title, date: data.date, guests: data.guests, total,
            name: document.getElementById("name").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            payment: document.getElementById("payment").value,
            status: "Pending"
        };
        saveBookings([...getBookings(), booking]);
        sessionStorage.removeItem("booking");
        showInvoice(booking.code, "Sending to Telegram...");

        const sent = await sendTelegram("new", booking);
        if (getBookings().find(x => x.code === booking.code).status === "Pending") {
            showInvoice(booking.code, sent
                ? "✅ Sent to our team on Telegram. Waiting for confirmation."
                : "⚠️ Saved on this device, but not sent to Telegram. Please contact us.");
        }
    });
}