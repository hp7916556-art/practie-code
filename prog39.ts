// Find the sum of digits of a given number.


export{};

let n = 1234, sum = 0;
n = Math.abs(n);
while(n > 0)
{
    sum += n % 10;
    n = Math.floor(n/10);
}
console.log("Sum:", sum);
