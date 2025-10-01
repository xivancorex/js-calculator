// 1. Отримання елементів та ініціалізація змінних
const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '0'; // Те, що показується на дисплеї
let operator = null;    // Зберігає обрану операцію (+, -, *, /)
let firstOperand = null; // Зберігає перше число
let waitingForSecondOperand = false; // Чи очікуємо ми друге число

// Функція, яка оновлює дисплей
function updateDisplay() {
    display.textContent = currentInput;
}

// Функція для виконання обчислень
function calculate(firstNum, secondNum, operator) {
    const num1 = parseFloat(firstNum);
    const num2 = parseFloat(secondNum);

    if (operator === '+') return num1 + num2;
    if (operator === '-') return num1 - num2;
    if (operator === '*') return num1 * num2;
    if (operator === '/') {
        if (num2 === 0) {
            return 'Error'; // Обробка ділення на нуль
        }
        return num1 / num2;
    }
    return num2;
}

// 2. Обробник подій для всіх кнопок
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const buttonValue = button.textContent;

        if (button.classList.contains('number')) {
            // ЛОГІКА ДЛЯ ЧИСЕЛ (0-9)
            if (waitingForSecondOperand) {
                currentInput = buttonValue;
                waitingForSecondOperand = false;
            } else {
                // Додаємо цифру до поточного числа (не дозволяємо кілька нулів на початку)
                currentInput = currentInput === '0' ? buttonValue : currentInput + buttonValue;
            }
        } else if (button.classList.contains('dot')) {
            // ЛОГІКА ДЛЯ ДЕСЯТКОВОЇ КРАПКИ
            if (!currentInput.includes('.')) {
                currentInput += '.';
            }
        } else if (button.classList.contains('operator')) {
            // ЛОГІКА ДЛЯ ОПЕРАЦІЙ (+, -, *, /)
            if (firstOperand === null) {
                firstOperand = parseFloat(currentInput);
            } else if (operator) {
                const result = calculate(firstOperand, currentInput, operator);
                currentInput = String(result);
                firstOperand = result;
            }
            operator = buttonValue;
            waitingForSecondOperand = true;
        } else if (button.classList.contains('equals')) {
            // ЛОГІКА ДЛЯ КНОПКИ "="
            if (firstOperand !== null && operator !== null && !waitingForSecondOperand) {
                const result = calculate(firstOperand, currentInput, operator);
                currentInput = String(result);
                firstOperand = null; // Скидаємо для нового обчислення
                operator = null;
                waitingForSecondOperand = true;
            }
        } else if (button.classList.contains('clear')) {
            // ЛОГІКА ДЛЯ КНОПКИ "C"
            currentInput = '0';
            operator = null;
            firstOperand = null;
            waitingForSecondOperand = false;
        }
        
        updateDisplay();
    });
});

// Ініціалізація дисплея
updateDisplay();