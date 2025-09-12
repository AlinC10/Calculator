const buttons = document.getElementById("numbers-operators");
let result, operator;
const numberSize = 10;
const operators = "%/*-+";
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
    return text.length < numberSize;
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
        return; //FIXED: if it's only one number and double press one operator it shows result as the first number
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

buttons.addEventListener("click", (e) => {
    const selectedValue = e.target.textContent;
    if (selectedValue.length > 2) return;
    const text = calculus.textContent;
    if (operators.includes(selectedValue)) {
        addOperator(selectedValue);
        return;
    }
    switch (selectedValue) {
        case "AC":
            clearAll();
            return;
        case "C":
            clear();
            return;
        case "=":
            if (evaluate(text)) showResult.textContent = result;
            return;
    }
    if (!operator && !checkMaxNumberSize(text)) return;
    if (operator && !checkMaxNumberSize(text.slice(text.indexOf(operator) + 2)))
        return;
    if (Number(selectedValue) || selectedValue === "0") {
        showResult.textContent = "";
        calculus.textContent += selectedValue;
        return;
    } else if (!operator) checkWhereToPutDot(text);
    else if (operator)
        checkWhereToPutDot(text.slice(text.indexOf(operator) + 2));
});
