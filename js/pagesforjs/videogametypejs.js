const reviewsToggle = document.querySelector("[data-reviews-toggle]");
const reviewsList = document.querySelector("#reviews-list");
const gamePage = document.querySelector(".gamepage");
const gameDetailStatus = document.querySelector("#game-detail-status");
const gameTitle = document.querySelector("#gametitle");
const gameImage = document.querySelector(".gameimage img");
const gameScore = document.querySelector(".reviewscoreinpage");
const gameAgeRating = document.querySelector(".agerating");
const gameDescription = document.querySelector(".gamedescription");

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

function showGameDetailsError(message) {
    gameDetailStatus.textContent = message;
    gameDetailStatus.classList.remove("is-hidden");
}

async function loadGameDetails() {
    const response = await fetch("../data/existingvideogames.json").catch(function () {
        showGameDetailsError("Game details could not be loaded. Check the game data and run this site with a local web server.");
        return null;
    });

    if (!response) {
        return;
    }

    if (!response.ok) {
        showGameDetailsError("The game data request failed. Check the JSON file path.");
        return;
    }

    const games = await response.json().catch(function () {
        return null;
    });

    if (!Array.isArray(games)) {
        showGameDetailsError("Game data is not valid JSON in the expected list format.");
        return;
    }

    let selectedGame = null;
    const gameId = gamePage.getAttribute("data-game-id");

    for (let i = 0; i < games.length; i++) {
        if (games[i].id === gameId) {
            selectedGame = games[i];
            break;
        }
    }

    if (!selectedGame) {
        showGameDetailsError("This game was not found in the JSON file.");
        return;
    }

    gameTitle.textContent = selectedGame.title;
    if (selectedGame.year !== "") {
        gameTitle.textContent = gameTitle.textContent + " (" + selectedGame.year + ")";
    }

    gameImage.src = selectedGame.image;
    gameImage.alt = selectedGame.alt;
    gameScore.textContent = "Overall score: " + selectedGame.score;
    gameAgeRating.textContent = selectedGame.ageRating;
    gameDescription.textContent = selectedGame.description;
    gameDetailStatus.classList.add("is-hidden");
    document.title = gameTitle.textContent + " | JiNKS";
}

if (gamePage && gameDetailStatus && gameTitle && gameImage &&
    gameScore && gameAgeRating && gameDescription) {
    loadGameDetails();
}