function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3);

  switch (computerChoice) {
    case 0:
      console.log("The computer chose rock");
      return "rock";
      break;
    case 1:
      console.log("The computer chose paper");
      return "paper";
      break;
    case 2:
      console.log("The computer chose scissors");
      return "scissors";
  }
}

function getHumanChoice() {
  let humanChoice = prompt(
    "Let's play Rock Paper Scissors\nEnter your choice: Rock, Paper or Scissors.",
  );
  humanChoice = humanChoice.toLowerCase();

  console.log(`You chose ${humanChoice}`);
  return humanChoice;
}

function playGame() {

  let humanScore = 0;

  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      console.log(`You win! ${humanChoice} beats ${computerChoice}`);
      ++humanScore;
      console.log(
        `Your score: ${humanScore} | Computer score:${computerScore}`,
      );
    } else if (humanChoice === computerChoice) {
      console.log(`It's a tie! Both players chose ${humanChoice}.`);
      console.log(
        `Your score: ${humanScore} | Computer score:${computerScore}`,
      );
    } else {
      console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
      ++computerScore;
      console.log(
        `Your score: ${humanScore} | Computer score:${computerScore}`,);
    }
  }

    let humanSelection = getHumanChoice();
    let computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    console.log("--------------------------------------------------------");

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    console.log("--------------------------------------------------------");

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    console.log("--------------------------------------------------------");

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    console.log("--------------------------------------------------------");

    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
    console.log("--------------------------------------------------------");

    if (humanScore > computerScore) {
        console.log("You won the round")
    } else {
        console.log("You lose the round")
    }
}


playGame();





