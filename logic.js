function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * 3)];
}

function getHumanChoice() {
    const humanChoice = prompt('Pick your choice:');
    return humanChoice.toLocaleLowerCase();
}

function getResult(humanScore, computerScore) {
    let result = '';
    if (humanScore > computerScore) {
        result = 'Human won!';
    } else if (humanScore < computerScore) {
        result = 'Computer won!';
    } else {
        result = 'Draw game!';
    }
    return result;
}


function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log(`It's a draw!`);
        } else if (humanChoice === 'rock' && computerChoice === 'paper') {
            console.log(`Computer chose: ${computerChoice}`);
            console.log(`You lose! Paper beats Rock`);
            computerScore++;
        } else if (humanChoice === 'rock' && computerChoice === 'scissors') {
            console.log(`Computer chose: ${computerChoice}`);
            console.log(`You win! Rock beats Scissors`);
            humanScore++;
        } else if (humanChoice === 'paper' && computerChoice === 'scissors') {
            console.log(`Computer chose: ${computerChoice}`);
            console.log(`You lose! Scissors beats Paper`);
            computerScore++;
        } else if (humanChoice === 'paper' && computerChoice === 'rock') {
            console.log(`Computer chose: ${computerChoice}`);
            console.log(`You win! Paper beats Rock`);
            humanScore++;
        } else if (humanChoice === 'scissors' && computerChoice === 'rock') {
            console.log(`Computer chose: ${computerChoice}`);
            console.log(`You lose! Rock beats Scissors`);
            computerScore++;
        } else if (humanChoice === 'scissors' && computerChoice === 'paper') {
            console.log(`Computer chose: ${computerChoice}`);
            console.log(`You win! Scissors beats Paper`);
            humanScore++;
        }
        console.log(`Human score: ${humanScore}`);
        console.log(`Computer score: ${computerScore}`);
    }
    for (let i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();

        playRound(humanChoice, computerChoice);
    }
    console.log(getResult(humanScore, computerScore));
}

playGame();