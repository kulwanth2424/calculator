const display = document.getElementById("display");

let expression = "";
let justCalculated = false;

// Show value on screen
function updateDisplay() {
    display.value = expression || "0";
}

// Enter numbers and decimal points
function appendValue(value) {

    if (expression === "Error") {
        expression = "";
    }

    if (justCalculated && /[0-9.]/.test(value)) {
        expression = "";
    }

    justCalculated = false;

    // Avoid multiple decimal points in one number
    if (value === ".") {
        const currentNumber = expression.split(/[+\-*/%]/).pop();

        if (currentNumber.includes(".")) return;

        if (currentNumber === "") {
            expression += "0";
        }
    }

    // Replace starting zero with entered number
    if (
        /^[0-9]$/.test(value) &&
        (expression === "" || expression === "0")
    ) {
        expression = value;
    } else {
        expression += value;
    }

    updateDisplay();
}

// Clear everything
function clearDisplay() {
    expression = "";
    justCalculated = false;
    updateDisplay();
}

// Delete last character
function deleteLast() {
    expression = expression.slice(0, -1);
    justCalculated = false;
    updateDisplay();
}

// Calculate result
function calculate() {

    if (!expression) return;

    try {

        // Validate calculator expression
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        // Remove leading zeros from numbers
        const cleanExpression = expression.replace(
            /(^|[+\-*/%(])0+(\d)/g,
            "$1$2"
        );

        // Evaluate expression
        const result = Function(
            '"use strict"; return (' + cleanExpression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        // Display decimal or whole number
        expression = Number(result.toPrecision(12)).toString();

        justCalculated = true;

    } catch (error) {
        expression = "Error";
        justCalculated = true;
    }

    updateDisplay();
}

// Keyboard support
document.addEventListener("keydown", function(event) {

    if (/^[0-9.]$/.test(event.key)) {
        appendValue(event.key);
    }

    else if (["+", "-", "*", "/", "%"].includes(event.key)) {
        appendValue(event.key);
    }

    else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (event.key === "Backspace") {
        deleteLast();
    }

    else if (event.key === "Escape") {
        clearDisplay();
    }
});

// Initial display
updateDisplay();