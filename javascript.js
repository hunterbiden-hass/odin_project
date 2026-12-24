










let btnDiv = document.querySelector("#btn-div");
let resultDiv = document.querySelector("#result-div");
let humChoicePara = document.createElement("p"); 
let compChoicePara = document.createElement("p");
let roundResultPara = document.createElement("p");
let humCurrentScore = document.createElement("p");
let compCurrentScore = document.createElement("p");
let finalResultPara = document.createElement("p");
let resetBtn = document.createElement("button");
resetBtn.textContent = "Reset";
resetBtn.style.marginLeft = "10px"
resultDiv.append(humChoicePara,compChoicePara,roundResultPara,humCurrentScore,compCurrentScore);

let humanScore = 0;
let computerScore = 0;



let playGame = function(humanChoice){
    if (computerScore == 5 || humanScore == 5) return;
    roundResultPara.hidden = false
    let computerChoice = getComputerChoice().toLowerCase();
    humanChoice = humanChoice.toLowerCase()
    function getComputerChoice(){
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
        humCurrentScore.textContent = `Your Score: ${humanScore}`;
        compCurrentScore.textContent = `Computer Score: ${computerScore}`
        humChoicePara.textContent = `You chose: ${humanChoice}`;
        compChoicePara.textContent = `Computer chose: ${computerChoice}`; 
        
        roundResultPara.textContent = "Round Result: You lose rock beat scissors"
        
    }
    else if (computerChoice == "paper" && humanChoice == "rock"){
         ++computerScore
         humCurrentScore.textContent = `Your Score: ${humanScore}`;
        compCurrentScore.textContent = `Computer Score: ${computerScore}`;
         humChoicePara.textContent = `You chose: ${humanChoice}`;
        compChoicePara.textContent = `Computer chose: ${computerChoice}`; 
         roundResultPara.textContent = "Round Result: You lose Paper covers rock"
        
    }
    else if (computerChoice == "scissors" && humanChoice == "paper"){
         ++computerScore
         humCurrentScore.textContent = `Your Score: ${humanScore}`;
        compCurrentScore.textContent =`Computer Score: ${computerScore}`;
         humChoicePara.textContent = `You chose: ${humanChoice}`;
        compChoicePara.textContent = `Computer chose: ${computerChoice}`; 
          roundResultPara.textContent = "Round Result: You lose Scissors cut paper"

    }

     else if (computerChoice == "scissors" && humanChoice == "rock"){
        ++humanScore
        humCurrentScore.textContent = `Your Score: ${humanScore}`;
        compCurrentScore.textContent = `Computer Score: ${computerScore}`;
        humChoicePara.textContent = `You chose: ${humanChoice}`;
        compChoicePara.textContent = `Computer chose: ${computerChoice}`; 
        roundResultPara.textContent = "Round Result: You won rock beat scissors"
    }
    else if (computerChoice == "rock" && humanChoice == "paper"){
        ++humanScore
        humCurrentScore.textContent = `Your Score: ${humanScore}`;
        compCurrentScore.textContent =`Computer Score: ${computerScore}`;
        humChoicePara.textContent = `You chose: ${humanChoice}`;
        compChoicePara.textContent = `Computer chose: ${computerChoice}`; 
         roundResultPara.textContent = "Round Result: You won Paper covers rock"
    }
    else if (computerChoice == "paper" && humanChoice == "scissors"){
        ++humanScore
        humCurrentScore.textContent = `Your Score: ${humanScore}`;
        compCurrentScore.textContent = `Computer Score: ${computerScore}`;
        humChoicePara.textContent = `You chose: ${humanChoice}`;
        compChoicePara.textContent = `Computer chose: ${computerChoice}`; 
         roundResultPara.textContent = "Round Result: You won Scissors cut paper"

    }
    else {
        humCurrentScore.textContent = `Your Score: ${humanScore}`;
        compCurrentScore.textContent = `Computer Score: ${computerScore}`;
        humChoicePara.textContent = `You chose: ${humanChoice}`;
        compChoicePara.textContent = `Computer chose: ${computerChoice}`; 
         roundResultPara.textContent = "Round Result: It is a draw"
}
   
    
  


}
playRound(humanChoice,computerChoice)
if (humanScore == 5 || computerScore == 5){
    if (computerScore >humanScore)finalResultPara.textContent = "Final Result: You lose";
    else if (computerScore < humanScore) finalResultPara.textContent = "Final Result: You won";
    else finalResultPara.textContent = "Final Result: It is a draw";
    finalResultPara.append(resetBtn)
    resultDiv.append(finalResultPara)
    resetBtn.addEventListener("click", ()=>{
    humanScore = 0
    computerScore = 0
    humanChoice = ""
    computerChoice = ""
    humCurrentScore.textContent = `Your Score: ${humanScore}`;
    compCurrentScore.textContent = `Computer Score: ${computerScore}`
    humChoicePara.textContent = `You chose: ${humanChoice}`;
    compChoicePara.textContent = `Computer chose: ${computerChoice}`;
    roundResultPara.hidden = true
    finalResultPara.remove()
})

    

}
}


btnDiv.addEventListener("click", (event)=> {
     let humanChoice = event.target.textContent
    playGame(humanChoice)

})

