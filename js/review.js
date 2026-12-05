
(function () {
    function createReviewCard(review) {
        const card = document.createElement("div");
        card.className = "review-card extra-review hidden";

        card.innerHTML = `
            <div class="review-header">
                <img src="${review.image}" alt="${review.name}">

                <div class="reviewer-info">
                    <h3>${review.name}</h3>

                    <div class="stars">
                        ${'<i class="fa-solid fa-star"></i>'.repeat(Math.floor(review.rating))}
                        ${review.rating % 1 !== 0 ? '<i class="fa-solid fa-star-half-stroke"></i>' : ''}
                        ${'<i class="fa-regular fa-star"></i>'.repeat(5 - Math.ceil(review.rating))}
                    </div>

                    <span class="location">
                        <i class="fa-solid fa-location-dot loca"></i>
                        ${review.location}
                    </span>
                </div>
            </div>

            <p class="review-text">"${review.text}"</p>
        `;

        return card;
    }
    document.addEventListener("click", function (event) {
        const btn = event.target.closest(".reviews-section .view-more");
        if (!btn) return;

        event.preventDefault();

        const container = btn.closest(".reviews-section")
            .querySelector(".reviews-container");
        if (!container.querySelector(".extra-review")) {
            reviews.forEach(function (review) {
                container.appendChild(createReviewCard(review));
            });
        }

        const cards = container.querySelectorAll(".extra-review");
        const opening = cards[0].classList.contains("hidden");

        cards.forEach(function (card) {
            card.classList.toggle("hidden", !opening);
        });

        btn.textContent = opening
            ? "View less reviews ↑"
            : "View more reviews →";
    });
})();