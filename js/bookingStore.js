
const TELEGRAM_URL = "https://script.google.com/macros/s/AKfycbzJwS9zOsaL_3dtMZMmjB1wLKNqu3HT5eR1LQsd7GRjOpC1c1LgPpzNoIhG7saKYotZqA/exec"; 
const BOOKING_KEY = "tourfcg_bookings";

const getBookings = () => JSON.parse(localStorage.getItem(BOOKING_KEY) || "[]");
const saveBookings = list => localStorage.setItem(BOOKING_KEY, JSON.stringify(list));

const findActiveBooking = (user, title, date) => getBookings().find(b =>
    b.user === user && b.tour === title && b.date === date && b.status !== "Cancelled");

const findActiveBookingOnDate = (user, date) => getBookings().find(b =>
    b.user === user && b.date === date && b.status !== "Cancelled");

const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g,
    c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

async function sendTelegram(type, b) {
    if (!TELEGRAM_URL) return false;
    const text = [
        type === "cancel" ? "❌ BOOKING CANCELLED" : "🆕 NEW BOOKING",
        `Code: ${b.code}`, `Tour: ${b.tour}`, `Date: ${b.date}`, `Guests: ${b.guests}`,
        `Total: $${b.total}`, `Name: ${b.name}`, `Phone: ${b.phone}`, `Email: ${b.user}`,
        `Payment: ${b.payment}`, `Status: ${b.status}`
    ].join("\n");
    try {
        const res = await fetch(TELEGRAM_URL, { method: "POST", body: JSON.stringify({ text }) });
        return (await res.json()).ok === true;
    } catch (error) {
        console.error(error);
        return false;
    }
}

function invoiceHtml(b) {
    const rows = [["Tour", b.tour], ["Travel date", b.date], ["Guests", b.guests],
        ["Name", b.name], ["Phone", b.phone], ["Email", b.user], ["Payment", b.payment]];
    return `
        <div class="inv-head">
            <div><h2>TOURFCG Invoice</h2><p>Code: <b>${escapeHtml(b.code)}</b></p></div>
            <span class="status ${escapeHtml(b.status.toLowerCase())}">${escapeHtml(b.status)}</span>
        </div>
        <table>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${escapeHtml(v)}</td></tr>`).join("")}
            <tr class="total"><th>Total</th><td>$${escapeHtml(b.total)}</td></tr></table>`;
}

async function cancelBooking(code, user) {
    const list = getBookings();
    const b = list.find(x => x.code === code && x.user === user);
    if (!b || b.status === "Cancelled") return;
    if (!confirm("Cancel this booking?")) return;
    b.status = "Cancelled";
    saveBookings(list);
    if (!(await sendTelegram("cancel", b))) {
        alert("Cancelled here, but the Telegram message was not sent. Please contact us.");
    }
}
