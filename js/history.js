function renderHistory() {
    const box = document.getElementById("bookingHistory");
    const user = sessionStorage.getItem("tourfcg_user");
    if (!box || !user) return;

    const mine = getBookings().filter(b => b.user === user).reverse();

    if (!mine.length) {
        box.innerHTML = "<p>You haven't made any bookings yet.</p>";
        return;
    }

    box.innerHTML = mine.map(b => `
        <details class="history-item" name="booking">
            <summary>
                <span class="h-info">
                    <b>${escapeHtml(b.tour)}</b>
                    <small>${escapeHtml(b.date)} · $${escapeHtml(b.total)}</small>
                </span>
                <span class="status ${escapeHtml(b.status.toLowerCase())}">${escapeHtml(b.status)}</span>
            </summary>
            <div class="invoice">
                ${invoiceHtml(b)}
                ${b.status !== "Cancelled"
                    ? `<button type="button" class="cancel-btn" data-code="${escapeHtml(b.code)}">Cancel Booking</button>`
                    : ""}
            </div>
        </details>`).join("");
}

document.addEventListener("click", async e => {
    const btn = e.target.closest("#bookingHistory .cancel-btn");
    if (!btn) return;
    await cancelBooking(btn.dataset.code, sessionStorage.getItem("tourfcg_user"));
    renderHistory();
});

window.addEventListener("load", renderHistory);