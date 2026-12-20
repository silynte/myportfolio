const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
form.addEventListener("submit", event => {
  event.preventDefault();
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  if (!name || !message || !email.includes("@")) {
    status.textContent = "Проверьте заполнение полей и укажите корректный Email с символом @.";
    return;
  }
  const subject = encodeURIComponent("Сообщение с сайта-портфолио");
  const body = encodeURIComponent(`Имя: ${name}\nEmail: ${email}\n\n${message}`);
  status.textContent = "Открываю почтовое приложение. Отправьте подготовленное письмо.";
  window.location.href = `mailto:aminminkin@mail.ru?subject=${subject}&body=${body}`;
});

// QR-коды добавлены как готовые изображения в разделе «Быстрая связь».
