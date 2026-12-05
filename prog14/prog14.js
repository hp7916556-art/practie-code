// Create a simple age eligibility checker using HTML input and TypeScript.
document.getElementById("btn").addEventListener("click", function () {

    let marks = Number(document.getElementById("marks").value);

    if (marks >= 35) {
        document.getElementById("result").innerHTML = "Pass";
    }
    else {
        document.getElementById("result").innerHTML = "Fail";
    }
});