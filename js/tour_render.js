
const topTourContainer = document.getElementById("topTourContainer");

const tourContainer = document.getElementById("tourContainer");

const topViewMore = document.getElementById("topViewMore");

const searchTour = document.getElementById("searchTour");

const locationFilter = document.getElementById("locationFilter");

const noTourFound = document.getElementById("noTourFound");

const TOP_LIMIT = 6;
const TOUR_LIMIT = 15;

let showAllTopTours = false;
const defaultImage ="https://placehold.co/600x400?text=Tour+Destination";

function generateStars(score) {

    const rating = Number(score) || 0;

    const fullStars = Math.floor(rating);

    const hasHalfStar = rating - fullStars >= 0.5;

    let stars = "";

    for (let i = 0; i < 5; i++) {

        if (i < fullStars) {

            stars += `<i class="fa-solid fa-star"></i>`;

        } else if (i === fullStars && hasHalfStar) {

            stars += `<i class="fa-solid fa-star-half-stroke"></i>`;

        } else {

            stars += `<i class="fa-regular fa-star"></i>`;

        }

    }

    return stars;
}
function createTourCard(tour, isTop = false) {

    const image = tour.image || defaultImage;

    return `
        <div class="top-card" data-id="${tour.id}" data-list="${isTop ? "top" : "all"}" style="cursor:pointer">
            <div class="card-img">
                <img src="${image}" alt="${tour.title}" loading="lazy" onerror="this.src='${defaultImage}'"> ${isTop && tour.rank_btn? `<span class="rank-btn">${tour.rank_btn}</span>`: ""}
            </div>
            <div class="desc">
                <div class="card-head-row">
                    <h2 class="title">${tour.title}</h2>
                </div>
                <div class="rating">
                    <div class="star-rating"> ${generateStars(tour.score)}</div>
                    <span class="score">${tour.score}</span>
                    <span class="review">${tour.review || "(No reviews)"}</span>
                </div>

                <div class="location">
                    <i class="fa-solid fa-location-dot loca-icon"></i>
                    <span class="place">${tour.location}</span>
                </div>

                <div class="pkg-meta">
                    <span><i class="fa-solid fa-user-group"></i>${tour.booked} booked</span>
                    <span><i class="fa-regular fa-clock"></i>${tour.duration}</span>

                </div>
                <div class="pkg-footer">
                    <div class="pkg-price">$${tour.price}<span>/person</span></div>
                    <button type="button" class="pkg-book-btn" data-id="${tour.id}">Booking Now</button>
                </div>

            </div>

        </div>

    `;
}


function renderTopTour() {

    const searchValue = searchTour.value.trim().toLowerCase();
    const selectedLocation = locationFilter.value;

    const filteredTours = topTour.filter(tour => {

        const matchSearch =
            tour.title.toLowerCase().includes(searchValue);

        const matchLocation =
            selectedLocation === "" ||
            tour.location === selectedLocation ||
            tour.location.endsWith(", " + selectedLocation);

        return matchSearch && matchLocation;
    });

    let displayTours;

    if (searchValue !== "" || selectedLocation !== "") {
        displayTours = filteredTours;
    } else if (showAllTopTours) {
        displayTours = topTour;
    } else {
        displayTours = topTour.slice(0, TOP_LIMIT);
    }

    topTourContainer.innerHTML = displayTours
        .map(tour => createTourCard(tour, true))
        .join("");

    if (searchValue !== "" || selectedLocation !== "") {
        topViewMore.style.display = "none";
    } else {
        topViewMore.style.display = "inline-block";
        topViewMore.innerHTML = showAllTopTours
            ? "View less &uarr;"
            : "View more &rarr;";
    }
}


topViewMore.addEventListener("click", function(event) {
    event.preventDefault();
    showAllTopTours = !showAllTopTours;
    renderTopTour();

});

// function renderLocationOptions() {
//     const locations = [...new Set(
//         tours.map(tour => tour.location)
//     )];
//     locationFilter.innerHTML = `<option value="">All Locations</option>${locations.map(location => `<option value="${location}">${location}</option>`).join("")}`;

// }
function renderTours() {

    const searchValue = searchTour.value.trim().toLowerCase();

    const selectedLocation = locationFilter.value;

    const filteredTours = tours.filter(tour => {

        const matchSearch = tour.title.toLowerCase().includes(searchValue);

        const matchLocation =
            selectedLocation === "" ||
            tour.location === selectedLocation ||
            tour.location.endsWith(", " + selectedLocation);

        return matchSearch && matchLocation;

    });

    const isFiltering = searchValue !== "" || selectedLocation !== "";

    const displayTours = isFiltering
        ? filteredTours
        : filteredTours.slice(0, TOUR_LIMIT);

    tourContainer.innerHTML = displayTours
        .map(tour => createTourCard(tour))
        .join("");

    if (displayTours.length === 0) {
        noTourFound.style.display = "block";
    } else {
        noTourFound.style.display = "none";
    }

}

searchTour.addEventListener("input", function() {
    renderTopTour();
    renderTours();
});
locationFilter.addEventListener("change", function() {

    renderTours();
    renderTopTour();

});
document.addEventListener("click", function(e) {
    const card = e.target.closest(".top-card");
    if (!card) return;

    location.href = `/components/pages/toursDetail/Tourdetail.html?id=${card.dataset.id}&list=${card.dataset.list}`;
});

renderTopTour();



renderTours();
