// Переключатель языка. Английский берётся из HTML, русский из атрибутов data-ru
const button = document.getElementById("lang");
const items = document.querySelectorAll("[data-ru]");

// Запоминаем английский текст, чтобы можно было вернуться
items.forEach((item) => (item.dataset.en = item.innerHTML));

const titles = {
  en: "Timur — Telegram bots in Python",
  ru: "Тимур — Telegram-боты на Python",
};

function setLanguage(lang) {
  items.forEach((item) => (item.innerHTML = item.dataset[lang]));
  document.documentElement.lang = lang;
  document.title = titles[lang];
  // На кнопке написан язык, на который она переключит
  button.textContent = lang === "en" ? "RU" : "EN";
  button.lang = lang === "en" ? "ru" : "en";
  button.setAttribute("aria-label", lang === "en" ? "Переключить на русский" : "Switch to English");
}

button.addEventListener("click", () => {
  const next = document.documentElement.lang === "en" ? "ru" : "en";
  setLanguage(next);
  // Браузер запомнит выбор до следующего визита
  try {
    localStorage.setItem("lang", next);
  } catch {}
});

// По умолчанию английский. Русский только если посетитель сам его выбирал
try {
  if (localStorage.getItem("lang") === "ru") setLanguage("ru");
} catch {}
