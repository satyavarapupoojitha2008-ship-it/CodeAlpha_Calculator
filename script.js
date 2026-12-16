
const currentOperandText = document.getElementById("current-operand");
const previousOperandText = document.getElementById("previous-operand");

let currentOperand = "0";
let previousOperand = "";
let operation = null;
let shouldResetScreen = false;

// Update calculator display
function updateDisplay() {
    currentOperandText.textContent = currentOperand;

    previousOperandText.textContent = operation
        ? `${previousOperand} ${operation}`
        : "";
}

// Add numbers to display
function appendNumber(number) {
    if (shouldResetScreen) {
        currentOperand = "0";
        shouldResetScreen = false;
    }

    if (number === "." && currentOperand.includes(".")) return;

    if (currentOperand === "0" && number !== ".") {
        currentOperand = number;
    } else {
        currentOperand += number;
    }

    updateDisplay();
}

// Select mathematical operation
function chooseOperation(selectedOperation) {
    if (currentOperand === "") return;

    if (operation !== null && !shouldResetScreen) {
        calculate();
    }

    previousOperand = currentOperand;
    operation = selectedOperation;
    shouldResetScreen = true;

    updateDisplay();
}

// Perform calculation
function calculate() {
    if (operation === null || shouldResetScreen) return;

    const previous = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    if (operation === "÷" && current === 0) {
        currentOperand = "Cannot divide by zero";
        previousOperand = "";
        operation = null;
        shouldResetScreen = true;
        updateDisplay();
        return;
    }

    let result;

    switch (operation) {
        case "+":
            result = previous + current;
            break;

        case "-":
            result = previous - current;
            break;

        case "×":
            result = previous * current;
            break;

        case "÷":
            result = previous / current;
            break;

        default:
            return;
    }

    currentOperand = String(Number(result.toFixed(10)));
    previousOperand = "";
    operation = null;
    shouldResetScreen = true;

    updateDisplay();
}

// Clear everything
function clearCalculator() {
    currentOperand = "0";
    previousOperand = "";
    operation = null;
    shouldResetScreen = false;

    updateDisplay();
}

// Delete last digit
function deleteNumber() {
    if (shouldResetScreen) return;

    currentOperand = currentOperand.length > 1
        ? currentOperand.slice(0, -1)
        : "0";

    updateDisplay();
}

// Handle button clicks
document.querySelectorAll("[data-number]").forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});

document.querySelectorAll("[data-operator]").forEach(button => {
    button.addEventListener("click", () => {
        chooseOperation(button.dataset.operator);
    });
});

document.querySelector('[data-action="calculate"]')
    .addEventListener("click", calculate);

document.querySelector('[data-action="clear"]')
    .addEventListener("click", clearCalculator);

document.querySelector('[data-action="delete"]')
    .addEventListener("click", deleteNumber);

// Keyboard support
document.addEventListener("keydown", event => {
    if (event.key >= "0" && event.key <= "9") {
        appendNumber(event.key);
    }

    if (event.key === ".") {
        appendNumber(".");
    }

    if (event.key === "+") chooseOperation("+");
    if (event.key === "-") chooseOperation("-");
    if (event.key === "*") chooseOperation("×");
    if (event.key === "/") {
        event.preventDefault();
        chooseOperation("÷");
    }

    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    if (event.key === "Backspace") deleteNumber();
    if (event.key === "Escape") clearCalculator();
});

// Initial display
updateDisplay();

console.log("CodeAlpha Calculator loaded successfully!");
