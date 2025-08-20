// mini project.js

// Get references to HTML elements using their IDs or classes
const calculator = document.querySelector('.calculator');
const display = document.getElementById('display');
const keys = calculator.querySelector('.calculator-keys');

// Global variables to manage the state of the calculator
let firstValue = '';
let operator = '';
let secondValue = '';
let shouldResetDisplay = false;

// Function to handle number button clicks
function handleNumber(key) {
    // If a calculation was just completed, start a new one
    if (shouldResetDisplay) {
        display.value = key;
        shouldResetDisplay = false;
    } else {
        // Prevent multiple decimals in a single number
        if (key === '.' && display.value.includes('.')) {
            return;
        }
        // Append the number or decimal to the display
        display.value += key;
    }
}

// Function to handle operator button clicks
function handleOperator(key) {
    // Check if a calculation can be performed
    if (firstValue && operator && secondValue) {
        calculate();
        firstValue = display.value;
    } else {
        firstValue = display.value;
    }

    operator = key;
    secondValue = ''; // Reset second value for the next number
    shouldResetDisplay = true;
}

// Function to handle special keys like AC and square
function handleSpecialKey(key) {
    if (key === 'AC') {
        // All Clear: reset all variables and the display
        firstValue = '';
        operator = '';
        secondValue = '';
        display.value = '';
        shouldResetDisplay = false;
    } else if (key === '²') {
        // Calculate the square of the current number
        const num = parseFloat(display.value);
        if (!isNaN(num)) {
            display.value = num * num;
            firstValue = display.value;
            shouldResetDisplay = true; // Prepare for a new calculation
        }
    }
}

// The main calculation function
function calculate() {
    let result = 0;
    const num1 = parseFloat(firstValue);
    const num2 = parseFloat(display.value);

    // Using if/else if to determine the operation
    if (operator === '+') {
        result = num1 + num2;
    } else if (operator === '-') {
        result = num1 - num2;
    } else if (operator === '*') {
        result = num1 * num2;
    } else if (operator === '/') {
        // Handle division by zero
        if (num2 === 0) {
            display.value = "Error";
            return; // Exit the function to prevent further issues
        }
        result = num1 / num2;
    } else if (operator === '%') {
        result = num1 % num2;
    }

    // Display the result with a maximum of 8 decimal places to prevent floating-point issues
    display.value = parseFloat(result.toFixed(8));
}

// Add a single event listener to the parent container
keys.addEventListener('click', (event) => {
    // Check if the clicked element is a button
    if (!event.target.matches('button')) {
        return;
    }

    const key = event.target.value;
    const action = event.target.className;

    // Use a loop to handle multiple classes
    if (action.includes('number') || action.includes('decimal')) {
        handleNumber(key);
    } else if (action.includes('operator')) {
        handleOperator(key);
    } else if (action === 'btn btn-secondary') {
        // This handles 'AC' and 'x²'
        handleSpecialKey(key);
    } else if (action.includes('equal-sign')) {
        // This is the '=' button
        secondValue = display.value;
        calculate();
        shouldResetDisplay = true;
    }
});lk