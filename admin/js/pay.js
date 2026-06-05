const transViewModal = document.getElementById("transViewModal");
const closeTransView = document.querySelector(".close-trans-view");

function openTransView(order, user, amount, method, status, date) {

    document.getElementById("tvOrder").innerText = order;
    document.getElementById("tvUser").innerText = user;
    document.getElementById("tvAmount").innerText = amount + " تومان";
    document.getElementById("tvMethod").innerText = method;
    document.getElementById("tvStatus").innerText = status;
    document.getElementById("tvDate").innerText = date;

    transViewModal.style.display = "flex";
}

closeTransView.addEventListener("click", () => {
    transViewModal.style.display = "none";
});

window.addEventListener("click", e => {
    if (e.target === transViewModal) {
        transViewModal.style.display = "none";
    }
});
