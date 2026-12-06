// Check whether a number is a palindrome.

export{};


let n = 121, original = n, reverse = 0;
while(n > 0)
{
    reverse = reverse * 10 + n % 10;
    n = Math.floor(n/10);
}
if(original == reverse)
{
    console.log("Palindrome");
}
else
{
    console.log("Not palindrome");
}
