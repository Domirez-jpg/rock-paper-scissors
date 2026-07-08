function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3);

  switch (computerChoice) {
    case 0:
      computerChose.textContent = "Computer chose: rock";
      return "rock";
      break;
    case 1:
      computerChose.textContent = "Computer chose: paper";
      return "paper";
      break;
    case 2:
      computerChose.textContent = "Computer chose: scissors";
      return "scissors";
  }
}

const rockbutton = document.querySelector(".rock");
rockbutton.addEventListener("click", () => {
  humanChose.textContent = "You chose: rock";
  playRound("rock", getComputerChoice());
});

const paperbutton = document.querySelector(".paper");
paperbutton.addEventListener("click", () => {
  humanChose.textContent = "You chose: paper";
  playRound("paper", getComputerChoice());
});

const scissorsbutton = document.querySelector(".scissors");
scissorsbutton.addEventListener("click", () => {
  humanChose.textContent = "You chose: scissors";
  playRound("scissors", getComputerChoice());
});

const humanChose = document.querySelector("#humanChoice");
const computerChose = document.querySelector("#computerChoice");
const roundResult = document.querySelector("#roundResult");
const playerScore = document.querySelector("#humanScore");
const pcScore = document.querySelector("#computerScore");
const gameResult = document.querySelector("#gameResult");
const controls = document.querySelector("#controls");

let humanScore = 0;

let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      roundResult.textContent = `Round result: You win! ${humanChoice} beats ${computerChoice}`;
      ++humanScore;
      playerScore.textContent = `Player: ${humanScore}`;
      pcScore.textContent = `Computer: ${computerScore}`;
    } else if (humanChoice === computerChoice) {
      roundResult.textContent = `Round result: It's a tie! Both players chose ${humanChoice}.`
      playerScore.textContent = `Player: ${humanScore}`;
      pcScore.textContent = `Computer: ${computerScore}`;
    } else {
      roundResult.textContent = `Round result: You lose! ${computerChoice} beats ${humanChoice}`
      ++computerScore;
      playerScore.textContent = `Player: ${humanScore}`;
      pcScore.textContent = `Computer: ${computerScore}`;
    }

    if (humanScore === 5 || computerScore === 5) {
      if(humanScore > computerScore) {
        gameResult.textContent = `🎉 You won the game!   `;
      } else {
        gameResult.textContent = `💻 Computer won the game!   `;
      }

      rockbutton.disabled = true;
      paperbutton.disabled = true;
      scissorsbutton.disabled = true;

      const playAgain = document.createElement("button");
      playAgain.textContent = "Play Again";
      playAgain.addEventListener("click", () => {
        humanChose.textContent = "You chose: ";
        computerChose.textContent = "Computer chose: ";
        roundResult.textContent = "Round result: ";
        playerScore.textContent = "Player: 0";
        pcScore.textContent = "Computer: 0";
        humanScore = 0;
        computerScore = 0;
        gameResult.textContent = "";
        rockbutton.disabled = false;
        paperbutton.disabled = false;
        scissorsbutton.disabled = false;
        playAgain.remove();
      })
      controls.appendChild(playAgain);
    }
  }











