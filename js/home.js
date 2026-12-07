const tours = window.tours;
const destinationCards = document.querySelectorAll(".destination-card");
const destinationSelect = document.querySelector('select[name="destination"]');
const attractionsGrid = document.getElementById("attractions-grid");
const selectedDestination = document.getElementById("selected-destination");
const attractionsTitle = document.getElementById("attractions-title");

function normalizeLocation(location) {
    return (location || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
}

function getImagePath(image) {
    if (!image) return "/assets/images/no-image.png";

    if (image.startsWith("http://") || image.startsWith("https://")) {
        return image;
    }

    return "/" + image
        .replace(/^(\.\.\/)+/, "")
        .replace(/^\/+/, "");
}


function showAttractions(location) {
    if (!location || !attractionsGrid) return;

    const filteredTours = tours.filter(tour =>
        normalizeLocation(tour.location) === normalizeLocation(location)
    );

    
    if (selectedDestination) {
        selectedDestination.textContent = location;
    }

    if (attractionsTitle) {
        attractionsTitle.textContent =
            `Discover the Best Places in ${location}`;
    }
    attractionsGrid.innerHTML = "";
    if (filteredTours.length === 0) {
        attractionsGrid.innerHTML = `
            <p class="no-attractions">
                No attractions found in ${location}.
            </p>
        `;
        return;
    }

    
filteredTours.forEach(tour => {
    const card = document.createElement("div");
    card.className = "attraction-card";
    card.style.cursor = "pointer";

    const img = document.createElement("img");
    img.src = getImagePath(tour.image);
    img.alt = tour.title || "Attraction";

    const title = document.createElement("h3");
    title.textContent = tour.title;

    card.appendChild(img);
    card.appendChild(title);

    // Open Tour Detail Page
    card.addEventListener("click", () => {
        window.location.href =
            `/toursDetail/TourDetail.html?id=${tour.id}&list=all`;
    });

    attractionsGrid.appendChild(card);
});

}

destinationCards.forEach(card => {
    card.addEventListener("click", () => {

        const location =
            card.dataset.location ||
            card.querySelector(".destination-title")?.textContent.trim();

        if (!location) return;
        if (destinationSelect) {
            const option = [...destinationSelect.options].find(opt =>
                normalizeLocation(opt.textContent) === normalizeLocation(location)
            );

            if (option) {
                destinationSelect.value = option.value || option.textContent;
            }
        }
        showAttractions(location);

        document.querySelector(".attractions")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

if (destinationSelect) {
    destinationSelect.addEventListener("change", () => {
        showAttractions(destinationSelect.value);
    });
}

const defaultLocation = "Phnom Penh";

if (destinationSelect) {
    const defaultOption = [...destinationSelect.options].find(opt =>
        normalizeLocation(opt.textContent) === normalizeLocation(defaultLocation)
    );

    if (defaultOption) {
        destinationSelect.value = defaultOption.value || defaultOption.textContent;
    }
}


showAttractions(defaultLocation);