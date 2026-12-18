document.addEventListener("DOMContentLoaded", () => {
  // 1. Dark / Light Mode Toggle (ใช้ได้ทุกหน้า)
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (themeToggle) themeToggle.textContent = "☀️ โหมดสว่าง";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      themeToggle.textContent = isDark ? "☀️ โหมดสว่าง" : "🌙 โหมดมืด";
    });
  }

  // 2. หน้าประวัติส่วนตัว (index.html)
  const greetingEl = document.getElementById("greeting-badge");
  if (greetingEl) {
    const hour = new Date().getHours();
    let greeting = "สวัสดีครับ/ค่ะ ยินดีต้อนรับสู่หน้าประวัติส่วนตัว";
    if (hour >= 5 && hour < 12) {
      greeting = "อรุณสวัสดิ์! ยินดีต้อนรับสู่หน้าประวัติส่วนตัว";
    } else if (hour >= 12 && hour < 18) {
      greeting = "สวัสดีตอนบ่าย! ยินดีต้อนรับสู่หน้าประวัติส่วนตัว";
    } else {
      greeting = "สวัสดีตอนเย็น! ยินดีต้อนรับสู่หน้าประวัติส่วนตัว";
    }
    greetingEl.textContent = greeting;
  }

  const toggleMoreBtn = document.getElementById("toggle-more-btn");
  const moreInfoBox = document.getElementById("more-info");
  if (toggleMoreBtn && moreInfoBox) {
    toggleMoreBtn.addEventListener("click", () => {
      const isHidden = moreInfoBox.classList.toggle("hidden");
      toggleMoreBtn.textContent = isHidden ? "ดูข้อมูลเพิ่มเติม" : "ซ่อนข้อมูลเพิ่มเติม";
    });
  }

  const skillTags = document.querySelectorAll(".skill-tag");
  const skillDetail = document.getElementById("skill-detail");
  if (skillTags.length > 0 && skillDetail) {
    skillTags.forEach((tag) => {
      tag.addEventListener("click", () => {
        const desc = tag.getAttribute("data-desc");
        skillDetail.textContent = `${tag.textContent}: ${desc}`;
      });
    });
  }

  // 3. หน้าฟอร์มติดต่อ (contact.html) - ตรวจสอบข้อมูลด้วย JavaScript
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const fields = [
      { id: "fullName", label: "ชื่อ-นามสกุล" },
      { id: "email", label: "อีเมล" },
      { id: "subject", label: "หัวข้อ" },
      { id: "message", label: "ข้อความ" },
    ];

    // ล้างข้อความแจ้งเตือนเมื่อผู้ใช้เริ่มพิมพ์ใหม่
    fields.forEach(({ id }) => {
      const input = document.getElementById(id);
      const errorEl = document.getElementById(`${id}-error`);
      if (input && errorEl) {
        input.addEventListener("input", () => {
          input.classList.remove("input-error");
          errorEl.textContent = "";
        });
      }
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      let isValid = true;

      fields.forEach(({ id, label }) => {
        const input = document.getElementById(id);
        const errorEl = document.getElementById(`${id}-error`);
        const value = input.value.trim();

        if (!value) {
          input.classList.add("input-error");
          errorEl.textContent = `กรุณากรอก${label}`;
          isValid = false;
        } else if (id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          input.classList.add("input-error");
          errorEl.textContent = "กรุณากรอกรูปแบบอีเมลให้ถูกต้อง";
          isValid = false;
        } else {
          input.classList.remove("input-error");
          errorEl.textContent = "";
        }
      });

      if (isValid) {
        alert("ส่งข้อความเสร็จสิ้น");
        contactForm.reset();
      }
    });
  }
});
