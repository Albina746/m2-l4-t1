


let secretNumber = 7;

while (true) {
    let guess = Number(prompt("Угадай число от 1 до 10:"));

    if (guess === secretNumber) {
        console.log("Правильно! Ты угадал!");
        break;
    } else if (guess < secretNumber) {
        console.log("Загаданное число больше!");
    } else {
        console.log("Загаданное число меньше!");
    }
}