let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random() * 3)];
}

function getHumanChoice() {
    const humanChoice = prompt('Pick your choice:');
    console.log(humanChoice);
}

getHumanChoice();