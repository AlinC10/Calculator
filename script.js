const buttons = document.getElementById("numbers-operators");
let result, operator;
const numberSize = 9;
const operators = "%/*-+x";
const calculus = document.getElementById("calculus");
const showResult = document.getElementById("result");

function clearAll() {
    showResult.textContent = "";
    calculus.textContent = "";
    operator = "";
}

function clear() {
    const text = calculus.textContent;
    showResult.textContent = "";
    if (text.charAt(text.length - 2) === operator) {
        calculus.textContent = text.slice(0, -3);
        operator = "";
    } else {
        calculus.textContent = text.slice(0, -1);
    }
}

function checkWhereToPutDot(text) {
    if (!text.includes(".")) {
        if (!text) {
            calculus.textContent += "0.";
        } else {
            calculus.textContent += ".";
        }
    }
}

function checkMaxNumberSize(text) {
    if (
        (!operator && text.length >= numberSize) ||
        (operator &&
            text.slice(text.indexOf(operator) + 2).length >= numberSize)
    ) {
        return 0;
    }
    return 1;
}

function sum(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function round(num) {
    return Math.round(num * 10 ** 4) / 10 ** 4;
}

function evaluate(text) {
    const firstNumber = text.slice(0, text.indexOf(operator) - 1);
    const secondNumber = text.slice(text.indexOf(operator) + 2);
    if (!operator || secondNumber === "") return 0;
    switch (operator) {
        case "/":
            if (+secondNumber === 0) result = "Error";
            else result = round(divide(+firstNumber, +secondNumber));
            return 1;
        case "*":
        case "x":
            result = round(multiply(+firstNumber, +secondNumber));
            return 1;
        case "-":
            result = subtract(+firstNumber, +secondNumber);
            return 1;
        case "+":
            result = sum(+firstNumber, +secondNumber);
            return 1;
    }
}

function addOperator(selectedValue) {
    if (
        calculus.textContent.length === 0 ||
        calculus.textContent.charAt(calculus.textContent.length - 1) === " "
    )
        return;
    if (calculus.textContent.indexOf(".") === calculus.textContent.length - 1) {
        clear(calculus);
    }
    if (operator) {
        evaluate(calculus.textContent);
        calculus.textContent = result;
        showResult.textContent = "";
    }
    operator = selectedValue;
    calculus.textContent += ` ${operator} `;
}

function calculator(
    selectedValue,
    deleteAll = "AC",
    backspace = "C",
    enter = "="
) {
    if (operators.includes(selectedValue)) {
        addOperator(selectedValue);
        return;
    }
    switch (selectedValue) {
        case deleteAll:
            clearAll();
            return;
        case backspace:
            clear();
            return;
        case enter:
            if (evaluate(calculus.textContent)) showResult.textContent = result;
            return;
    }
    if (!checkMaxNumberSize(calculus.textContent)) return;
    if (+selectedValue >= 0 && +selectedValue <= 9) {
        showResult.textContent = "";
        calculus.textContent += selectedValue;
        return;
    } else if (selectedValue === ".") {
        if (!operator) checkWhereToPutDot(calculus.textContent);
        else if (operator)
            checkWhereToPutDot(
                calculus.textContent.slice(
                    calculus.textContent.indexOf(operator) + 2
                )
            );
    }
}

buttons.addEventListener("click", (e) => {
    const selectedValue = e.target.textContent;
    if (selectedValue.length > 2) return; //check if we press a button or if we pressed near one(if we press near a button, selectedValue will have a value of the row)
    calculator(selectedValue);
});

document.addEventListener("keydown", (e) => {
    const selectedValue = e.key;
    calculator(selectedValue, "Delete", "Backspace", "Enter");
});
