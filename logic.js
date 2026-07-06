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

function logRoundResult(computerChoice, message) {
    const computerChoiceElm = document.getElementById("computer-choice");
    const roundResultElm = document.getElementById("round-result");
    computerChoiceElm.innerText = `Computer chose: ${capitalizeWord(computerChoice)}`;
    roundResultElm.innerText = message;
}


function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    const choiceBtns = document.querySelectorAll(".choiceBtn");
    const humanScoreElm = document.getElementById("human-score");
    const computerScoreElm = document.getElementById("computer-score");

    choiceBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            const humanChoice = e.target.value;
            const computerChoice = getComputerChoice();
            playRound(humanChoice, computerChoice);
        })
    })

    function playRound(humanChoice, computerChoice) {
        const beats = {
            'rock': 'scissors',
            'paper': 'rock',
            'scissors': 'paper'
        }
        if (humanChoice === computerChoice) {
            logRoundResult(computerChoice, 'It\'s a draw!');
        } else if (beats[humanChoice] === computerChoice) {
            logRoundResult(computerChoice, `You win! ${capitalizeWord(humanChoice)} beats ${capitalizeWord(computerChoice)}`);
            humanScore++;
        } else {
            logRoundResult(computerChoice, `You lose! ${capitalizeWord(computerChoice)} beats ${capitalizeWord(humanChoice)}`, computerChoice);
            computerScore++;
        }

        humanScoreElm.textContent = `Human score: ${humanScore}`;
        computerScoreElm.textContent = `Computer score: ${computerScore}`;

        if (humanScore >= 5 || computerScore >= 5) {
            const gameResult = document.createElement("h2");
            gameResult.innerText = getGameResult(humanScore, computerScore);
            document.querySelector(".results").appendChild(gameResult);
        }
    }
}

playGame();