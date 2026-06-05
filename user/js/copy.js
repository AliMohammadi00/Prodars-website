document.querySelectorAll(".copy-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        const code = btn.dataset.code;

        navigator.clipboard.writeText(code);

        showToast("کد تخفیف کپی شد ✅", "info");

    });

});