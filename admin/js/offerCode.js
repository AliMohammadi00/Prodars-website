const addCouponBtn = document.querySelector(".add-coupon-btn");
const addCouponModal = document.getElementById("addCouponModal");

addCouponBtn.addEventListener("click", () => {
    addCouponModal.style.display = "flex";
});

window.addEventListener("click", (e) => {
    if (e.target === addCouponModal) {
        addCouponModal.style.display = "none";
    }
});
