(function () {
  function init() {
    document.querySelectorAll("#consultation_form").forEach(function (form) {
      // === ищем телефон (максимально универсально)
      const phoneInput = form.querySelector(
        'input[type="tel"], input[name*="phone"], input[name*="tel"]'
      );

      const submitBtn = form.querySelector(
        'button[type="submit"], input[type="submit"]'
      );

      if (!phoneInput || !submitBtn) return;

      // не дублируем блок
      if (form.querySelector(".vf-code-group")) return;

      // === создаём блок
      const codeGroup = document.createElement("div");
      codeGroup.className = "vf-code-group";
      codeGroup.style.display = "none";

      codeGroup.innerHTML = `
        <div style="margin-top:10px;">
          <p style="font-size:12px;color:#777;margin-bottom:6px;">
            Мы позвоним вам и продиктуем код
          </p>

          <div style="display:flex;gap:8px;">
            <input type="text" name="code" maxlength="4" placeholder="Код"
              style="flex:1;padding:8px;border:1px solid #ccc;border-radius:6px;margin: 0;">

            <button type="button" class="vf-send-code btn-accent"
              style="padding:0 16px;color:#fff;border:none;cursor:pointer;max-height: 50px;">
              Получить код
            </button>
          </div>

          <div class="vf-message" style="margin-top:6px;font-size:12px;color:#d00;"></div>
        </div>
      `;

      // вставляем перед кнопкой
      submitBtn.parentNode.insertBefore(codeGroup, submitBtn);

      const codeInput = codeGroup.querySelector('input[name="code"]');
      const sendBtn = codeGroup.querySelector(".vf-send-code");
      const msgBox = codeGroup.querySelector(".vf-message");

      // === показываем блок при вводе телефона
      phoneInput.addEventListener("input", function () {
        const digits = this.value.replace(/\D+/g, "");

        if (digits.length >= 11) {
          codeGroup.style.display = "block";
        } else {
          codeGroup.style.display = "none";
          codeInput.value = "";
          msgBox.textContent = "";
        }
      });

      // === запрос звонка
      sendBtn.addEventListener("click", function () {
        const phone = phoneInput.value.trim();
        msgBox.textContent = "";

        if (!phone) {
          msgBox.textContent = "Введите номер телефона";
          return;
        }

        fetch("/verification/send_code.php", {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
          },
          body: "phone=" + encodeURIComponent(phone),
        })
          .then((r) => r.json())
          .then((data) => {
            msgBox.textContent =
              data.message || (data.success ? "Звонок выполняется" : "Ошибка");
          })
          .catch(() => {
            msgBox.textContent = "Ошибка сервера";
          });
      });

      form.addEventListener("submit", function (e) {
        // 🚫 ВСЕГДА сначала блокируем нативную отправку
        e.preventDefault();
        e.stopImmediatePropagation();

        msgBox.textContent = "";

        const phone = phoneInput.value.trim();
        const code = codeInput.value.trim();

        // 🔴 Проверка 1 — введён ли телефон нормально
        const digits = phone.replace(/\D+/g, "");
        if (digits.length < 11) {
          msgBox.textContent = "Введите корректный номер телефона.";
          return;
        }

        // 🔴 Проверка 2 — вообще показывался ли блок
        const isCodeVisible = codeGroup.style.display !== "none";

        if (!isCodeVisible) {
          msgBox.textContent = "Сначала получите код подтверждения.";
          return;
        }

        // 🔴 Проверка 3 — введён ли код
        if (!code) {
          msgBox.textContent = "Введите код подтверждения.";
          return;
        }

        // 🔴 Проверка 4 — формат кода
        if (!/^\d{4}$/.test(code)) {
          msgBox.textContent = "Код должен состоять из 4 цифр.";
          return;
        }

        // ✅ ТОЛЬКО ТУТ отправляем
        const formData = new FormData(form);

        fetch(form.action || window.location.href, {
          method: "POST",
          body: formData,
          headers: { "X-Requested-With": "XMLHttpRequest" },
        })
          .then((r) => r.json())
          .then((data) => {
            if (data.success) {
              window.location.href = "../l/spasibo.php";
            } else {
              msgBox.textContent = data.message || "Ошибка отправки.";
            }
          })
          .catch(() => {
            msgBox.textContent = "Ошибка сервера.";
          });
      });
    });
  }

  // гарантированный запуск
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
