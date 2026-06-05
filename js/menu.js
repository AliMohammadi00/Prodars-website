const menuCategoryItems = document.querySelectorAll('.links__a-tag')
const barsBtn = document.querySelector('.mobile__3-bars');
const closeBtn = document.querySelector('.closeing-menu-btn');
const mobileMenu = document.querySelector('.mobile__dynamic-menu');
const overlay = document.querySelector('.overlay');
const faqBox = document.querySelectorAll('.faq__body')
const teachers = document.querySelectorAll('.teacher__teacher')
const activeATag = document.querySelector(".a-tag--active");
const activeLinksBox = document.querySelector(".links__boxes--active");
const noticeItems = document.querySelectorAll('.box__image')
const proTarhItems = document.querySelectorAll('.product-category__cat')
const saveBtn = document.querySelector('.course-header__save-icon')
let saveFlag = false


// باز کردن notice-modal
noticeItems.forEach(item => {
    item.addEventListener('click', e => {
        e.preventDefault()
        openModal("notice-modal")
    })
})

// باز کردن proTarhModal
proTarhItems.forEach(item => {
    item.addEventListener('click', e => {
        e.preventDefault()
        openModal("proTarhModal")
    })
})


// توابع مشترک
function openModal(id) {
    document.getElementById(id).classList.add("show")
}

function closeModal(id) {
    document.getElementById(id).classList.remove("show")
}

document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', e => {
        if (e.target.classList.contains('modal')) {
            modal.classList.remove("show")
        }
    })
})

function showToast(message, type = "info", duration = 5000) {

    const toast = document.getElementById("global-toast");

    toast.className = "toast";
    toast.classList.add(type);
    toast.textContent = message;

    setTimeout(() => toast.classList.add("show"), 30);

    setTimeout(() => toast.classList.remove("show"), duration);
}

menuCategoryItems.forEach(item => {
    item.addEventListener('click', e => {
        document.querySelector(".a-tag--active").classList.remove("a-tag--active")
        document.querySelector(".links__boxes--active").classList.remove("links__boxes--active")

        item.classList.add('a-tag--active');
        let categoryId = item.getAttribute('active-links-id');
        let links = document.querySelector("#" + categoryId);
        if (links) links.classList.add('links__boxes--active');
    });
});


faqBox.forEach(faq => {
    const info = faq.querySelector('.faq__information');

    const toggleFaq = () => {
        const isActive = faq.classList.toggle('faq__body--active');
        faq.setAttribute('aria-expanded', isActive ? 'true' : 'false');
    };

    faq.addEventListener("click", toggleFaq);
    faq.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleFaq();
        }
    });
});

teachers.forEach(teacher => {
    teacher.addEventListener('click', () => {
        document.querySelector('.teacher__teacher--active').classList.remove('teacher__teacher--active')
        document.querySelector('.teacher__info-container--active').classList.remove('teacher__info-container--active')
        teacher.classList.add('teacher__teacher--active')
        let teacherId = teacher.getAttribute('teacher-name')
        let teacherInfoBox = document.querySelector('#' + teacherId)
        teacherInfoBox.classList.add("teacher__info-container--active")
    })
})

const openMenu = () => {
    mobileMenu.classList.add('mobile__dynamic-menu--active');
    overlay.classList.add('overlay--active');
    // document.body.style.overflow = 'hidden'; // جلوگیری از اسکرول صفحه زیر منو
};

const closeMenu = () => {
    mobileMenu.classList.remove('mobile__dynamic-menu--active');
    overlay.classList.remove('overlay--active');
    // document.body.style.overflow = 'auto'; // فعال کردن مجدد اسکرول
};

if (barsBtn || closeBtn || overlay) {
    barsBtn.addEventListener('click', openMenu);
    closeBtn.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);
}

if (saveBtn) {


    saveBtn.addEventListener('click', () => {
        console.log(saveFlag)
        if (saveFlag) {
            document.querySelector('.course-header__save-image').setAttribute('src', "./image/icons/save.png")
            saveFlag = false
            showToast("از لیست علاقه مندی ها حذف شد", "warning");
        } else {
            document.querySelector('.course-header__save-image').setAttribute('src', "./image/icons/save-active.png")
            saveFlag = true
            showToast("باموفقیت به لیست علاقه مندی ها اضافه شد", "success");
        }
    })

}
