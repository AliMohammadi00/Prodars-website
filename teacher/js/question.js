document.addEventListener("DOMContentLoaded", () => {
    const qaItems = document.querySelectorAll(".qa-item");
    const qaView = document.getElementById("qaView");
    const search = document.getElementById("qaSearch");
    const filter = document.getElementById("qaStatusFilter");

    // باز کردن سوال
    qaItems.forEach(item => {
        item.addEventListener("click", () => {
            const title = item.querySelector(".qa-item-title").textContent;
            const course = item.querySelector(".qa-item-course").textContent;
            const status = item.dataset.status;

            qaView.innerHTML = `
                <h2 class="qa-view-title">${title}</h2>
                <p class="qa-view-course">${course}</p>

                <div class="qa-view-question">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit...
                </div>

                ${status === "answered" ? `
                    <div class="qa-view-answer">
                        پاسخ مدرس: این رفتار به دلیل StrictMode در React است...
                    </div>
                ` : ""}

                ${status === "closed" ? `
                    <div class="qa-view-status-closed">این سوال بسته شده است و امکان پاسخ وجود ندارد.</div>
                ` : `
                    <div class="qa-reply-box">
                        <textarea placeholder="پاسخ خود را بنویسید..."></textarea>
                        <button class="qa-reply-btn">ارسال پاسخ</button>
                    </div>
                `}
            `;
        });
    });

    // جستجو + فیلتر
    function filterQuestions() {
        const q = search.value.trim().toLowerCase();
        const f = filter.value;

        qaItems.forEach(item => {
            const title = item.querySelector(".qa-item-title").textContent.toLowerCase();
            const status = item.dataset.status;

            const matchSearch = title.includes(q);
            const matchFilter = f === "all" || f === status;

            item.style.display = (matchSearch && matchFilter) ? "" : "none";
        });
    }

    search.addEventListener("input", filterQuestions);
    filter.addEventListener("change", filterQuestions);
});