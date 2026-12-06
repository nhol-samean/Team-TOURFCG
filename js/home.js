const allTours = typeof tours !== "undefined" ? tours : [];

const destinationCards = document.querySelectorAll(".destination-card");
const destinationSelect = document.querySelector('select[name="destination"]');
const attractionsGrid = document.getElementById("attractions-grid");
const selectedDestination = document.getElementById("selected-destination");
const attractionsTitle = document.getElementById("attractions-title");

const DETAIL_PAGE = "/components/pages/toursDetail/TourDetail.html";
const defaultLocation = "Phnom Penh";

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

    const filteredTours = allTours.filter(tour =>
        normalizeLocation(tour.location) === normalizeLocation(location)
    );

    if (selectedDestination) {
        selectedDestination.textContent = location;
    }

    if (attractionsTitle) {
        attractionsTitle.textContent = `Discover the Best Places in ${location}`;
    }

    attractionsGrid.innerHTML = "";

    if (filteredTours.length === 0) {
        const msg = document.createElement("p");
        msg.className = "no-attractions";
        msg.textContent = `No attractions found in ${location}.`;
        attractionsGrid.appendChild(msg);
        return;
    }

    filteredTours.forEach(tour => {
        const card = document.createElement("div");
        card.className = "attraction-card";

        const img = document.createElement("img");
        img.src = getImagePath(tour.image);
        img.alt = tour.title || "Attraction";
        img.onerror = () => { img.src = "/assets/images/no-image.png"; };

        const title = document.createElement("h3");
        title.textContent = tour.title;

        card.appendChild(img);
        card.appendChild(title);

        // open Tour Detail page
        card.addEventListener("click", () => {
            window.location.href = `${DETAIL_PAGE}?id=${tour.id}&list=all`;
        });

        attractionsGrid.appendChild(card);
    });
}

function selectDestinationOption(location) {
    if (!destinationSelect) return;

    const option = [...destinationSelect.options].find(opt =>
        normalizeLocation(opt.textContent) === normalizeLocation(location)
    );

    if (option) {
        destinationSelect.value = option.value || option.textContent;
    }
}

// click a province card
destinationCards.forEach(card => {
    card.addEventListener("click", () => {
        const location =
            card.dataset.location ||
            card.querySelector(".destination-title")?.textContent.trim();

        if (!location) return;

        selectDestinationOption(location);
        showAttractions(location);

        document.querySelector(".attractions")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

// choose from "Where to?" dropdown
if (destinationSelect) {
    destinationSelect.addEventListener("change", () => {
        const location = destinationSelect.value ||
            destinationSelect.options[destinationSelect.selectedIndex]?.textContent;
        showAttractions(location);
    });
}


selectDestinationOption(defaultLocation);
showAttractions(defaultLocation);