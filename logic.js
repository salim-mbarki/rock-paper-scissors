function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * 3)];
}

function getHumanChoice() {
    const humanChoice = prompt('Pick your choice:');
    return humanChoice.toLocaleLowerCase();
}

function getGameResult(humanScore, computerScore) {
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

function capitalizeWord(word) {
    return word[0].toUpperCase() + word.slice(1);
}

function getRoundResult(computerChoice, message) {
    console.log(`Computer chose: ${capitalizeWord(computerChoice)}`);
    console.log(message);
}


function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        const beats = {
            'rock': 'scissors',
            'paper': 'rock',
            'scissors': 'paper'
        }
        if (humanChoice === computerChoice) {
            getRoundResult(computerChoice, 'It\'s a draw!');
        } else if (beats[humanChoice] === computerChoice) {
            getRoundResult(computerChoice, `You win! ${capitalizeWord(humanChoice)} beats ${capitalizeWord(computerChoice)}`);
            humanScore++;
        } else {
            getRoundResult(computerChoice, `You lose! ${capitalizeWord(computerChoice)} beats ${capitalizeWord(humanChoice)}`, computerChoice);
            computerScore++;
        }
        console.log(`Human score: ${humanScore}`);
        console.log(`Computer score: ${computerScore}`);
    }
    for (let i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();

        playRound(humanChoice, computerChoice);
    }
    console.log(getGameResult(humanScore, computerScore));
}

playGame();