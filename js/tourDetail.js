const params = new URLSearchParams(location.search);
const id = Number(params.get("id"));
const listName = params.get("list") === "top" ? "top" : "all";
const tour = (listName === "top" ? topTour : tours).find(t => t.id === id);
const box = document.getElementById("detail");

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
        const currentUser = sessionStorage.getItem("tourfcg_user");
        const clash = currentUser && findActiveBookingOnDate(currentUser, date.value);
        if (clash) {
            alert(`You already have a booking on ${date.value} (${clash.tour}). Cancel it in Booking History first.`);
            return;
        }
        sessionStorage.setItem("booking", JSON.stringify({
            tourId: tour.id, list: listName, date: date.value, guests: Number(guests.value)
        }));
        location.href = sessionStorage.getItem("tourfcg_user")
            ? "Booking.html"
            : "../contact/login.html";
    });
}
