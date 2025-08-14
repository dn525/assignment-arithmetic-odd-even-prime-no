let firstNumber = '';
let secondNumber = '';
let currentOperator = null;
let enteringFirst = true;

const display = document.getElementById('displayValue');

document.querySelectorAll('.num').forEach(btn => {
    btn.addEventListener('click', () => {
        if (enteringFirst) {
            firstNumber += btn.innerText;
            display.innerText = firstNumber;
        } else {
            secondNumber += btn.innerText;
            display.innerText = secondNumber;
        }
    });
});

document.querySelectorAll('.operator').forEach(btn => {
    btn.addEventListener('click', () => {
        currentOperator = btn.getAttribute('data-op');
        enteringFirst = false;
        display.innerText = '0';
    });
});

document.querySelector('.enter').addEventListener('click', () => {
    if (firstNumber !== '' && secondNumber !== '' && currentOperator) {
        let a = Number(firstNumber);
        let b = Number(secondNumber);

        switch (currentOperator) {
            case '=':  a = b; break;
            case '+=': a += b; break;
            case '-=': a -= b; break;
            case '*=': a *= b; break;
            case '/=': a /= b; break;
            case '%=': a %= b; break;
            case '**=': a **= b; break;
        }

        display.innerText = a;
        firstNumber = a.toString();
        secondNumber = '';
        enteringFirst = true;
    }
});

document.querySelector('.clear').addEventListener('click', () => {
    firstNumber = '';
    secondNumber = '';
    currentOperator = null;
    enteringFirst = true;
    display.innerText = '0';
});
