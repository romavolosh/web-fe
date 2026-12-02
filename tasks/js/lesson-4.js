// ЛР №4. Волошин Роман, ІО-44.
// Номер у списку групи — 1, тому виконано непарну колонку.
// Для завдань 7 і 9 варіант 1 (остання цифра номера у списку).

const log = [];

function write(line) {
  log.push(String(line));
  console.log(line);
}

function ask(message, fallback) {
  if (typeof prompt !== "function") return fallback;
  const value = prompt(message);
  return value === null ? null : value;
}

// ЗАВДАННЯ 1
// Збережіть введене значення (prompt) у змінну value.
// Вивести це значення у Console шаблонним рядком.
// Перевірити: від’ємне, додатнє чи нуль. Відповідь через alert.
// Приклад: 80 → «Число додатнє».
function task1(raw) {
  const valueRaw = raw === undefined ? ask("Введіть число", "80") : raw;
  if (valueRaw === null || String(valueRaw).trim() === "") {
    alert("Скасовано");
    return;
  }
  const value = Number(String(valueRaw).trim().replace(",", "."));
  write(`Введене значення: ${value}`);
  if (Number.isNaN(value)) {
    alert("Це не число");
    return;
  }
  if (value > 0) alert("Число додатнє");
  else if (value < 0) alert("Число від’ємне");
  else alert("Число дорівнює нулю");
}

// ЗАВДАННЯ 2
// number: '1' зима, '2' весна, '3' літо, '4' осінь. Інакше — дефолт.
// Розв’язок через switch-case. Результат у консоль.
function task2(raw) {
  const number = raw === undefined ? ask("Введіть пору року числом 1–4", "2") : raw;
  let result;
  switch (String(number)) {
    case "1":
      result = "зима";
      break;
    case "2":
      result = "весна";
      break;
    case "3":
      result = "літо";
      break;
    case "4":
      result = "осінь";
      break;
    default:
      result = "невідома пора року";
  }
  write(result);
  return result;
}

// ЗАВДАННЯ 3
// Є Admin та User зі своїми паролями.
// Запитати логін, вивести його шаблонним рядком.
// Admin або User → запитати пароль. Вдало: «Hello, …».
// Порожньо або Cancel → «Cancelled». Інакше → «I don't know you».
const accounts = {
  Admin: "admin123",
  User: "user123",
};

function task3(loginRaw, passwordRaw) {
  const login = loginRaw === undefined ? ask("Логін", "Admin") : loginRaw;
  write(`Логін: ${login}`);
  if (login === null || String(login).trim() === "") {
    alert("Cancelled");
    return "Cancelled";
  }
  const name = String(login).trim();
  if (!(name in accounts)) {
    alert("I don't know you");
    return "I don't know you";
  }
  const password = passwordRaw === undefined ? ask("Пароль", accounts[name]) : passwordRaw;
  if (password === accounts[name]) {
    alert(`Hello, ${name}`);
    return `Hello, ${name}`;
  }
  alert("I don't know you");
  return "I don't know you";
}

// ЗАВДАННЯ 4
// makeTransaction(quantity, pricePerDroid) повертає
// "You ordered <quantity> droids worth <totalPrice> credits!"
function makeTransaction(quantity, pricePerDroid) {
  const totalPrice = quantity * pricePerDroid;
  return `You ordered ${quantity} droids worth ${totalPrice} credits!`;
}

function task4() {
  const message = makeTransaction(5, 300);
  write(message);
  return message;
}

// ЗАВДАННЯ 5
// checkForSpam(message): true, якщо є spam або sale у будь-якому регістрі.
function checkForSpam(message) {
  const normalized = String(message).toLowerCase();
  return normalized.includes("spam") || normalized.includes("sale");
}

function task5() {
  const samples = ["Latest SALE offer", "Hello friend", "spam folder"];
  const results = samples.map((message) => `${message} → ${checkForSpam(message)}`);
  results.forEach(write);
  return results;
}

// ЗАВДАННЯ 6
// filterArray(numbers, value) — новий масив чисел, більших за value.
function filterArray(numbers, value) {
  const picked = [];
  for (const number of numbers) {
    if (number > value) picked.push(number);
  }
  return picked;
}

function task6() {
  const result = filterArray([1, 4, 8, 3, 12], 4);
  write(result.join(", "));
  return result;
}

// ЗАВДАННЯ 7, варіант 1
// 1. Масив заданої довжини. Максимальний серед парних елементів і
//    мінімальний серед елементів з парними індексами поміняти місцями.
// 2. Сортування вставки за зростанням.
function swapEvenMaxAndEvenIndexMin(source) {
  const array = source.slice();
  let maxEven = null;
  let maxIndex = -1;
  let minEvenIndex = null;
  let minIndex = -1;
  for (let i = 0; i < array.length; i += 1) {
    if (array[i] % 2 === 0 && (maxEven === null || array[i] > maxEven)) {
      maxEven = array[i];
      maxIndex = i;
    }
    if (i % 2 === 0 && (minEvenIndex === null || array[i] < minEvenIndex)) {
      minEvenIndex = array[i];
      minIndex = i;
    }
  }
  if (maxIndex !== -1 && minIndex !== -1) {
    const temp = array[maxIndex];
    array[maxIndex] = array[minIndex];
    array[minIndex] = temp;
  }
  return array;
}

function insertionSort(source) {
  const array = source.slice();
  for (let i = 1; i < array.length; i += 1) {
    const current = array[i];
    let j = i - 1;
    while (j >= 0 && array[j] > current) {
      array[j + 1] = array[j];
      j -= 1;
    }
    array[j + 1] = current;
  }
  return array;
}

function task7(raw) {
  const length = Number(raw === undefined ? ask("Кількість елементів", "6") : raw);
  const input = Array.from({ length }, (_, index) => (index + 1) * 3 - 4);
  const swapped = swapEvenMaxAndEvenIndexMin(input);
  const sorted = insertionSort(swapped);
  write(`Вхідний: ${input.join(", ")}`);
  write(`Після обміну: ${swapped.join(", ")}`);
  write(`Після сортування: ${sorted.join(", ")}`);
  return { input, swapped, sorted };
}

// ЗАВДАННЯ 8
// Двовимірний масив додатних і від’ємних чисел.
// Окремо додатні і від’ємні. Третій додатний замінити значенням з prompt.
function task8(replacementRaw) {
  const matrix = [
    [4, -2, 7],
    [-5, 1, -8],
    [3, 9, -1],
  ];
  write("Матриця:");
  matrix.forEach((row) => write(row.join(" ")));
  const positive = [];
  const negative = [];
  matrix.flat().forEach((value) => {
    if (value > 0) positive.push(value);
    else if (value < 0) negative.push(value);
  });
  const replacement = Number(
    replacementRaw === undefined ? ask("Нове від’ємне значення", "-15") : replacementRaw,
  );
  if (positive.length >= 3) positive[2] = replacement;
  write(`Додатні: ${positive.join(", ")}`);
  write(`Від’ємні: ${negative.join(", ")}`);
  return { positive, negative };
}

// ЗАВДАННЯ 9, варіант 1
// Валідація форми: ціле, дійсне, дата DD.MM.YYYY, однакові паролі,
// обов’язкові поля з позначкою *.
function isIntegerText(value) {
  return /^-?\d+$/.test(value);
}

function isFloatText(value) {
  return /^-?\d+([.,]\d+)?$/.test(value);
}

function isDateText(value) {
  if (!/^\d{2}\.\d{2}\.\d{4}$/.test(value)) return false;
  const [day, month, year] = value.split(".").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function validateRegistration(fields) {
  const errors = [];
  if (!fields.name.trim()) errors.push("Ім’я * обов’язкове");
  if (!isIntegerText(fields.course)) errors.push("Курс має бути цілим числом");
  if (!isFloatText(fields.rating)) errors.push("Рейтинг має бути дійсним числом");
  if (!isDateText(fields.birthday)) errors.push("Дата у форматі DD.MM.YYYY");
  if (!fields.password || fields.password !== fields.passwordRepeat) {
    errors.push("Паролі не збігаються");
  }
  return errors;
}

function task9() {
  const errors = validateRegistration({
    name: "",
    course: "3",
    rating: "86.5",
    birthday: "02.12.2005",
    password: "secret",
    passwordRepeat: "secret",
  });
  write(errors.length ? errors.join("; ") : "Форма валідна");
  return errors;
}

// ЗАВДАННЯ 10
// Вікно авторизації власного застосунку — див. кнопку «Увійти» на головній сторінці.
function task10() {
  write("Вікно входу відкривається кнопкою «Увійти» на головній сторінці Полиці.");
}

const tasks = {
  1: () => task1("80"),
  2: () => task2("2"),
  3: () => task3("Admin", "admin123"),
  4: task4,
  5: task5,
  6: task6,
  7: () => task7("6"),
  8: () => task8("-15"),
  9: task9,
  10: task10,
};

function runTask(number) {
  log.length = 0;
  tasks[number]();
  const box = document.querySelector("#console");
  if (box) box.textContent = log.join("\n");
}

if (typeof document !== "undefined") {
  document.querySelectorAll("[data-task]").forEach((button) => {
    button.addEventListener("click", () => runTask(button.dataset.task));
  });
}
