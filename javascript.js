function getComputerChoice() { 
    let choice = Math.floor(Math.random() * 3); 
    switch(choice) { 
        case 0: 
            return "rock" 
        case 1: 
            return "paper" 
        case 2: 
            return "scissors" 
    } 
}

function getHumanChoice(event) {
    event.preventDefault();
    return event.target.value;
}

function playRound(event) {
    event.preventDefault();
    const humanChoice = getHumanChoice(event);

    if (humanChoice === undefined) {
        return;
    }

    const computerChoice = getComputerChoice();

    if (computerChoice === humanChoice) {
        result.textContent = "It's a draw";
    } else if ( 
        (humanChoice === "rock" && computerChoice === "scissors") || 
        (humanChoice === "paper" && computerChoice === "rock") || 
        (humanChoice === "scissors" && computerChoice === "paper")) { 
            result.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
            humanScore++;
    } else {
        result.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
        computerScore++;
    }

    updateScoreDisplay();
    checkWinner();
    
}

let humanScore = 0; 
let computerScore = 0;

const currentScore = document.querySelector("#currentScore");
currentScore.textContent = `(You) ${humanScore} - ${computerScore} (Opponent)`;

const choices = document.querySelector("#choices");
const result = document.querySelector("#result");

choices.addEventListener("click", playRound);

function checkWinner() {
    if (humanScore === 5) {
        alert("You win!")
        resetScore();
    }
    if (computerScore === 5) {
        alert("Computer wins!")
        resetScore();
    }
}

function resetScore() {
    humanScore = 0;
    computerScore = 0;
    updateScoreDisplay();
}

function updateScoreDisplay() {
    currentScore.textContent = `(You) ${humanScore} - ${computerScore} (Opponent)`;
}