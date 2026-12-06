// Create a menu-driven calculator that repeats until the user selects Exit.

let op;
do {
    op = prompt("Enter +, -, *, / or exit");
    if (op == null || op == "exit") {
        break;
    }
    let a = Number(prompt("First number"));
    let b = Number(prompt("Second number"));
    if (op == "+") {
        alert(a + b);
    }
    else if (op == "-") {
        alert(a - b);
    }
    else if (op == "*") {
        alert(a * b);
    }
    else if (op == "/") {
        if (b != 0) {
            alert(a / b);
        }
        else {
            alert("Cannot divide by zero");
        }
    }
    else {
        alert("Invalid operator");
    }
} while (true);
