// Create a password verification program that allows repeated attempts.
let password = "1234";
let guess;
do {
    guess = prompt("Enter password (Cancel to exit)");
    if (guess == null) {
        break;
    }
    if (guess == password) {
        alert("Login successful");
    }
    else {
        alert("Wrong password");
    }
} while (guess != password);
