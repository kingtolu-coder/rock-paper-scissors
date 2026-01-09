// 1. Initialize Scores
let humanScore = 0;
let computerScore = 0;

// 2. Function to get Computer's Choice
function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// 3. Function to play a Single Round
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {
        return "It's a tie!";
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        return `You win! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        return `You lose! ${computerChoice} beats ${humanChoice}`;
    }
}

// 4. Main Game Logic (The 5-Round Loop)
function playGame() {
    for (let i = 1; i <= 5; i++) {
        console.log(`--- Round ${i} ---`);
        const humanSelection = prompt("Enter Rock, Paper, or Scissors:");
        const computerSelection = getComputerChoice();
        
        console.log(playRound(humanSelection, computerSelection));
        console.log(`Current Score - You: ${humanScore} | Computer: ${computerScore}`);
    }

    // Final Result
    if (humanScore > computerScore) {
        console.log("CONGRATULATIONS! You won the match.");
    } else if (computerScore > humanScore) {
        console.log("GAME OVER. The computer beat you.");
    } else {
        console.log("The match is a DRAW.");
    }
}

// Start the game
playGame();