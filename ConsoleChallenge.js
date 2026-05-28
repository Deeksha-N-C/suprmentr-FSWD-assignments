function add(a, b) {
    console.log("Addition:", a + b);
}

function subtract(a, b) {
    console.log("Subtraction:", a - b);
}

function multiply(a, b) {
    console.log("Multiplication:", a * b);
}

function divide(a, b) {
    if (b === 0) {
        console.log("Cannot divide by zero");
    } else {
        console.log("Division:", a / b);
    }
}

function modulus(a, b) {
    console.log("Modulus:", a % b);
}

add(10, 5);
subtract(10, 5);
multiply(10, 5);
divide(10, 5);
modulus(10, 5);