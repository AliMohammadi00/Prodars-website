const saveBtn = document.querySelector('.course-header__save-icon')
let saveFlag = false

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