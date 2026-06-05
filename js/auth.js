// const loginForm = document.getElementById("login-form");
// const registerForm = document.getElementById("register-form");
// const switchText = document.getElementById("switch-text");
// const switchLink = document.getElementById("switch-link");
// const formTitle = document.getElementById("form-title");

// let isLogin = true;

// /* سوییچ بین ورود / ثبت‌نام */
// switchLink.onclick = () => {
//     if (isLogin) {
//         loginForm.style.display = "none";
//         registerForm.style.display = "block";
//         formTitle.textContent = "ثبت نام";
//         switchText.textContent = "قبلا ثبت‌نام کرده‌اید؟";
//         switchLink.textContent = "وارد شوید ←";
//         isLogin = false;
//     } else {
//         loginForm.style.display = "block";
//         registerForm.style.display = "none";
//         formTitle.textContent = "ورود";
//         switchText.textContent = "حساب کاربری ندارید؟";
//         switchLink.textContent = "ثبت‌نام کنید ←";
//         isLogin = true;
//     }
// };