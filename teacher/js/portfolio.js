// المان‌های مودال و دکمه‌ها
const modal = document.getElementById("portfolioModal");
const openBtn = document.getElementById("openPortfolioModal");
const closeBtn = document.getElementById("closePortfolioModal");

// باز کردن مودال
openBtn.addEventListener("click", () => {
    modal.classList.add("show");
});

// بستن مودال
closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");
});

// بستن با کلیک روی بک‌دراپ (خارج از محتوا)
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("show");
    }
});

// بستن با کلید Escape
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        modal.classList.remove("show");
    }
});