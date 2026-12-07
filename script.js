
const gameBoard = document.getElementById("game-board");
const movesDisplay = document.getElementById("moves");
const matchesDisplay = document.getElementById("matches");
const timerDisplay = document.getElementById("timer");
const message = document.getElementById("message");
const playAgain = document.getElementById("play-again");
const restartButton = document.getElementById("restart");
const difficultySelect = document.getElementById("difficulty");

const symbols = [
    "🐱", "🐶", "🦋", "🌸",
    "🍓", "🍒", "⭐", "❤️",
    "🌈", "🐼", "🍉", "🌻",
    "🦄", "🍩", "🐸", "🎀"
];

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;
let totalPairs = 8;
let seconds = 0;
let timerInterval = null;
let gameStarted = false;

function startGame() {
    clearInterval(timerInterval);

    firstCard = null;
    secondCard = null;
    lockBoard = false;
    moves = 0;
    matches = 0;
    seconds = 0;
    gameStarted = false;

    movesDisplay.textContent = "0";
    matchesDisplay.textContent = "0 / 8";
    timerDisplay.textContent = "00:00";

    message.style.display = "none";
    playAgain.style.display = "none";

    let difficulty = difficultySelect.value;

    if (difficulty === "easy") {
        totalPairs = 8;
    } else if (difficulty === "medium") {
        totalPairs = 12;
    } else {
        totalPairs = 16;
    }

    matchesDisplay.textContent = `0 / ${totalPairs}`;

    let selectedSymbols = symbols.slice(0, totalPairs);
    let cards = [...selectedSymbols, ...selectedSymbols];

    cards.sort(() => Math.random() - 0.5);

    gameBoard.innerHTML = "";

    gameBoard.style.gridTemplateColumns =
        "repeat(4, 1fr)";

    cards.forEach(symbol => {
        const card = document.createElement("div");

        card.classList.add("card");
        card.dataset.symbol = symbol;
        card.textContent = "❓";

        card.addEventListener("click", () => {
            flipCard(card);
        });

        gameBoard.appendChild(card);
    });
}

function startTimer() {
    if (!gameStarted) {
        gameStarted = true;

        timerInterval = setInterval(() => {
            seconds++;

            let minutes = Math.floor(seconds / 60);
            let remainingSeconds = seconds % 60;

            timerDisplay.textContent =
                String(minutes).padStart(2, "0") + ":" +
                String(remainingSeconds).padStart(2, "0");

        }, 1000);
    }
}

function flipCard(card) {

    if (
        lockBoard ||
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    startTimer();

    card.textContent = card.dataset.symbol;
    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    moves++;

    movesDisplay.textContent = moves;

    checkMatch();
}

function checkMatch() {

    let isMatch =
        firstCard.dataset.symbol === secondCard.dataset.symbol;

    if (isMatch) {

        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matches++;

        matchesDisplay.textContent =
            `${matches} / ${totalPairs}`;

        resetCards();

        if (matches === totalPairs) {
            endGame();
        }

    } else {

        lockBoard = true;

        setTimeout(() => {

            firstCard.textContent = "❓";
            secondCard.textContent = "❓";

            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");

            resetCards();

        }, 900);
    }
}

function resetCards() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

function endGame() {

    clearInterval(timerInterval);

    message.innerHTML =
        `🎉 Congratulations! You won in ${moves} moves!`;

    message.style.display = "block";
    playAgain.style.display = "block";
}

restartButton.addEventListener("click", startGame);

playAgain.addEventListener("click", startGame);

difficultySelect.addEventListener("change", startGame);

// Start the game when the page loads
startGame();
