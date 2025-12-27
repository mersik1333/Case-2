const result = document.getElementById("result");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");
const message = document.getElementById("message");

let count = 0;

function updateUI() {
    result.textContent = count;

    // Цвет фона в зависимости от значения
    if (count > 0) {
        result.style.background = "yellow";
    } else if (count < 0) {
        result.style.background = "lightgreen";
    } else {
        result.style.background = "red";
    }

    // Блокировка кнопок при достижении границ
    plus.disabled = count >= 10;
    minus.disabled = count <= -10;

    // Сообщение при экстремальных значениях
    if (count === 10 || count === -10) {
        message.textContent = "Вы достигли экстремального значения";
    } else {
        message.textContent = "";
    }
}

plus.addEventListener("click", () => {
    count++;
    updateUI();
});

minus.addEventListener("click", () => {
    count--;
    updateUI();
});

updateUI();
