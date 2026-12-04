document.getElementById("btn").addEventListener("click", function () {
    let input = document.getElementById("marks");
    let marks = Number(input.value);
    let result = document.getElementById("result");
    if (input.value == "" || marks < 0 || marks > 100) {
        result.innerHTML = "Invalid marks";
    }
    else if (marks >= 35) {
        result.innerHTML = "Pass";
    }
    else {
        result.innerHTML = "Fail";
    }
});
