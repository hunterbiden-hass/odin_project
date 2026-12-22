













let playGame = function(){
    let numberOfround = 5;
    let humanScore = 0;
    let computerScore = 0;
    let getComputerChoice = function(){
    let computerRandomChoice = Math.floor((Math.random() * 3))
    switch (computerRandomChoice) {
        case 0:
            return "Rock";
            case 1:
                return "Paper";
                case 2:
                    return "Scissors";
    };
};
let playRound = function(humanChoice,computerChoice){
    if (computerChoice == "rock" && humanChoice == "scissors"){
        ++computerScore 
        console.log("You lose rock beat scissors")
    }
    else if (computerChoice == "paper" && humanChoice == "rock"){
         ++computerScore
        console.log("You lose Paper covers rock")
    }
    else if (computerChoice == "scissors" && humanChoice == "paper"){
         ++computerScore
         console.log("You lose Scissors cut paper")

    }

     else if (computerChoice == "scissors" && humanChoice == "rock"){
        ++humanScore
        console.log("You won rock beat scissors")
    }
    else if (computerChoice == "rock" && humanChoice == "paper"){
        ++humanScore
        console.log("You won Paper covers rock")
    }
    else if (computerChoice == "paper" && humanChoice == "scissors"){
        ++humanScore
         console.log("You won Scissors cut paper")

    }
    else {
        console.log("It is a draw")
    }
}
for (let i = 1; i<= numberOfround; i++){
let computerChoice = getComputerChoice().toLowerCase()
let humanChoice = prompt("Enter your option:").toLowerCase()
playRound(humanChoice,computerChoice)
    
}
if (computerScore >humanScore){
    console.log("Final Result: You lose")

} else if (computerScore < humanScore){
    console.log("Final Result: You won")
} else {
    console.log("Final Result: it is a draw")
}
}
playGame();
