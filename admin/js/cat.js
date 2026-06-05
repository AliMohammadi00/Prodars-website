const categoryModal = document.getElementById("categoryModal");
const openCategoryModal = document.getElementById("openCategoryModal");

openCategoryModal.addEventListener("click", () => {
    categoryModal.style.display = "flex";
});

window.addEventListener("click", (e) => {
    if (e.target === categoryModal) {
        categoryModal.style.display = "none";
    }
});
