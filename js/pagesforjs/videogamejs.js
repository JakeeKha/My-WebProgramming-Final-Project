const gameSearchForm = document.querySelector(".gameListing form");
const gameSearchInput = document.querySelector("#gamesearch");
const gameCards = document.querySelectorAll(".gamesList article");
const gameSearchStatus = document.querySelector("#game-search-status");

function filterGames() {
    const query = gameSearchInput.value.toLowerCase();
    let visibleCount = 0;

    for (let i = 0; i < gameCards.length; i++) {
        const title = gameCards[i].querySelector("h3");
        let matches = false;

        if (title && title.textContent.toLowerCase().indexOf(query) !== -1) {
            matches = true;
        }

        if (matches) {
            gameCards[i].classList.remove("is-hidden");
            visibleCount = visibleCount + 1;
        } else {
            gameCards[i].classList.add("is-hidden");
        }
    }

    if (gameSearchStatus) {
        if (query === "") {
            gameSearchStatus.textContent = "";
            gameSearchStatus.classList.add("is-hidden");
        } else {
            gameSearchStatus.classList.remove("is-hidden");

            if (visibleCount === 0) {
                gameSearchStatus.textContent = "No games match your search.";
            } else if (visibleCount === 1) {
                gameSearchStatus.textContent = "1 game found.";
            } else {
                gameSearchStatus.textContent = visibleCount + " games found.";
            }
        }
    }
}

function preventSearchSubmit(event) {
    event.preventDefault();
    filterGames();
}

if (gameSearchForm && gameSearchInput && gameCards.length > 0) {
    gameSearchInput.addEventListener("input", filterGames);
    gameSearchForm.addEventListener("submit", preventSearchSubmit);
}