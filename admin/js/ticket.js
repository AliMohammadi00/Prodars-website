const replyModal = document.getElementById("replyTicketModal");
const closeReplyBtn = document.querySelector(".close-reply-modal");

// این تابع هنگام کلیک روی دکمه "پاسخ" فراخوانی می‌شود
function openReplyModal(subject, message) {
    document.getElementById("ticketSubject").innerText = subject;
    document.getElementById("ticketMessage").innerText = message;

    replyModal.style.display = "flex";
}

closeReplyBtn.addEventListener("click", () => {
    replyModal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === replyModal) {
        replyModal.style.display = "none";
    }
});
