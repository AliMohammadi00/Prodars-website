document.addEventListener("DOMContentLoaded", () => {

    const courseType = document.getElementById("course-type");
    const priceFields = document.getElementById("price-fields");

    function togglePriceFields() {
        if (courseType.value === "free") {
            priceFields.style.display = "none";
        } else {
            priceFields.style.display = "block";
        }
    }

    courseType.addEventListener("change", togglePriceFields);

    togglePriceFields();
});
