const form = document.getElementById("contact-form");
const errorEl = document.getElementById("form-error");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!fullName || !email || !subject || !message) {
      errorEl.textContent = "กรุณากรอกข้อมูลให้ครบทุกช่อง";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = "กรุณากรอกรูปแบบอีเมลให้ถูกต้อง";
      return;
    }

    errorEl.textContent = "";
    alert("ส่งข้อความเสร็จสิ้น");
    form.reset();
  });
}
