
// 1. Connect HTML Elements
const reviewsContainer = document.querySelector(".reviews-container");
const viewMoreBtn = document.querySelector(".view-more");

// 2. Display Review Cards
reviews.forEach((review) => {

    const reviewCard = document.createElement("div");

    reviewCard.className = "review-card extra-review hidden";

    reviewCard.innerHTML = `
        <div class="review-header">
            <img src="${review.image}" alt="${review.name}">

            <div class="reviewer-info">
                <h3>${review.name}</h3>

                <div class="stars">
   ​​                ${'<i class="fa-solid fa-star"></i>'.repeat(Math.floor(review.rating))}

                   ${review.rating % 1 !== 0
                    ? '<i class="fa-solid fa-star-half-stroke"></i>'
                     : ''}

                  ${'<i class="fa-regular fa-star"></i>'.repeat(5 - Math.ceil(review.rating))}
                </div>
                
                <span class="location">
                    <i class="fa-solid fa-location-dot loca"></i>
                    ${review.location}
                </span>
            </div>
        </div>

        <p class="review-text">
            "${review.text}"
        </p>
    `;

    reviewsContainer.appendChild(reviewCard);
    console.log(reviewCard.className);
console.log(getComputedStyle(reviewCard).display);

});

// 3. View More / View Less
viewMoreBtn.addEventListener("click", (event) => {

    event.preventDefault();

    const extraCards = reviewsContainer.querySelectorAll(".extra-review");

    extraCards.forEach((card) => {
        card.classList.toggle("hidden");
    });

    if (viewMoreBtn.textContent.includes("View more")) {
        viewMoreBtn.textContent = "View less reviews ↑";
    } else {
        viewMoreBtn.textContent = "View more reviews →";
    }

});
