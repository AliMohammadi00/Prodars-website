const openBtn = document.getElementById("openChapterModal");
const modal = document.getElementById("chapterModal");
const closeBtn = document.getElementById("closeChapterModal");
const openLessonButtons = document.querySelectorAll(".open-lesson-modal");
const lessonModal = document.getElementById("lessonModal");
const closeLessonModalBtn = document.getElementById("closeLessonModal");


openBtn.addEventListener("click", () => {
    modal.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});


openLessonButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        lessonModal.classList.add("active");
    });
});

closeLessonModalBtn.addEventListener("click", () => {
    lessonModal.classList.remove("active");
});

lessonModal.addEventListener("click", (e) => {
    if (e.target === lessonModal) {
        lessonModal.classList.remove("active");
    }
});
