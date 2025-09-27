const display = document.getElementById('display');
let previousInput = null;
let operation = null;
let currentInput = '0';

function updateDisplay() {
    display.value = currentInput;
}

function clearAll() {
    previousInput = null;
    operation = null;
    currentInput = '0';
    updateDisplay();
}

function appendNumber(number) {
    if (currentInput === 'Error') currentInput = '0';

    if (number === 'C') {      
        clearAll();
        return;
    }

    if (number === '=') {      
        calculate();
        return;
    }

    if (currentInput === '0') {
        currentInput = number; 
    } else {
        currentInput += number;
    }

    updateDisplay();
}

function setOperation(op) {
    if (currentInput === 'Error') return;

    if (previousInput !== null) {
        calculate();
    }

    operation = op;
    previousInput = currentInput;
    currentInput = '0';
}

function calculate() {
    if (operation === null || previousInput === null || currentInput === 'Error') return;

    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
    let result;

    switch (operation) {
        case '+':
            result = prev + curr;
            break;
        case '-':
            result = prev - curr;
            break;
        case '*':
            result = prev * curr;
            break;
        case '/':
            if (curr === 0) {
                currentInput = 'Error';
                updateDisplay();
                previousInput = null;
                operation = null;
                return;
            }
            result = prev / curr;
            break;
        default:
            return;
    }

    currentInput = result.toString();
    previousInput = null;
    operation = null;
    updateDisplay();
}


document.querySelectorAll('.button').forEach(button => {
    button.addEventListener('click', () => appendNumber(button.getAttribute('data-value')));
});

document.querySelector('.plus').addEventListener('click', () => setOperation('+'));
document.querySelector('.minus').addEventListener('click', () => setOperation('-'));
document.querySelector('.multiply').addEventListener('click', () => setOperation('*'));
document.querySelector('.divide').addEventListener('click', () => setOperation('/'));

updateDisplay();
