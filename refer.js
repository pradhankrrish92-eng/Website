function startProgram(){

    // Ask name

    let name = prompt("Enter your name:");

    // Ask age

    let age = Number(prompt("Enter your age:"));

    // Greeting

    alert("Welcome " + name + "!");

    // Check age

    if(age >= 18){

        alert("You are an Adult.");

    }

    else{

        alert("You are a Minor.");

    }

    // Change webpage text

    document.getElementById("message").innerHTML =
        "Hello " + name + "! You are " + age + " years old.";

    console.log("Program Finished");

}