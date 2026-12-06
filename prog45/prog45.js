// Create a number guessing game.
let secret = 7;
let guess = 0;
do {
    let input = prompt("Guess a number from 1 to 10");
    if (input == null) {
        break;
    }
    guess = Number(input);
    if (guess == secret) {
        alert("Correct!");
    }
    else if (guess < secret) {
        alert("Too low");
    }
    else {
        alert("Too high");
    }
} while (guess != secret);
