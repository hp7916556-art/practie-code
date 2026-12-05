
// Check whether a character is a vowel or consonant.
let ch = "E".toLowerCase();
if(ch.length != 1 || ch < "a" || ch > "z")
{
    console.log("Invalid character");
}
else if(ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u")
{
    console.log("Vowel");
}
else
{
    console.log("Consonant");
}
