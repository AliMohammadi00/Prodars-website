document.addEventListener("DOMContentLoaded", () => {

    const viewModal = document.getElementById("viewStudentModal");
    const deleteModal = document.getElementById("deleteStudentModal");

    document.querySelector(".btn-view").addEventListener("click", () => {
        viewModal.style.display = "flex";
    });

    document.querySelector(".btn-delete").addEventListener("click", () => {
        deleteModal.style.display = "flex";
    });

    document.querySelector(".close-view").addEventListener("click", () => {
        viewModal.style.display = "none";
    });

    document.querySelector(".close-delete").addEventListener("click", () => {
        deleteModal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === viewModal) viewModal.style.display = "none";
        if (e.target === deleteModal) deleteModal.style.display = "none";
    });

});
