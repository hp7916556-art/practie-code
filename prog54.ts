export{};
// Print the Fibonacci series.

let a = 0, b = 1, n = 10;
for(let i = 1; i <= n; i++)
{
    console.log(a);
    let c = a+b;
    a = b;
    b = c;
}
