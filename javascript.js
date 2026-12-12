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
    console.log(humanChoice)

    if (humanChoice === undefined) {
        return;
    }

    const computerChoice = getComputerChoice();


    console.log(humanChoice);


    if (computerChoice === humanChoice) {
        result.textContent = "It's a draw";
    } else if ( 
        (humanChoice === "rock" && computerChoice === "scissors") || 
        (humanChoice === "paper" && computerChoice === "rock") || 
        (humanChoice === "scissors" && computerChoice === "paper")) { 
            result.textContent = `You win! ${humanChoice} beats ${computerChoice}`;
            humanScore++;
            console.log(humanScore)
    } else {
        result.textContent = `You lose! ${computerChoice} beats ${humanChoice}`;
        computerScore++;
    }

    currentScore.textContent = `(You) ${humanScore} - ${computerScore} (Opponent)`;
}

let humanScore = 0; 
let computerScore = 0;

const currentScore = document.querySelector("#currentScore");
currentScore.textContent = `(You) ${humanScore} - ${computerScore} (Opponent)`;

const choices = document.querySelector("#choices");
const result = document.querySelector("#result");

choices.addEventListener("click", playRound);



function playGame() {

 
 

 
    if (humanScore === computerScore) { 
        alert("It's a draw") 
    } else if (humanScore > computerScore) { 
        alert("You win!") 
    } else { 
        alert("Computer wins!") 
    } 
}