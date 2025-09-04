// Подключение красивой формы к Google Form и выдача ссылки на Telegram
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('customRegForm');
  const msg = document.getElementById('regMessage');
  const tgLink = "https://t.me/+1rp6igV1tyJmNjYy";
  // Google Form entry codes:
  // Имя: entry.374658215
  // Кол-во: entry.1324785360
  // Будет/не будет: entry.1608679942 (уточни, если другой!)
  // Форма: https://docs.google.com/forms/d/e/1FAIpQLSfiErksElD_Kh-Nwa5i9UynnqneDQFgBJn_LUqDlGSbdhRNaw/formResponse

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    msg.style.display = "none";

    // Получить значения
    const name = form.querySelector('[name="name"]').value.trim();
    const guests = form.querySelector('[name="guests"]').value.trim();
    const attend = form.querySelector('[name="attend"]:checked') ? form.querySelector('[name="attend"]:checked').value : "";

    if (!name || !guests || !attend) {
      msg.style.display = "block";
      msg.style.color = "#a93b3b";
      msg.innerHTML = "Пожалуйста, заполните все поля.";
      return;
    }

    // Google Form codes (обнови entry.X если у тебя другие id)
    const data = new URLSearchParams();
    data.append("entry.374658215", name); // Имя
    data.append("entry.1324785360", guests); // Количество
    data.append("entry.1608679942", attend); // Отметка "Я смогу прийти" или "Я не смогу прийти"

    fetch("https://docs.google.com/forms/d/e/1FAIpQLSfiErksElD_Kh-Nwa5i9UynnqneDQFgBJn_LUqDlGSbdhRNaw/formResponse", {
      method: "POST",
      mode: "no-cors",
      body: data
    }).then(() => {
      form.reset();
      msg.style.display = "block";
      msg.style.color = "#38251c";
      if (attend === "Я смогу прийти") {
        msg.innerHTML = `Спасибо за регистрацию!<br>Присоединяйтесь к нашему Telegram-чату: <a href="${tgLink}" target="_blank" style="color:#6c5647;text-decoration:underline;font-weight:600;">ВСТУПИТЬ В ГРУППУ</a>`;
      } else {
        msg.innerHTML = "Спасибо, что сообщили!<br>Будем рады видеть вас в другой раз.";
      }
    }).catch(() => {
      msg.style.display = "block";
      msg.style.color = "#a93b3b";
      msg.innerHTML = "Произошла ошибка. Попробуйте позже.";
    });
  });
});