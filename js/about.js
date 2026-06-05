
document.addEventListener("DOMContentLoaded", () => {
    // تنظیم Observer برای انیمیشن‌های ورود
    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, observerOptions);

    // انتخاب تمام المان‌هایی که باید انیمیشن داشته باشند
    const animatedElements = document.querySelectorAll('.hero-card, .section, .cta, .features, .fade-up');
    
    animatedElements.forEach((el) => {
        observer.observe(el);
    });

    // افکت پارالاکس ملایم برای تصاویر در هنگام اسکرول

});
