function getComputerChoice(){
    let a = Math.floor(Math.random() * 3);
    let choice = "";
    if (a == 0){
        choice = "rock";
    }else if (a == 1){
        choice = "paper";
    }else {
        choice = "scissors";
    }
    return choice;
}

function getHumanChoice(){
    let humanChoice = prompt("“rock”, “paper” or “scissors”");
    return humanChoice;
}

let humanScore = 0 ;
let computerScore = 0 ;

function playRound(humanChoice,computerChoice){
    humanChoice = humanChoice.toLowerCase();
    if ((humanChoice == "rock" && computerChoice == "scissors") ||
    (humanChoice == "scissors" && computerChoice == "paper") ||
    (humanChoice == "paper" && computerChoice == "rock")){
        humanScore++;
        console.log(`You win! ${humanChoice} beats ${computerChoice}`)
    }else if (humanChoice == computerChoice){
        console.log(`Tie! ${humanChoice} equal ${computerChoice}`)        
    }else if ((computerChoice == "rock" && humanChoice == "scissors") ||
    (computerChoice == "scissors" && humanChoice == "paper") ||
    (computerChoice == "scissors" && humanChoice == "paper")){
        computerScore++;
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    }else if (){
        computerScore++;
    }else if (computerChoice == "paper" && humanChoice == "rock"){
        computerScore++;
    }
    
    
}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
console.log(playRound());