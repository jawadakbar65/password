let password = prompt("Enter your password");
if(password.length<6){
    alert("Weak password");
} else if(password.length<=10){
    alert("Medium password");
} else{
    alert("Strong password");
}