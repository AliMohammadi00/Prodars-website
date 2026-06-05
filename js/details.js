const courseHead = document.querySelectorAll('.head-course__seassion')
courseHead.forEach(section => {
    const parts = section.querySelector('.head-course__parts');

    const toggleSection = () => {
        parts.classList.toggle('head-course__parts--active');
    };

    section.addEventListener("click", toggleSection);
});

(function () {
    const stars = document.querySelectorAll('#course-star-rating .star');
    const scoreInput = document.getElementById('course-review-score');
    const hint = document.getElementById('star-rating-hint');
    const submitBtn = document.getElementById('course-review-submit');
    const reviewText = document.getElementById('course-review-text');

    let currentRating = 0;

    // وقتی روی ستاره کلیک می‌کند
    stars.forEach(star => {
        star.addEventListener('pointerdown', () => {
            const value = parseInt(star.getAttribute('data-value'));

            currentRating = value;
            scoreInput.value = value; // ذخیره برای ارسال

            updateStars();
            updateHint();
        });

        // افکت hover: تا ستاره‌ای که روی آن هست را پر نشان بده
        star.addEventListener('mouseenter', () => {
            const hoverValue = parseInt(star.getAttribute('data-value'));
            fillStarsUntil(hoverValue);
        });

        // وقتی ماوس از روی ستاره‌ها خارج شد برگرد به حالت انتخاب شده
        star.addEventListener('mouseleave', () => {
            updateStars();
        });
    });

    function updateStars() {
        stars.forEach(star => {
            const value = parseInt(star.getAttribute('data-value'));
            if (value <= currentRating) {
                star.classList.add('filled');
            } else {
                star.classList.remove('filled');
            }
        });
    }

    function fillStarsUntil(value) {
        stars.forEach(star => {
            const starValue = parseInt(star.getAttribute('data-value'));
            if (starValue <= value) {
                star.classList.add('filled');
            } else {
                star.classList.remove('filled');
            }
        });
    }

    function updateHint() {
        if (currentRating === 0) {
            hint.textContent = 'لطفاً امتیاز خود را انتخاب کنید.';
        } else {
            hint.textContent = `امتیاز شما: ${currentRating} از ۵`;
        }
    }

    // ارسال نظر
    submitBtn.addEventListener('click', () => {
        const text = reviewText.value.trim();
        const score = parseInt(scoreInput.value);

        if (text.length < 5) {
            alert('لطفاً متن نظر خود را کامل‌تر وارد کنید.');
            return;
        }

        if (!score || score < 1 || score > 5) {
            alert('لطفاً یک امتیاز بین ۱ تا ۵ انتخاب کنید.');
            return;
        }

        // اینجا می‌تونی درخواست AJAX / fetch خودت رو بفرستی
        console.log('Course Review:', text);
        console.log('Score:', score);

        alert('نظر شما با موفقیت ثبت شد!');

        // ریست فرم
        reviewText.value = '';
        currentRating = 0;
        scoreInput.value = 0;
        updateStars();
        updateHint();
    });
})();


// مقداردهی اولیه تایمر (ساعت، دقیقه، ثانیه)
let hours = 5;
let minutes = 1;
let seconds = 10;

const secEl = document.querySelector(".sec");
const minEl = document.querySelector(".min");
const hourEl = document.querySelector(".hour");

function animateIfChanged(el, newValue) {
    const oldValue = el.textContent;
    if (oldValue === newValue) return; // اگر عوض نشده، انیمیشن نده

    el.classList.add("change");

    setTimeout(() => {
        el.textContent = newValue;
        el.classList.remove("change");
    }, 200);
}

function updateTimer() {
    if (seconds > 0) {
        seconds--;
    } else {
        seconds = 59;
        if (minutes > 0) {
            minutes--;
        } else {
            minutes = 59;
            if (hours > 0) {
                hours--;
            } else {
                hours = 0;
                minutes = 0;
                seconds = 0;
                clearInterval(timerInterval);
                console.log("تخفیف تمام شد!");
            }
        }
    }

    const h = hours.toString().padStart(2, "0");
    const m = minutes.toString().padStart(2, "0");
    const s = seconds.toString().padStart(2, "0");

    // فقط جایی که تغییر کرده انیمیشن بخوره
    animateIfChanged(hourEl, h);
    animateIfChanged(minEl, m);
    animateIfChanged(secEl, s);
}

const timerInterval = setInterval(updateTimer, 1000);

// مقدار اولیه بدون انیمیشن:
hourEl.textContent = hours.toString().padStart(2, "0");
minEl.textContent = minutes.toString().padStart(2, "0");
secEl.textContent = seconds.toString().padStart(2, "0");
