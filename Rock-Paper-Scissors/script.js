function getComputerChoice() {
    let random = Math.floor(Math.random() * 3);

    if (random === 0) return "rock";
    else if (random === 1) return "paper";
    else return "scissors";
}

function getHumanChoice() {
    return prompt("Enter rock, paper or scissors:");
}

function playGame() {

    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {

        humanChoice = humanChoice.toLowerCase();

        console.log("You chose:", humanChoice);
        console.log("Computer chose:", computerChoice);

        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        }
        else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            humanScore++;
            console.log("You win!");
        }
        else {
            computerScore++;
            console.log("You lose!");
        }
    }

    for (let i = 1; i <= 5; i++) {
        console.log("Round", i);

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }

    console.log("Final Human Score:", humanScore);
    console.log("Final Computer Score:", computerScore);

    if (humanScore > computerScore) {
        console.log("You won the game!");
    }
    else if (computerScore > humanScore) {
        console.log("Computer won the game!");
    }
    else {
        console.log("It's a tie!");
    }
}

playGame();