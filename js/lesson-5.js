/* ============================================================================
   ЛАБОРАТОРНА РОБОТА №5 — ВАРІАНТ №8 (Студент №18 у списку групи ІО-41)
   ============================================================================ */

/* ----------------------------------------------------------------------------
   1.1. ПІДТЕМА «ОБ'ЄКТ» (Варіант 8: Завдання 4, 8)
   ---------------------------------------------------------------------------- */

/* Завдання 4 (а). Визначення кількості властивостей:
   Створіть об'єкт book, який містить щонайменше шість властивостей.
   Використовуючи метод Object.keys(), визначте кількість властивостей об'єкта
   та виведіть результат у консоль. */
console.log("=== 1.1. ОБ'ЄКТ (Варіант 8: Завдання 4, 8) ===");

const book = {
    title: "Quantum Computing: An Applied Approach",
    author: "Jack D. Hidary",
    year: 2021,
    genre: "Computer Science",
    pages: 382,
    language: "English"
};

const propertiesCount = Object.keys(book).length;
console.log("Завдання 4(а) — Об'єкт book:", book);
console.log("Кількість властивостей об'єкта book:", propertiesCount);

/* Завдання 4 (б). Доступ до властивостей об'єкта:
   Створіть об'єкт user із властивостями name, email, phone, city.
   Отримайте значення кожної властивості двома способами: через крапку та квадратні дужки. */
const userObj = {
    name: "Михайло Смик",
    email: "smykmsha@gmail.com",
    phone: "+380991234567",
    city: "Київ"
};

console.log("Завдання 4(б) — Доступ через крапку:", userObj.name, userObj.email, userObj.phone, userObj.city);
console.log("Завдання 4(б) — Доступ через квадратні дужки:", userObj["name"], userObj["email"], userObj["phone"], userObj["city"]);

/* Завдання 8. Динамічний доступ до властивостей:
   Створіть об'єкт employee із властивостями name, position, salary.
   Створіть змінну propertyName, значенням якої буде назва однієї з властивостей об'єкта.
   Отримайте значення відповідної властивості, використовуючи квадратні дужки. */
const employee = {
    name: "Олександр Коваленко",
    position: "Frontend Developer",
    salary: 45000
};

const propertyName = "position";
console.log(`Завдання 8 — Динамічний доступ (${propertyName}):`, employee[propertyName]);


/* ----------------------------------------------------------------------------
   1.2. ПІДТЕМА «МЕТОДИ ОБ'ЄКТА» (Варіант 8: Завдання 3, 8)
   ---------------------------------------------------------------------------- */
console.log("=== 1.2. МЕТОДИ ОБ'ЄКТА (Варіант 8: Завдання 3, 8) ===");

/* Завдання 3. Отримання пар «ключ-значення»:
   Створіть об'єкт car із властивостями brand, model, year, color.
   За допомогою методу Object.entries() отримайте масив пар «ключ-значення».
   Виведіть результат у консоль. */
const car = {
    brand: "Tesla",
    model: "Model 3",
    year: 2024,
    color: "Midnight Silver"
};

const carEntries = Object.entries(car);
console.log("Завдання 3 — Масив пар Object.entries(car):", carEntries);

/* Завдання 8. Створення копії об'єкта:
   Створіть об'єкт product із властивостями name, price, category.
   Створіть його поверхневу копію за допомогою Object.assign().
   Змініть значення властивості price у копії. Перевірте, чи змінився початковий об'єкт. */
const product = {
    name: "Quantum Form Pro License",
    price: 2500,
    category: "Software"
};

const productCopy = Object.assign({}, product);
productCopy.price = 3200;

console.log("Завдання 8 — Початковий об'єкт product:", product);
console.log("Завдання 8 — Копія productCopy зі зміненою ціною:", productCopy);


/* ----------------------------------------------------------------------------
   1.3. ПІДТЕМА «МАСИВ ОБ'ЄКТІВ» (Варіант 8: Завдання 5, 8)
   ---------------------------------------------------------------------------- */
console.log("=== 1.3. МАСИВ ОБ'ЄКТІВ (Варіант 8: Завдання 5, 8) ===");

/* Завдання 5. Видалення об'єкта з масиву:
   Створіть масив об'єктів employees, кожен із яких містить id, name та position.
   Видаліть останній елемент масиву за допомогою методу pop().
   Виведіть масив до та після видалення. */
const employees = [
    { id: 1, name: "Ірина Мельник", position: "UI/UX Designer" },
    { id: 2, name: "Дмитро Бондар", position: "Backend Engineer" },
    { id: 3, name: "Олег Ткаченко", position: "QA Engineer" }
];

console.log("Завдання 5 — Масив employees до видалення:", JSON.parse(JSON.stringify(employees)));
const removedEmployee = employees.pop();
console.log("Видалений останній елемент:", removedEmployee);
console.log("Завдання 5 — Масив employees після pop():", employees);

/* Завдання 8. Обчислення загальної вартості товарів:
   Створіть масив об'єктів products, у якому кожен товар має властивості name, price та quantity.
   Використовуючи цикл for...of, обчисліть загальну вартість усіх товарів на складі
   з урахуванням їхньої кількості. */
const warehouseProducts = [
    { name: "Ноутбук", price: 32000, quantity: 4 },
    { name: "Монітор 27\"", price: 11500, quantity: 6 },
    { name: "Механічна клавіатура", price: 3400, quantity: 10 }
];

let totalWarehouseCost = 0;
for (const item of warehouseProducts) {
    totalWarehouseCost += item.price * item.quantity;
}
console.log("Завдання 8 — Загальна вартість товарів на складі (for...of):", totalWarehouseCost, "грн");


/* ----------------------------------------------------------------------------
   1.4. ПІДТЕМА «ДЕСТРУКТУРИЗАЦІЯ ОБ'ЄКТІВ» (Варіант 8: Завдання 1, 8, 10)
   ---------------------------------------------------------------------------- */
console.log("=== 1.4. ДЕСТРУКТУРИЗАЦІЯ ОБ'ЄКТІВ (Варіант 8: Завдання 1, 8, 10) ===");

/* Завдання 1. Базова деструктуризація об'єкта:
   Створіть об'єкт student із властивостями name, age, group, course.
   Використовуючи деструктуризацію, створіть окремі змінні для отримання значень
   цих властивостей. Виведіть змінні в консоль. */
const studentObj = {
    name: "Михайло",
    age: 19,
    group: "ІО-41",
    course: 2
};

const { name, age, group, course } = studentObj;
console.log("Завдання 1 — Деструктуризовані змінні:", { name, age, group, course });

/* Завдання 8. Деструктуризація зі значеннями за замовчуванням у функції:
   Створіть функцію createUser(), яка приймає об'єкт із властивостями name, email, role.
   Використайте деструктуризацію параметрів функції. Для властивості role задайте значення
   за замовчуванням "user". Перевірте роботу функції з об'єктом, який не містить властивості role. */
function createUser({ name, email, role = "user" }) {
    return { name, email, role };
}

console.log("Завдання 8 — Без role:", createUser({ name: "Анна", email: "anna@kpi.ua" }));
console.log("Завдання 8 — З role:", createUser({ name: "Михайло", email: "smyk@kpi.ua", role: "admin" }));

/* Завдання 10. Опрацювання об'єкта відповіді сервера:
   Створіть об'єкт response, який імітує відповідь сервера та містить вкладені дані
   користувача: data.user.name, data.user.email, data.user.address.city, а також властивість status.
   Використовуючи вкладену деструктуризацію та перейменування властивостей, отримайте
   ім'я, електронну пошту, місто та статус відповіді. */
const response = {
    status: 200,
    data: {
        user: {
            name: "Смик Михайло",
            email: "smykmsha@gmail.com",
            address: {
                city: "Київ"
            }
        }
    }
};

const {
    status: responseStatus,
    data: {
        user: {
            name: responseUserName,
            email: responseUserEmail,
            address: { city: responseUserCity }
        }
    }
} = response;

console.log("Завдання 10 — Відповідь сервера:", {
    responseStatus,
    responseUserName,
    responseUserEmail,
    responseUserCity
});


/* ----------------------------------------------------------------------------
   1.5. ПІДТЕМА «CALLBACK (ФУНКЦІЇ ЗВОРОТНОГО ВИКЛИКУ)» (Варіант 8: Завдання 1, 8)
   ---------------------------------------------------------------------------- */
console.log("=== 1.5. CALLBACK-ФУНКЦІЇ (Варіант 8: Завдання 1, 8) ===");

/* Завдання 1. Функція як аргумент іншої функції:
   Створіть функцію processValue(), яка приймає два параметри: числове значення та
   функцію зворотного виклику. Усередині processValue() передайте отримане число у
   функцію зворотного виклику. Створіть окрему функцію, яка множить число на 2,
   та передайте її як аргумент. */
function processValue(value, callback) {
    return callback(value);
}

function multiplyByTwo(num) {
    return num * 2;
}

console.log("Завдання 1 — processValue(18, multiplyByTwo):", processValue(18, multiplyByTwo));

/* Завдання 8. Отримання результату обчислення через callback:
   Створіть функцію getSquare(), яка приймає число та callback. Усередині функції
   обчисліть квадрат числа й передайте результат у callback. Створіть callback,
   який виводить отримане значення та повідомлення "Обчислення завершено". */
function getSquareWithCallback(num, callback) {
    const squared = num * num;
    callback(squared);
}

function showSquareResult(result) {
    console.log(`Завдання 8 — Результат: ${result}. Обчислення завершено`);
}

getSquareWithCallback(8, showSquareResult);


/* ----------------------------------------------------------------------------
   1.6. ПІДТЕМА «СТРІЛОЧНІ ФУНКЦІЇ» (Варіант 8: Завдання 6, 8)
   ---------------------------------------------------------------------------- */
console.log("=== 1.6. СТРІЛОЧНІ ФУНКЦІЇ (Варіант 8: Завдання 6, 8) ===");

/* Завдання 6. Створення функції без параметрів:
   Створіть стрілочну функцію showDate, яка не приймає параметрів та повертає поточну дату.
   Використайте об'єкт Date. Виведіть результат у консоль. */
const showDate = () => new Date().toLocaleString("uk-UA");
console.log("Завдання 6 — Поточна дата showDate():", showDate());

/* Завдання 8. Стрілочна функція з кількома інструкціями:
   Створіть стрілочну функцію calculateArea, яка приймає довжину та ширину прямокутника.
   Усередині функції обчисліть площу та периметр. Поверніть результати у вигляді об'єкта. */
const calculateArea = (length, width) => {
    const area = length * width;
    const perimeter = 2 * (length + width);
    return { area, perimeter };
};

console.log("Завдання 8 — Площа та периметр прямокутника (5 x 8):", calculateArea(5, 8));


/* ----------------------------------------------------------------------------
   1.7. ПІДТЕМА «СТРІЛОЧНІ ФУНКЦІЇ ЯК КОЛБЕКИ» (Варіант 8: Завдання 2, 5, 8)
   ---------------------------------------------------------------------------- */
console.log("=== 1.7. СТРІЛОЧНІ ФУНКЦІЇ ЯК КОЛБЕКИ (Варіант 8: Завдання 2, 5, 8) ===");

/* Завдання 2. Використання callback для математичних операцій:
   Створіть функцію calculate(), яка приймає два числа та функцію операції.
   Передайте у функцію стрілочні функції для виконання додавання, віднімання та множення.
   Перевірте роботу кожної операції. */
const calculate = (a, b, operation) => operation(a, b);

console.log("Завдання 2 — Додавання (18 + 8):", calculate(18, 8, (x, y) => x + y));
console.log("Завдання 2 — Віднімання (18 - 8):", calculate(18, 8, (x, y) => x - y));
console.log("Завдання 2 — Множення (18 * 8):", calculate(18, 8, (x, y) => x * y));

/* Завдання 5. Обробка натискання кнопки:
   Створіть HTML-сторінку з кнопкою button та підключеним JavaScript-файлом.
   За допомогою addEventListener() додайте обробник події click. Для обробника
   використайте стрілочну функцію, яка виводить повідомлення на сторінці або в консолі. */
document.addEventListener("DOMContentLoaded", () => {
    const l5ClickBtn = document.getElementById("l5ClickBtn");
    const l5ClickOutput = document.getElementById("l5ClickOutput");

    if (l5ClickBtn) {
        l5ClickBtn.addEventListener("click", () => {
            const msg = `Кнопку натиснуто о ${new Date().toLocaleTimeString("uk-UA")}! (стрілочна функція-колбек)`;
            console.log("Завдання 5 (1.7) —", msg);
            if (l5ClickOutput) {
                l5ClickOutput.textContent = msg;
            }
        });
    }

    /* Завдання 8. Повторне виконання стрілочної функції:
       Використовуючи setInterval(), створіть програму, яка щосекунди виводить у консоль
       поточне значення лічильника. Callback реалізуйте за допомогою стрілочної функції.
       Після п'яти повторень зупиніть виконання через clearInterval(). */
    const l5IntervalBtn = document.getElementById("l5IntervalBtn");
    if (l5IntervalBtn) {
        l5IntervalBtn.addEventListener("click", () => {
            let counter = 0;
            console.log("Завдання 8 (1.7) — Старт таймера setInterval (5 повторень):");
            const timerId = setInterval(() => {
                counter += 1;
                console.log(`Лічильник повторень: ${counter} / 5`);
                if (counter >= 5) {
                    clearInterval(timerId);
                    console.log("Таймер зупинено через clearInterval().");
                }
            }, 1000);
        });
    }
});


/* ----------------------------------------------------------------------------
   1.8. ПІДТЕМА «ПЕРЕБИРАЮЧІ МЕТОДИ МАСИВУ» (Варіант 8: Завдання 1, 4, 8)
   ---------------------------------------------------------------------------- */
console.log("=== 1.8. ПЕРЕБИРАЮЧІ МЕТОДИ МАСИВУ (Варіант 8: Завдання 1, 4, 8) ===");

/* Завдання 1. Перебір масиву за допомогою forEach():
   Створіть масив об'єктів students, кожен із яких містить властивості name, age, group.
   Використовуючи метод forEach() та стрілочну функцію, виведіть інформацію про кожного
   студента в консоль. */
const studentsList = [
    { name: "Смик Михайло", age: 19, group: "ІО-41" },
    { name: "Коваленко Олена", age: 19, group: "ІО-41" },
    { name: "Бондаренко Артем", age: 20, group: "ІО-41" }
];

console.log("Завдання 1 — Перебір студентів через forEach():");
studentsList.forEach((student) => {
    console.log(`Студент: ${student.name}, вік: ${student.age}, група: ${student.group}`);
});

/* Завдання 4. Пошук елемента за допомогою find():
   Створіть масив об'єктів users, кожен із яких має властивості id, name, email.
   За допомогою методу find() знайдіть користувача з указаним id.
   Виведіть знайдений об'єкт або повідомлення, якщо користувача не знайдено. */
const usersArray = [
    { id: 101, name: "Олена", email: "olena@example.com" },
    { id: 108, name: "Михайло", email: "smykmsha@gmail.com" },
    { id: 115, name: "Андрій", email: "andriy@example.com" }
];

const targetId = 108;
const foundUser = usersArray.find((user) => user.id === targetId);
console.log(
    `Завдання 4 — Пошук користувача з id=${targetId} через find():`,
    foundUser ? foundUser : "Користувача не знайдено"
);

/* Завдання 8. Обчислення суми за допомогою reduce():
   Створіть масив об'єктів products, кожен із яких містить властивості name, price, quantity.
   Використовуючи метод reduce(), обчисліть загальну вартість усіх товарів на складі.
   Результат виведіть у консоль. */
const storeProducts = [
    { name: "Процесор Ryzen 7", price: 12500, quantity: 3 },
    { name: "Відеокарта RTX 4070", price: 26000, quantity: 2 },
    { name: "SSD NVMe 1TB", price: 3200, quantity: 5 }
];

const totalStoreSum = storeProducts.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
);
console.log("Завдання 8 — Загальна вартість товарів через reduce():", totalStoreSum, "грн");