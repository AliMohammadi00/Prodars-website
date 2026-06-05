(function () {
    const html = document.documentElement;

    const desktopToggle = document.getElementById('themeToggle');
    const desktopIcon = document.getElementById('themeToggleIcon');

    const mobileToggle = document.getElementById('themeToggleMobile');
    const mobileIcon = document.getElementById('themeToggleIconMobile');

    // تغییر آیکن
    function updateIcons(isDark) {
        const icon = isDark ? '#sun-icon' : '#moon-icon';

        if (desktopIcon) {
            desktopIcon.querySelector('use').setAttribute('href', icon);
        }
        if (mobileIcon) {
            mobileIcon.querySelector('use').setAttribute('href', icon);
        }
    }

    // تغییر تم
    function setTheme(mode) {
        if (mode === 'dark') {
            html.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            updateIcons(true);
        } else {
            html.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            updateIcons(false);
        }
    }

    // بارگذاری تم ذخیره‌شده یا تم سیستم کاربر
    function initTheme() {
        const saved = localStorage.getItem('theme');

        if (saved === 'dark' || saved === 'light') {
            setTheme(saved);
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setTheme(prefersDark ? 'dark' : 'light');
        }
    }

    // سوییچ با کلیک
    function toggleTheme() {
        const isDark = html.classList.contains('dark');
        setTheme(isDark ? 'light' : 'dark');
    }

    if (desktopToggle) desktopToggle.addEventListener('click', toggleTheme);
    if (mobileToggle) mobileToggle.addEventListener('click', toggleTheme);

    initTheme();
})();