console.log("Hello World");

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

function getHumanChoice() { 
    return prompt("Rock, paper, scissors?") 
}

function playGame() {
    function playRound(computerChoice, humanChoice) { 
        humanChoice = humanChoice.toLowerCase() 
    

        if (computerChoice === humanChoice) { 
            console.log("It's a draw.") 
        } else if ( 
            (humanChoice === "rock" && computerChoice === "scissors") || 
            (humanChoice === "paper" && computerChoice === "rock") || 
            (humanChoice === "scissors" && computerChoice === "paper")) { 
            console.log(`You win! ${humanChoice} beats ${computerChoice}`) 
            humanScore++ 
        } else { 
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`) 
            computerScore++ 
        }
    }

    let humanScore = 0; 
    let computerScore = 0; 
 
 
    for (let i = 0; i < 5; i++) { 
        playRound(getComputerChoice(), getHumanChoice()) 
    } 
 
    if (humanScore === computerScore) { 
        alert("It's a draw") 
    } else if (humanScore > computerScore) { 
        alert("You win!") 
    } else { 
        alert("Computer wins!") 
    } 
}

playGame() 