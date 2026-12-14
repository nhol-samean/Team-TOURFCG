const params = new URLSearchParams(location.search);
const listName = params.get("list") === "top" ? "top" : "all";
const source = listName === "top" ? topTour : tours;
const tour = params.has("id")
    ? source.find(t => t.id === Number(params.get("id")))
    : source[0];
const box = document.getElementById("detail");

function mapSrc(t) {
    let m = (typeof mapEmbeds !== "undefined" && mapEmbeds[t.id]) || "";
    m = m.trim();

    if (m.startsWith("<iframe")) {                        // បិទភ្ជាប់ <iframe> ទាំងមូល
        const s = m.match(/src="([^"]+)"/);
        m = s ? s[1] : "";
    }
    if (m.startsWith("https://www.google.com/maps/embed")) return m;
    return `https://maps.google.com/maps?q=${encodeURIComponent(
        `${t.title}, ${t.location}, Cambodia`
    )}&z=13&output=embed`;
}

if (!tour) {
    box.innerHTML = `<p class="empty">Tour not found. <a href="../tours/Tour.html">View tours</a></p>`;
} else {
    const price = Number(tour.price) || 0;
    box.innerHTML = `
        <section class="detail-hero">
            <h1>${tour.title}</h1>
            <p>📍 ${tour.location} &nbsp; ⭐ ${tour.score || "-"} ${tour.review || ""}</p>
        </section>
        <div class="detail-layout">
            <article class="about">
                <h2>About This Tour</h2>
                <p class="desc">${(tour.description || "Details coming soon.").trim()}</p>

                <h2 class="map-title">Location</h2>
                <div class="map">
                    <iframe src="${mapSrc(tour)}" loading="lazy" allowfullscreen
                            referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </article>
            <form id="bookForm" class="book-box">
                <h3>$${price} / person</h3>
                <p>🕒 ${tour.duration || "-"} · 👥 ${tour.booked || 0} booked</p>
                <label>Travel date <input type="date" id="date" required></label>
                <label>Guests <input type="number" id="guests" min="1" max="20" value="1" required></label>
                <p><b>Total: $<span id="total">${price}</span></b></p>
                <button type="submit">Book This Tour</button>
            </form>
        </div>`;

    document.querySelector(".detail-hero").style.backgroundImage =
        `linear-gradient(#0003, #0007), url("${tour.image}")`;

    const date = document.getElementById("date");
    const guests = document.getElementById("guests");
    date.min = new Date().toLocaleDateString("en-CA");
    guests.addEventListener("input", () => {
        document.getElementById("total").textContent = price * Number(guests.value);
    });

    document.getElementById("bookForm").addEventListener("submit", e => {
        e.preventDefault();
        sessionStorage.setItem("booking", JSON.stringify({
            tourId: tour.id, list: listName, date: date.value, guests: Number(guests.value)
        }));
        location.href = sessionStorage.getItem("tourfcg_user")
            ? "Booking.html"
            : "../contact/login.html";
    });
}