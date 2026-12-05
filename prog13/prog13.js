// Create a simple age eligibility checker using HTML input and TypeScript.

let btn = document.getElementById("btn");

btn.addEventListener("click", function () {

    let input = document.getElementById("age");
    let age = Number(input.value);
    let result = document.getElementById("result");
  
    if (input.value == "" || age < 0) {
        result.innerHTML = "Invalid age";
    }
    else if (age >= 18) {
        result.innerHTML = "Eligible to vote";
    }
    else {
        result.innerHTML = "Not eligible to vote";
    }
});
