const gameSearch = document.querySelector(".gameListing .gameSearch");
const gameSearchInput = document.querySelector("#gamesearch");
const gameSearchButton = document.querySelector("#gamesearch-button");
const gamesList = document.querySelector("#games-list");
const gameSearchStatus = document.querySelector("#game-search-status");
const gamesLoadStatus = document.querySelector("#games-load-status");
const gamesStorageStatus = document.querySelector("#games-storage-status");
let gameCards = [];

function createGameCard(game) {
    const article = document.createElement("article");
    const link = document.createElement("a");
    const image = document.createElement("img");
    const textContainer = document.createElement("div");
    const title = document.createElement("h3");
    const score = document.createElement("p");

    link.href = game.href;
    image.src = game.image;
    image.alt = game.alt;
    title.textContent = game.title;

    if (game.year !== "") {
        title.textContent = title.textContent + " (" + game.year + ")";
    }

    score.className = "reviewscore";
    score.textContent = game.score;
    textContainer.className = "gamecardtext";
    textContainer.appendChild(title);
    textContainer.appendChild(score);
    link.appendChild(image);
    link.appendChild(textContainer);
    article.appendChild(link);

    return article;
}

function filterGames() {
    if (!gameSearchInput || !gameCards) {
        return;
    }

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

function saveSearchPreference() {
    if (typeof Storage === "undefined") {
        gamesStorageStatus.textContent = "Search works, but this browser could not save your search.";
        gamesStorageStatus.classList.remove("is-hidden");
        return;
    }

    localStorage.setItem("jinksGameSearch", gameSearchInput.value);
    gamesStorageStatus.textContent = "";
    gamesStorageStatus.classList.add("is-hidden");
}

function handleSearchInput() {
    saveSearchPreference();
    filterGames();
}

function showGamesLoadError(message) {
    gamesLoadStatus.textContent = message;
    gamesLoadStatus.classList.remove("is-hidden");
}

async function loadGames() {
    const response = await fetch("../data/existingvideogames.json").catch(function () {
        showGamesLoadError("Games could not be loaded. Check the JSON file and run this site with a local web server.");
        return null;
    });

    if (!response) {
        return;
    }

    if (!response.ok) {
        showGamesLoadError("The game data request failed. Check the JSON file path.");
        return;
    }

    const games = await response.json().catch(function () {
        return null;
    });

    if (!Array.isArray(games)) {
        showGamesLoadError("Game data is not valid JSON in the expected list format.");
        return;
    }

    for (let i = 0; i < games.length; i++) {
        if (!games[i].title || !games[i].image || !games[i].href) {
            showGamesLoadError("A game is missing its title, image, or page link.");
            return;
        }
    }

    for (let i = 0; i < games.length; i++) {
        gamesList.appendChild(createGameCard(games[i]));
    }

    gameCards = gamesList.querySelectorAll("article");
    gamesLoadStatus.classList.add("is-hidden");
    filterGames();
}

if (gameSearch && gameSearchInput && gameSearchButton && gamesList && gameSearchStatus &&
    gamesLoadStatus && gamesStorageStatus) {
    if (typeof Storage === "undefined") {
        gamesStorageStatus.textContent = "This browser does not support saving your search.";
        gamesStorageStatus.classList.remove("is-hidden");
    } else {
        gameSearchInput.value = localStorage.getItem("jinksGameSearch") || "";
    }

    gameSearchInput.addEventListener("input", handleSearchInput);
    gameSearchButton.addEventListener("click", filterGames);
    loadGames();
}
