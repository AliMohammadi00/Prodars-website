const addBtn = document.getElementById("openAddArticle");
const modal = document.getElementById("addArticleModal");
const closeBtn = document.getElementById("closeAddArticle");

addBtn.onclick = () => {
    modal.style.display = "flex";
}

closeBtn.onclick = () => {
    modal.style.display = "none";
}

window.onclick = (e) => {
    if (e.target === modal) {
        modal.style.display = "none"
    }
}
