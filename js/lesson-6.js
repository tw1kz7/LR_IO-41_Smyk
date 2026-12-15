/* ============================================================================
   ЛАБОРАТОРНА РОБОТА №6 — Варіанти для парних номерів (№18): 2, 4, 6, 7, 8, 9, 10
   ============================================================================ */

/* ----------------------------------------------------------------------------
   ЗАВДАННЯ 2 (Парні номери за списком групи)
   Після натискання кнопки "SWAP ME" здійснюється обмін вмістом між двома інпутами.
   ---------------------------------------------------------------------------- */
const swapBtn = document.getElementById("swapBtn");
const swapInput1 = document.getElementById("swapInput1");
const swapInput2 = document.getElementById("swapInput2");

if (swapBtn && swapInput1 && swapInput2) {
    swapBtn.addEventListener("click", () => {
        const tempValue = swapInput1.value;
        swapInput1.value = swapInput2.value;
        swapInput2.value = tempValue;
    });
}

/* ----------------------------------------------------------------------------
   ЗАВДАННЯ 4 (Парні номери за списком групи)
   Кнопка "Зменшити" робить квадрат меншим на 15 пікселів.
   Кнопка "Збільшити" робить квадрат більшим на 15 пікселів.
   ---------------------------------------------------------------------------- */
const sizeBox = document.getElementById("sizeBox");
const decreaseBtn = document.getElementById("decreaseBtn");
const increaseBtn = document.getElementById("increaseBtn");
let boxSize = 100;

if (sizeBox && decreaseBtn && increaseBtn) {
    decreaseBtn.addEventListener("click", () => {
        boxSize = Math.max(15, boxSize - 15);
        sizeBox.style.width = `${boxSize}px`;
        sizeBox.style.height = `${boxSize}px`;
    });

    increaseBtn.addEventListener("click", () => {
        boxSize += 15;
        sizeBox.style.width = `${boxSize}px`;
        sizeBox.style.height = `${boxSize}px`;
    });
}

/* ----------------------------------------------------------------------------
   ЗАВДАННЯ 6 (Парні номери за списком групи)
   Натиснувши кнопку "Подвоїти", збільшити значення у кожному елементі списку у 2 рази.
   ---------------------------------------------------------------------------- */
const doubleBtn = document.getElementById("doubleBtn");
const doubleListItems = document.querySelectorAll("#doubleList li");

if (doubleBtn && doubleListItems.length > 0) {
    doubleBtn.addEventListener("click", () => {
        doubleListItems.forEach((item) => {
            const currentVal = Number(item.textContent);
            item.textContent = String(currentVal * 2);
        });
    });
}

/* ----------------------------------------------------------------------------
   ЗАВДАННЯ 7 (Усі номери за списком групи)
   1. Порахувати і вивести в консоль кількість категорій в ul#categories (li.item).
   2. Для кожного елемента li.item вивести заголовок (h2) та кількість вкладених <li>.
   ---------------------------------------------------------------------------- */
const categoryItems = document.querySelectorAll("#categories .item");
console.log(`Number of categories: ${categoryItems.length}`);

categoryItems.forEach((item) => {
    const title = item.querySelector("h2").textContent;
    const elementsCount = item.querySelectorAll("ul li").length;
    console.log(`Category: ${title}`);
    console.log(`Elements: ${elementsCount}`);
});

/* ----------------------------------------------------------------------------
   ЗАВДАННЯ 8 (Усі номери за списком групи)
   Керування формою form.login-form за подією submit:
   - заборона перезавантаження сторінки;
   - перевірка незаповнених полів через alert('All form fields must be filled in');
   - збір даних через form.elements, очищення пробілів trim(), вивід у console і reset().
   ---------------------------------------------------------------------------- */
const loginForm = document.querySelector(".login-form");

if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const { email, password } = event.currentTarget.elements;
        const emailValue = email.value.trim();
        const passwordValue = password.value.trim();

        if (emailValue === "" || passwordValue === "") {
            alert("All form fields must be filled in");
            return;
        }

        const formData = {
            email: emailValue,
            password: passwordValue
        };

        console.log("Login form submitted:", formData);
        event.currentTarget.reset();
    });
}

/* ----------------------------------------------------------------------------
   ЗАВДАННЯ 9 (Усі номери за списком групи)
   Зміна кольору фону елемента <body> через інлайн-стиль по кліку на button.change-color
   і запис значення кольору у span.color.
   ---------------------------------------------------------------------------- */
function getRandomHexColor() {
    return `#${Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, 0)}`;
}

const changeColorBtn = document.querySelector(".change-color");
const colorSpan = document.querySelector(".color");

if (changeColorBtn && colorSpan) {
    changeColorBtn.addEventListener("click", () => {
        const randomColor = getRandomHexColor();
        document.body.style.backgroundColor = randomColor;
        colorSpan.textContent = randomColor;
    });
}

/* ----------------------------------------------------------------------------
   ЗАВДАННЯ 10 (Усі номери за списком групи)
   Створення та очищення колекції елементів у div#boxes (1..100).
   Перший елемент 30px x 30px, кожен наступний на 10px більший.
   ---------------------------------------------------------------------------- */
const controlsInput = document.querySelector("#controls input");
const createBtn = document.querySelector("[data-create]");
const destroyBtn = document.querySelector("[data-destroy]");
const boxesContainer = document.getElementById("boxes");

function createBoxes(amount) {
    const fragmentElements = [];
    let size = 30;

    for (let i = 0; i < amount; i += 1) {
        const box = document.createElement("div");
        box.style.width = `${size}px`;
        box.style.height = `${size}px`;
        box.style.backgroundColor = getRandomHexColor();
        box.style.borderRadius = "4px";
        fragmentElements.push(box);
        size += 10;
    }

    boxesContainer.append(...fragmentElements);
}

function destroyBoxes() {
    boxesContainer.innerHTML = "";
}

if (createBtn && destroyBtn && controlsInput && boxesContainer) {
    createBtn.addEventListener("click", () => {
        const amount = Number(controlsInput.value);
        if (!Number.isInteger(amount) || amount < 1 || amount > 100) {
            alert("Введіть ціле число від 1 до 100!");
            return;
        }
        destroyBoxes();
        createBoxes(amount);
        controlsInput.value = "";
    });

    destroyBtn.addEventListener("click", () => {
        destroyBoxes();
    });
}