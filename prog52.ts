export{};
// Check whether a number is prime or not.

let n = 17, isPrime = true;
if(n < 2)
{
    isPrime = false;
}
for(let i = 2; i < n; i++)
{
    if(n % i == 0)
    {
        isPrime = false;
        break;
    }
}
if(isPrime)
{
    console.log("Prime");
}
else
{
    console.log("Not prime");
}
