let playerScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissors"];

const playerChoiceText = document.getElementById("playerChoice");
const computerChoiceText = document.getElementById("computerChoice");
const resultText = document.getElementById("result");

const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function determineWinner(player, computer) {
    if (player === computer) {
        return "It's a tie!";
    }

    if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        playerScore++;
        return "You win!";
    } else {
        computerScore++;
        return "You lose!";
    }
}

function playGame(playerSelection) {
    const computerSelection = getComputerChoice();

    playerChoiceText.textContent = "Player chose: " + playerSelection;
    computerChoiceText.textContent = "Computer chose: " + computerSelection;

    const result = determineWinner(playerSelection, computerSelection);
    resultText.textContent = result;

    playerScoreText.textContent = playerScore;
    computerScoreText.textContent = computerScore;
}

document.getElementById("rock").addEventListener("click", function() {
    playGame("rock");
});

document.getElementById("paper").addEventListener("click", function() {
    playGame("paper");
});

document.getElementById("scissors").addEventListener("click", function() {
    playGame("scissors");
});

document.getElementById("reset").addEventListener("click", function() {
    playerScore = 0;
    computerScore = 0;

    playerScoreText.textContent = 0;
    computerScoreText.textContent = 0;

    playerChoiceText.textContent = "";
    computerChoiceText.textContent = "";
    resultText.textContent = "";
});

