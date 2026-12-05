// Create a change password program with password verification.

export{}

let password: string = "abc123";
let oldPassword: string = "abc123";
let newPassword: string = "xyz123";
let confirmPassword: string = "xyz123";

if(oldPassword != password)
{
    console.log("Incorrect old password");
}

else if(newPassword != confirmPassword || newPassword.length == 0)
{


    console.log("Invalid confirmation");
}

else
{
    password = newPassword;
    console.log("Password changed");
}
