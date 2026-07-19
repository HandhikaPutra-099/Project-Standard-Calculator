const display = document.getElementById("display");
const keys = document.querySelector(".keys");

let expression = "";


function updateDisplay() {
    if (expression === "") {
        display.textContent = "0";
    } else {
        display.textContent = expression;
    }
}

keys.addEventListener("click", function (e) {
    const button = e.target.closest("button");

    if (button == null) return;

    const value = button.dataset.action;

    switch (value) {

        case "clear":
            expression = "";
            updateDisplay();
            break;

        case "back":
            expression = expression.slice(0, -1);
            updateDisplay();
            break;

        case "paren": {
            let open = (expression.match(/\(/g) || []).length;
            let close = (expression.match(/\)/g) || []).length;

            if (open === close) {
                expression += "(";
            } else {
                expression += ")";
            }

            updateDisplay();
            break;
        }
        case "=": {
            if (expression === "") {
                return;
            }
            let open = (expression.match(/\(/g) || []).length;
            let close = (expression.match(/\)/g) || []).length;
            if (open !== close) {
                display.textContent = "Error";
                expression = "";
                return;
            }
            try {
                let calculation = expression
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/");
            let result = eval(calculation);
            if (!isFinite(result) || isNaN(result)) {
                throw new Error();
            }
            expression = result.toString();
            updateDisplay();
            } catch {
                display.textContent = "Error";
                expression = "";
            }
            break;
            }
        default:
            if (expression === "" && /[+*/]/.test(value)) return;
            if (expression.slice(-1) === "(" && /[+*/]/.test(value)) {
                return;
            }
            if (value === ".") {
                let lastNumber = expression.split(/[+\-*/()]/).pop();
                if (lastNumber.includes(".")) {
                    return;
                }
            }
            const operators = "+-*/";
            if (
                operators.includes(value) &&
                operators.includes(expression.slice(-1))
            ) {
                return;
            }
            expression += value;
            updateDisplay();
    }
});

updateDisplay();