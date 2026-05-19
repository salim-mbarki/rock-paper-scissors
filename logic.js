function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * 3)];
}

function getHumanChoice() {
    const humanChoice = prompt('Pick your choice:');
    console.log(humanChoice);
}

getHumanChoice();