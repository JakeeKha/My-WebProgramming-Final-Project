const reviewsToggle = document.querySelector("[data-reviews-toggle]");
const reviewsList = document.querySelector("#reviews-list");

function toggleReviews() {
    if (reviewsList.classList.contains("is-hidden")) {
        reviewsList.classList.remove("is-hidden");
        reviewsToggle.textContent = "Hide reviews";
    } else {
        reviewsList.classList.add("is-hidden");
        reviewsToggle.textContent = "Show reviews";
    }
}

if (reviewsToggle && reviewsList) {
    reviewsToggle.addEventListener("click", toggleReviews);
}