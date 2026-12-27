// Переключатель языка. Английский берётся из HTML, русский из атрибутов data-ru
const button = document.getElementById("lang");
const items = document.querySelectorAll("[data-ru]");

// Запоминаем английский текст, чтобы можно было вернуться
items.forEach((item) => (item.dataset.en = item.innerHTML));

const titles = {
  en: "Timur — Telegram bots in Python",
  ru: "Тимур — Telegram-боты на Python",
};

// Пример переписки: кнопки "как часто" работают как в боте
const demo = { kind: "daily", days: [], done: false, warn: false };

const words = {
  en: {
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    done: "✅ Done",
    choose: "Tap the days, then Done.",
    empty: "Choose at least one day.",
    once: "Got it. I'll remind you tomorrow at 09:00",
    daily: "Got it. 🔁 every day at 09:00",
    some: (list) => `Got it. 🔁 ${list} at 09:00`,
    reminder: "Reminder: take vitamins",
    onceNext: "That's it, no repeats.",
    dailyNext: "Next one: tomorrow at 09:00",
    daysNext: (day) => `Next one: ${day} at 09:00`,
  },
  ru: {
    days: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
    done: "✅ Готово",
    choose: "Отметь дни и нажми «Готово».",
    empty: "Выбери хотя бы один день.",
    once: "Запомнил. Напомню завтра в 09:00",
    daily: "Запомнил. 🔁 каждый день в 09:00",
    some: (list) => `Запомнил. 🔁 ${list} в 09:00`,
    reminder: "Напоминаю: выпить витамины",
    onceNext: "И всё, без повторов.",
    dailyNext: "Следующее: завтра в 09:00",
    daysNext: (day) => `Следующее: ${day} в 09:00`,
  },
};

const kinds = document.querySelectorAll("#kinds button");
const daysBox = document.getElementById("days");
const saved = document.getElementById("saved");
const reminder = document.getElementById("reminder");
const next = document.getElementById("next");

// Семь кнопок дней и "Готово"
const dayButtons = [0, 1, 2, 3, 4, 5, 6].map((day) => {
  const element = document.createElement("button");
  element.type = "button";
  element.addEventListener("click", () => {
    // Нажали день: ставим или снимаем галочку
    demo.days = demo.days.includes(day) ? demo.days.filter((d) => d !== day) : [...demo.days, day].sort();
    demo.done = false;
    demo.warn = false;
    render();
  });
  return element;
});
const doneButton = document.createElement("button");
doneButton.type = "button";
doneButton.addEventListener("click", () => {
  demo.done = demo.days.length > 0;
  demo.warn = !demo.done;
  render();
});
const hint = document.createElement("p");
hint.className = "note";
daysBox.append(hint, ...dayButtons, doneButton);

// Рисует пример заново по тому, что выбрано
function render() {
  const text = words[document.documentElement.lang];
  kinds.forEach((element) => {
    const picked = element.dataset.kind === demo.kind;
    element.classList.toggle("picked", picked);
    element.setAttribute("aria-pressed", picked);
  });

  daysBox.hidden = demo.kind !== "days";
  hint.textContent = demo.warn ? text.empty : text.choose;
  dayButtons.forEach((element, day) => {
    const picked = demo.days.includes(day);
    element.textContent = (picked ? "✅ " : "") + text.days[day];
    element.classList.toggle("picked", picked);
    element.setAttribute("aria-pressed", picked);
  });
  doneButton.textContent = text.done;

  // Пока дни не подтверждены, ответа ещё нет
  const ready = demo.kind !== "days" || demo.done;
  saved.hidden = reminder.hidden = next.hidden = !ready;
  if (!ready) return;

  reminder.textContent = text.reminder;
  if (demo.kind === "once") {
    saved.textContent = text.once;
    next.textContent = text.onceNext;
  } else if (demo.kind === "daily" || demo.days.length === 7) {
    saved.textContent = text.daily;
    next.textContent = text.dailyNext;
  } else {
    const names = demo.days.map((day) => text.days[day]);
    saved.textContent = text.some(names.join(", "));
    next.textContent = text.daysNext(names[0]);
  }
}

kinds.forEach((element) =>
  element.addEventListener("click", () => {
    Object.assign(demo, { kind: element.dataset.kind, days: [], done: false, warn: false });
    render();
  })
);

function setLanguage(lang) {
  items.forEach((item) => (item.innerHTML = item.dataset[lang]));
  document.documentElement.lang = lang;
  document.title = titles[lang];
  // На кнопке написан язык, на который она переключит
  button.textContent = lang === "en" ? "RU" : "EN";
  button.lang = lang === "en" ? "ru" : "en";
  button.setAttribute("aria-label", lang === "en" ? "Переключить на русский" : "Switch to English");
  render();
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
