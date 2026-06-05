
const overlay = document.getElementById("sidebarOverlay");
const viewModal = document.getElementById("viewTeacherModal");
const closeView = document.getElementById("closeViewTeacher");

document.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", function () {

        const row = this.closest("tr");

        const img = row.querySelector("img").src;
        const name = row.children[1].innerText;
        const email = row.children[2].innerText;
        const special = row.children[3].innerText;
        const courses = row.children[4].innerText;
        const status = row.children[5].innerText;

        document.getElementById("viewTeacherImg").src = img;
        document.getElementById("viewTeacherName").innerText = name;
        document.getElementById("viewTeacherEmail").innerText = email;
        document.getElementById("viewTeacherSpecial").innerText = special;
        document.getElementById("viewTeacherCourses").innerText = courses;
        document.getElementById("viewTeacherStatus").innerText = status;

        viewModal.classList.add("show");
    });
});


if (closeView) {
    closeView.addEventListener("click", () => {
        viewModal.classList.remove("show");
    });
}