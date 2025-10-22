let secretNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
    const userGuess = Number(document.getElementById('guess').value);
    const resultElement = document.getElementById('result');

    if (userGuess < 1 || userGuess > 10) {
        resultElement.textContent = "Введите число от 1 до 10.";
        return;
    }

    if (userGuess === secretNumber) {
        resultElement.textContent = "Поздравляю! Вы угадали число!";
    } else if (userGuess < secretNumber) {
        resultElement.textContent = "Слишком низко! Попробуйте снова.";
    } else {
        resultElement.textContent = "Слишком высоко! Попробуйте снова.";
    }
}

function restartGame() {
    secretNumber = Math.floor(Math.random() * 10) + 1;
    document.getElementById('guess').value = '';
    document.getElementById('result').textContent = '';
}