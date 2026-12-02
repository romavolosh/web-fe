const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

const requestForm = document.querySelector("#request-form");
const requestNote = document.querySelector("#request-note");

if (requestForm && requestNote) {
  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(requestForm);
    const entry = {
      name: data.get("name"),
      group: data.get("group"),
      book: data.get("book"),
      until: data.get("until"),
      comment: data.get("comment"),
    };
    const saved = JSON.parse(localStorage.getItem("polytsia-requests") || "[]");
    saved.push(entry);
    localStorage.setItem("polytsia-requests", JSON.stringify(saved));
    requestNote.textContent = `Заявку на «${entry.book}» записано. Власник побачить її на полиці.`;
    requestForm.reset();
  });
}

const loginDialog = document.querySelector("#login-dialog");
const openLogin = document.querySelector("#open-login");
const loginForm = document.querySelector("#login-form");
const loginNote = document.querySelector("#login-note");

if (openLogin && loginDialog) {
  openLogin.addEventListener("click", () => loginDialog.showModal());
}

if (loginForm && loginNote) {
  loginForm.addEventListener("submit", (event) => {
    const data = new FormData(loginForm);
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk || password.length < 6) {
      event.preventDefault();
      loginNote.textContent = "Потрібна пошта з символом @ і пароль від 6 символів.";
      return;
    }
    loginNote.textContent = "";
    sessionStorage.setItem("polytsia-user", email);
  });
}
