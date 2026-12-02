// ЛР №5. Волошин Роман, ІО-44. Номер у списку — 1, колонка №1.
// Об'єкт: 1, 9. Методи: 1, 8. Масив об'єктів: 1, 7.
// Деструктуризація: 1, 5, 10. Callback: 1, 7.
// Стрілочні функції: 1, 10. Стрілочні як колбеки: 1, 6, 9.
// Перебираючі методи: 1, 5, 8.

const lines = [];

function out(value) {
  const text = typeof value === "string" ? value : JSON.stringify(value, null, 2);
  lines.push(text);
  console.log(text);
}

function show() {
  const box = document.querySelector("#console");
  if (box) box.textContent = lines.join("\n");
}

// Об'єкт. Завдання 1. Створення об'єкта студента.
// Об'єкт student: firstName, lastName, age, specialty, course. Вивести в консоль.
function objectTask1() {
  const student = {
    firstName: "Роман",
    lastName: "Волошин",
    age: 20,
    specialty: "Інженерія програмного забезпечення",
    course: 3,
  };
  out(student);
}

// Об'єкт. Завдання 9. Вкладені об'єкти.
// user містить address: місто, вулиця, будинок, індекс. Вивести місто і вулицю.
function objectTask9() {
  const user = {
    firstName: "Роман",
    lastName: "Волошин",
    age: 20,
    address: {
      city: "Київ",
      street: "Борщагівська",
      house: "146",
      postalCode: "03056",
    },
  };
  out(`${user.address.city}, ${user.address.street}`);
}

// Методи об'єкта. Завдання 1. Object.keys().
function methodTask1() {
  const student = {
    name: "Роман Волошин",
    age: 20,
    specialty: "ІПЗ",
    course: 3,
    group: "ІО-44",
  };
  out(Object.keys(student));
}

// Методи об'єкта. Завдання 8. Поверхнева копія через Object.assign().
function methodTask8() {
  const product = { name: "Дискретна математика", price: 0, category: "підручник" };
  const copy = Object.assign({}, product);
  copy.price = 120;
  out(`оригінал: ${product.price}, копія: ${copy.price}`);
}

// Масив об'єктів. Завдання 1. Три студенти.
function arrayTask1() {
  const students = [
    { id: 1, name: "Роман", age: 20, group: "ІО-44" },
    { id: 2, name: "Олег", age: 21, group: "ІО-44" },
    { id: 3, name: "Марія", age: 19, group: "ІО-44" },
  ];
  out(students);
}

// Масив об'єктів. Завдання 7. Видалити товар за id через splice.
function arrayTask7() {
  const products = [
    { id: 11, name: "Бондаренко", price: 0 },
    { id: 12, name: "Таненбаум", price: 0 },
    { id: 13, name: "Коннолі", price: 0 },
  ];
  const id = 12;
  let index = -1;
  for (let i = 0; i < products.length; i += 1) {
    if (products[i].id === id) index = i;
  }
  if (index !== -1) products.splice(index, 1);
  out(products);
}

// Деструктуризація. Завдання 1.
function destructureTask1() {
  const student = { name: "Роман", age: 20, group: "ІО-44", course: 3 };
  const { name, age, group, course } = student;
  out(`${name}, ${age}, ${group}, ${course}`);
}

// Деструктуризація. Завдання 5. Rest.
function destructureTask5() {
  const student = {
    name: "Роман",
    age: 20,
    group: "ІО-44",
    email: "voloshyn.roman_io44@edu.kpi.ua",
    phone: "",
    course: 3,
  };
  const { name, group, ...rest } = student;
  out(name);
  out(group);
  out(rest);
}

// Деструктуризація. Завдання 10. Відповідь сервера.
function destructureTask10() {
  const response = {
    status: 200,
    data: {
      user: {
        name: "Роман",
        email: "voloshyn.roman_io44@edu.kpi.ua",
        address: { city: "Київ" },
      },
    },
  };
  const {
    status,
    data: {
      user: { name: userName, email, address: { city } },
    },
  } = response;
  out(`${status}: ${userName}, ${email}, ${city}`);
}

// Callback. Завдання 1. Функція як аргумент.
function processValue(value, callback) {
  callback(value);
}

function callbackTask1() {
  function double(number) {
    out(number * 2);
  }
  processValue(21, double);
}

// Callback. Завдання 7. Повідомлення через 3 секунди.
function showMessage(text, callback) {
  setTimeout(() => callback(text), 3000);
}

function callbackTask7() {
  out("повідомлення з’явиться за 3 секунди");
  show();
  showMessage("JavaScript — цікаво", (text) => {
    out(text);
    show();
  });
}

// Стрілочні функції. Завдання 1.
function arrowTask1() {
  function greeting(name) {
    return `Вітаю, ${name}`;
  }
  const greetingArrow = (name) => `Вітаю, ${name}`;
  out(greeting("Роман"));
  out(greetingArrow("Роман"));
}

// Стрілочні функції. Завдання 10. this.
function arrowTask10() {
  const car = {
    brand: "Skoda",
    getInfo() {
      return this.brand;
    },
  };
  const showBrand = (brand) => `Марка: ${brand}`;
  out(car.getInfo());
  out(showBrand(car.brand));
  out("Стрілочна функція не має власного this і бере марку з параметра.");
}

// Стрілочні як колбеки. Завдання 1.
function processNumber(number, callback) {
  return callback(number);
}

function arrowCallbackTask1() {
  out(processNumber(6, (number) => number * 5));
}

// Стрілочні як колбеки. Завдання 9. Promise.
function arrowCallbackTask9() {
  const loaded = new Promise((resolve) => {
    resolve("Дані успішно завантажено");
  });
  loaded
    .then((message) => {
      out(message);
      show();
    })
    .catch((error) => {
      out(error.message);
      show();
    });
}

// Перебираючі методи. Завдання 1. forEach.
function iterateTask1() {
  const students = [
    { name: "Роман", age: 20, group: "ІО-44" },
    { name: "Олег", age: 21, group: "ІО-44" },
    { name: "Марія", age: 19, group: "ІО-44" },
  ];
  students.forEach((student) => out(`${student.name}, ${student.age}, ${student.group}`));
}

// Перебираючі методи. Завдання 5. findIndex.
function iterateTask5() {
  const products = [
    { id: 11, name: "Бондаренко", price: 0 },
    { id: 12, name: "Таненбаум", price: 0 },
  ];
  const index = products.findIndex((product) => product.id === 12);
  out(index === -1 ? "товар не знайдено" : `індекс: ${index}`);
}

// Перебираючі методи. Завдання 8. reduce.
function iterateTask8() {
  const products = [
    { name: "Бондаренко", price: 180, quantity: 1 },
    { name: "Таненбаум", price: 420, quantity: 2 },
  ];
  const total = products.reduce((sum, product) => sum + product.price * product.quantity, 0);
  out(`Загальна вартість: ${total}`);
}

const lesson5 = {
  "o1": objectTask1,
  "o9": objectTask9,
  "m1": methodTask1,
  "m8": methodTask8,
  "a1": arrayTask1,
  "a7": arrayTask7,
  "d1": destructureTask1,
  "d5": destructureTask5,
  "d10": destructureTask10,
  "c1": callbackTask1,
  "c7": callbackTask7,
  "f1": arrowTask1,
  "f10": arrowTask10,
  "k1": arrowCallbackTask1,
  "k9": arrowCallbackTask9,
  "i1": iterateTask1,
  "i5": iterateTask5,
  "i8": iterateTask8,
};

if (typeof document !== "undefined") {
  document.querySelectorAll("[data-lesson5]").forEach((button) => {
    button.addEventListener("click", () => {
      lines.length = 0;
      lesson5[button.dataset.lesson5]();
      show();
    });
  });

  // Стрілочні як колбеки. Завдання 6. Поле введення.
  const field = document.querySelector("#live-input");
  const mirror = document.querySelector("#live-output");
  if (field && mirror) {
    field.addEventListener("input", () => {
      mirror.textContent = field.value;
    });
  }
}
