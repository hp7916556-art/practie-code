// Find the maximum between three numbers using nested if-else.

export {};

let a = 10;
let b = 20;
let c = 30;

if (a >= b) {
    if (a >= c) {
        console.log("Maximum Number:", a);
    }
    else {
        console.log("Maximum Number:", c);
    }
}
else {
    if (b >= c) {
        console.log("Maximum Number:", b);
    }
    else {
        console.log("Maximum Number:", c);
    }
}