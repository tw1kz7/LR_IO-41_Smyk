function runTask1() {
    console.log("=== ЗАВДАННЯ 1 ===");
    const hour = prompt("Завдання 1. Введіть час у форматі год:хвил (наприклад, 10:30):", "10:15");
    console.log(`Введене значення часу: ${hour}`);

    if (hour === null || hour.trim() === "") {
        alert("Введення часу скасовано або рядок порожній!");
        return;
    }

    const timePattern = /^(\d{1,2}):(\d{2})$/;
    const match = hour.trim().match(timePattern);

    if (!match) {
        alert("Помилка формату! Введіть час у вигляді год:хвил (наприклад, 14:25).");
        return;
    }

    const hoursNum = Number(match[1]);
    const minutesNum = Number(match[2]);

    if (hoursNum < 0 || hoursNum > 23 || minutesNum < 0 || minutesNum > 59) {
        alert("Некоректний час! Години мають бути від 0 до 23, хвилини — від 0 до 59.");
        return;
    }

    let quarterMessage = "";
    if (minutesNum >= 0 && minutesNum <= 14) {
        quarterMessage = "Перша чверть години";
    } else if (minutesNum >= 15 && minutesNum <= 29) {
        quarterMessage = "Друга чверть години";
    } else if (minutesNum >= 30 && minutesNum <= 44) {
        quarterMessage = "Третя чверть години";
    } else {
        quarterMessage = "Четверта чверть години";
    }

    console.log(`Результат визначення чверті для ${hour}: ${quarterMessage}`);
    alert(`${hour} — ${quarterMessage}`);
}

function runTask2() {
    console.log("=== ЗАВДАННЯ 2 ===");
    const day = prompt("Завдання 2. Введіть номер дня тижня від '1' до '7':", "3");
    let finish;

    switch (day) {
        case "1":
            finish = "понеділок";
            break;
        case "2":
            finish = "вівторок";
            break;
        case "3":
            finish = "середа";
            break;
        case "4":
            finish = "четвер";
            break;
        case "5":
            finish = "п'ятниця";
            break;
        case "6":
            finish = "субота";
            break;
        case "7":
            finish = "неділя";
            break;
        default:
            finish = "Невірне значення дня тижня (очікувалось число від 1 до 7)";
    }

    console.log(`Введено day = '${day}' -> finish = ${finish}`);
}

function runTask3() {
    console.log("=== ЗАВДАННЯ 3 ===");
    const users = {
        User1: "pass111",
        User2: "pass222",
        User3: "pass333"
    };

    let login = prompt("Завдання 3. Введіть логін (User1, User2 або User3):", "User1");
    while (login === null || login.trim() === "") {
        login = prompt("Логін не може бути порожнім! Введіть логін (User1, User2 або User3):");
    }

    console.log(`Введений логін користувача: ${login}`);

    if (Object.prototype.hasOwnProperty.call(users, login)) {
        const password = prompt(`Введіть пароль для ${login} (підказка: ${users[login]}):`);
        if (password === users[login]) {
            alert(`Hello, ${login}`);
            console.log(`Успішна авторизація: Hello, ${login}`);
        } else if (password === null || password === "") {
            alert("Cancelled");
            console.log("Введення пароля скасовано.");
        } else {
            alert("Wrong password");
            console.log("Невірний пароль.");
        }
    } else {
        alert("I don't know you");
        console.log(`Невідомий користувач: ${login}`);
    }
}

function getShippingMessage(country, price, deliveryFee) {
    const totalPrice = price + deliveryFee;
    return `Shipping to ${country} will cost ${totalPrice} credits`;
}

console.log("=== ЗАВДАННЯ 4 ===");
console.log(getShippingMessage("Australia", 120, 50));
console.log(getShippingMessage("Germany", 80, 20));
console.log(getShippingMessage("Sweden", 100, 20));

function makeTransaction(quantity, pricePerDroid, customerCredits) {
    const totalPrice = quantity * pricePerDroid;
    if (totalPrice > customerCredits) {
        return "Insufficient funds!";
    }
    return `You ordered ${quantity} droids worth ${totalPrice} credits!`;
}

console.log("=== ЗАВДАННЯ 5 ===");
console.log(makeTransaction(5, 3000, 23000));
console.log(makeTransaction(3, 1000, 15000));
console.log(makeTransaction(10, 5000, 8000));

function makeArray(firstArray, secondArray, maxLength) {
    const combinedArray = firstArray.concat(secondArray);
    if (combinedArray.length > maxLength) {
        return combinedArray.slice(0, maxLength);
    }
    return combinedArray;
}

console.log("=== ЗАВДАННЯ 6 ===");
console.log(makeArray(["Mango", "Poly"], ["Ajax", "Chelsea"], 3));
console.log(makeArray(["Mango", "Poly", "Houston"], ["Ajax", "Chelsea"], 4));
console.log(makeArray(["Earth", "Jupiter"], ["Neptune", "Uranus"], 4));

function generateRandomVector(size, min = 1, max = 15) {
    const arr = [];
    for (let i = 0; i < size; i++) {
        arr.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    return arr;
}

function findMinCommonElement(vec1, vec2) {
    const common = vec1.filter((item) => vec2.includes(item));
    if (common.length === 0) {
        return null;
    }
    return Math.min(...common);
}

function bubbleSortAscending(arr) {
    const sorted = [...arr];
    const n = sorted.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
            if (sorted[j] > sorted[j + 1]) {
                const temp = sorted[j];
                sorted[j] = sorted[j + 1];
                sorted[j + 1] = temp;
            }
        }
    }
    return sorted;
}

function runTask7() {
    console.log("=== ЗАВДАННЯ 7 (Варіант 8) ===");
    const len1 = Number(prompt("Завдання 7. Введіть кількість елементів першого масиву:", "8")) || 8;
    const len2 = Number(prompt("Завдання 7. Введіть кількість елементів другого масиву:", "8")) || 8;

    const vectorA = generateRandomVector(len1, 1, 15);
    const vectorB = generateRandomVector(len2, 1, 15);

    console.log("Перший вхідний масив A:", vectorA);
    console.log("Другий вхідний масив B:", vectorB);

    const minCommon = findMinCommonElement(vectorA, vectorB);
    if (minCommon !== null) {
        console.log(`Найменший спільний елемент векторів A і B: ${minCommon}`);
    } else {
        console.log("Спільних елементів у векторах A і B не знайдено.");
    }

    const sortedVectorA = bubbleSortAscending(vectorA);
    console.log("Масив A після сортування методом бульбашки за зростанням:", sortedVectorA);
}

function runTask8() {
    console.log("=== ЗАВДАННЯ 8 ===");
    const rows = 3;
    const cols = 4;
    const matrix = [];

    for (let r = 0; r < rows; r++) {
        const row = [];
        for (let c = 0; c < cols; c++) {
            row.push(Math.floor(Math.random() * 101) - 50); // від -50 до 50
        }
        matrix.push(row);
    }

    console.log("Початковий двовимірний масив:", JSON.parse(JSON.stringify(matrix)));

    const firstElement = matrix[0][0];
    const lastRow = matrix[matrix.length - 1];
    const lastElement = lastRow[lastRow.length - 1];

    console.log(`Перший елемент масиву: ${firstElement}`);
    console.log(`Останній елемент масиву: ${lastElement}`);

    // Вставити 25 після другого елемента першого рядка двовимірного масиву
    matrix[0].splice(2, 0, 25);

    console.log("Оновлений двовимірний масив (після вставки 25 після другого елемента):", matrix);
}

runTask8();

document.addEventListener("DOMContentLoaded", () => {
    const btnTask1 = document.getElementById("btnTask1");
    const btnTask2 = document.getElementById("btnTask2");
    const btnTask3 = document.getElementById("btnTask3");
    const btnTask7 = document.getElementById("btnTask7");
    const btnTask8 = document.getElementById("btnTask8");

    if (btnTask1) btnTask1.addEventListener("click", runTask1);
    if (btnTask2) btnTask2.addEventListener("click", runTask2);
    if (btnTask3) btnTask3.addEventListener("click", runTask3);
    if (btnTask7) btnTask7.addEventListener("click", runTask7);
    if (btnTask8) btnTask8.addEventListener("click", runTask8);

    const liveClockEl = document.getElementById("liveClock");
    const liveDateEl = document.getElementById("liveDate");
    const alarmDateInput = document.getElementById("alarmDate");
    const alarmTimeInput = document.getElementById("alarmTime");
    const alarmLabelInput = document.getElementById("alarmLabel");
    const toggleAlarmBtn = document.getElementById("toggleAlarmBtn");
    const alarmStatusEl = document.getElementById("alarmStatus");
    const alarmAlertBox = document.getElementById("alarmAlertBox");
    const alarmAlertText = document.getElementById("alarmAlertText");
    const dismissAlarmBtn = document.getElementById("dismissAlarmBtn");

    let isAlarmEnabled = false;
    let isAlarmTriggered = false;

    const initNow = new Date();
    const yyyy = initNow.getFullYear();
    const mm = String(initNow.getMonth() + 1).padStart(2, "0");
    const dd = String(initNow.getDate()).padStart(2, "0");
    alarmDateInput.value = `${yyyy}-${mm}-${dd}`;

    const nextMin = new Date(initNow.getTime() + 60000);
    const hh = String(nextMin.getHours()).padStart(2, "0");
    const min = String(nextMin.getMinutes()).padStart(2, "0");
    alarmTimeInput.value = `${hh}:${min}:00`;

    function updateClockAndCheckAlarm() {
        const now = new Date();
        const curDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
        const curTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

        liveClockEl.textContent = curTime;
        liveDateEl.textContent = `Поточна дата: ${curDate}`;

        if (isAlarmEnabled && !isAlarmTriggered) {
            const targetDate = alarmDateInput.value;
            let targetTime = alarmTimeInput.value;
            if (targetTime.length === 5) {
                targetTime += ":00";
            }

            if (curDate === targetDate && curTime === targetTime) {
                isAlarmTriggered = true;
                const msg = alarmLabelInput.value.trim() || "Будильник спрацював!";
                alarmAlertText.textContent = `${msg} (${curDate} ${curTime})`;
                alarmAlertBox.hidden = false;
                console.log(`%c[БУДИЛЬНИК] ${msg} (${curDate} ${curTime})`, "color: #ef4444; font-weight: bold;");
                alert(`БУДИЛЬНИК!\n${msg}`);
            }
        }
    }

    toggleAlarmBtn.addEventListener("click", () => {
        if (!alarmDateInput.value || !alarmTimeInput.value) {
            alert("Будь ласка, виберіть дату та час для будильника!");
            return;
        }

        isAlarmEnabled = !isAlarmEnabled;
        isAlarmTriggered = false;
        alarmAlertBox.hidden = true;

        if (isAlarmEnabled) {
            toggleAlarmBtn.textContent = "Вимкнути будильник";
            toggleAlarmBtn.classList.remove("btn-success");
            toggleAlarmBtn.classList.add("btn-danger");
            alarmStatusEl.textContent = `Увімкнено на ${alarmDateInput.value} о ${alarmTimeInput.value}`;
            alarmStatusEl.classList.add("is-active");
            console.log(`Будильник увімкнено на ${alarmDateInput.value} ${alarmTimeInput.value}`);
        } else {
            toggleAlarmBtn.textContent = "Увімкнути будильник";
            toggleAlarmBtn.classList.remove("btn-danger");
            toggleAlarmBtn.classList.add("btn-success");
            alarmStatusEl.textContent = "Статус: Вимкнено";
            alarmStatusEl.classList.remove("is-active");
            console.log("Будильник вимкнено.");
        }
    });

    dismissAlarmBtn.addEventListener("click", () => {
        alarmAlertBox.hidden = true;
        isAlarmEnabled = false;
        isAlarmTriggered = false;
        toggleAlarmBtn.textContent = "Увімкнути будильник";
        toggleAlarmBtn.classList.remove("btn-danger");
        toggleAlarmBtn.classList.add("btn-success");
        alarmStatusEl.textContent = "Статус: Вимкнено";
        alarmStatusEl.classList.remove("is-active");
    });

    updateClockAndCheckAlarm();
    setInterval(updateClockAndCheckAlarm, 1000);
});