// This function runs when the player clicks the "Play" button
function playGame() {
  let roundsPlayed = 0; // Count how many rounds have been played
  let userWon = false;  // Track if the user has won

  // Play up to 3 rounds
  while (roundsPlayed < 3 && !userWon) {
    // Ask the player to type "rock", "paper", or "scissors"
    let userChoice = prompt("Round " + (roundsPlayed + 1) + ": Choose rock, paper, or scissors:").toLowerCase();

    // List of possible moves
    let choices = ["rock", "paper", "scissors"];

    // Pick a random move for the computer
    let computerChoice = choices[Math.floor(Math.random() * 3)];

    // Show the computer's move
    alert("Computer chose: " + computerChoice);

    // Check if it's a tie
    if (userChoice === computerChoice) {
      alert("It's a tie!");
    }

    // If user chose rock
    else if (userChoice === "rock") {
      if (computerChoice === "scissors") {
        alert("You win! Rock beats scissors.");
        userWon = true;
      } else {
        alert("You lose! Paper beats rock.");
      }
    }

    // If user chose paper
    else if (userChoice === "paper") {
      if (computerChoice === "rock") {
        alert("You win! Paper beats rock.");
        userWon = true;
      } else {
        alert("You lose! Scissors beats paper.");
      }
    }

    // If user chose scissors
    else if (userChoice === "scissors") {
      if (computerChoice === "paper") {
        alert("You win! Scissors beats paper.");
        userWon = true;
      } else {
        alert("You lose! Rock beats scissors.");
      }
    }

    // If user typed something invalid
    else {
      alert("Invalid choice. Please choose rock, paper, or scissors.");
      continue; // Don't count this round
    }

    roundsPlayed++; // Count this round
  }

  // Show final result
  if (userWon) {
    alert("Game over: You won in " + roundsPlayed + " round(s)!");
  } else {
    alert("Game over: You played 3 rounds and didn't win.");
  }

  // Ask if the user wants to play again
  let playAgain = confirm("Do you want to play again?");
  if (playAgain) {
    playGame(); // Start over
  } else {
    window.location.href = "index.html"; // Go back to main menu
  }
}