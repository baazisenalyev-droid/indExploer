document.addEventListener('DOMContentLoaded', () => {

    // 1. СТИЛЬНАЯ ШАПКА ПРИ СКРОЛЛЕ
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. МОБИЛЬНОЕ МЕНЮ (РАБОЧИЙ ГАМБУРГЕР)
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
        menuToggle.classList.toggle('active');
    });

    // Закрывать меню при клике на любую ссылку
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            menuToggle.classList.remove('active');
            
            // Переключение активного класса подсветки
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // 3. РАБОТА ПОИСКОВОГО ВИДЖЕТА
    const searchBtn = document.getElementById('searchBtn');
    searchBtn.addEventListener('click', () => {
        const location = document.getElementById('loc-val').innerText;
        const activity = document.getElementById('act-val').innerText;
        const date = document.getElementById('date-val').innerText;
        
        alert(`Searching for tours:\n📍 Location: ${location}\n🤿 Activity: ${activity}\n📅 Date: ${date}`);
    });

    // 4. ИНТЕРАКТИВНЫЙ СЛАЙДЕР КАРТОЧЕК
    const grid = document.getElementById('destinationGrid');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentTranslate = 0;

    nextBtn.addEventListener('click', () => {
        // На мобильных/планшетах двигаем сетку влево
        if (window.innerWidth <= 768) {
            currentTranslate -= 100;
            if (currentTranslate < -200) currentTranslate = 0;
        } else {
            currentTranslate = currentTranslate === 0 ? -30 : 0;
        }
        grid.style.transform = `translateX(${currentTranslate}%)`;
        toggleButtons();
    });

    prevBtn.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            currentTranslate += 100;
            if (currentTranslate > 0) currentTranslate = -200;
        } else {
            currentTranslate = currentTranslate === -30 ? 0 : -30;
        }
        grid.style.transform = `translateX(${currentTranslate}%)`;
        toggleButtons();
    });

    function toggleButtons() {
        if (currentTranslate === 0) {
            prevBtn.classList.remove('active');
            nextBtn.classList.add('active');
        } else {
            nextBtn.classList.remove('active');
            prevBtn.classList.add('active');
        }
    }

    // 5. КНОПКА ПОКАЗА ВИДЕО
    document.getElementById('watchVideoBtn').addEventListener('click', (e) => {
        e.preventDefault();
        alert('Opening the Explore Indonesia cinematic trailer...');
    });
});