// Reverse a given number.

export{};

let n = 1234, reverse = 0;
while(n > 0)
{
    let digit = n % 10;
    reverse = reverse * 10 + digit;
    n = Math.floor(n/10);
}
console.log("Reverse:", reverse);
