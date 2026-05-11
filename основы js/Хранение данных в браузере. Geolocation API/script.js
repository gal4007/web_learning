const themeToggle = document.getElementById('theme-toggle');
const resetBtn = document.getElementById('reset-theme');
const locationBtn = document.getElementById('get-location');
const locationOutput = document.getElementById('location-output');
const html = document.documentElement;


function applyTheme(theme) {
    if (theme === 'dark') {
        html.setAttribute('data-theme', 'dark');
        themeToggle.checked = true;
    } else {
        html.removeAttribute('data-theme');
        themeToggle.checked = false;
    }
}

//Проверка при загрузке
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    applyTheme(savedTheme);
}

//Переключение
themeToggle.addEventListener('change', () => {
    const theme = themeToggle.checked ? 'dark' : 'light';
    applyTheme(theme);
    localStorage.setItem('theme', theme);
});

//Сброс
resetBtn.addEventListener('click', () => {
    localStorage.removeItem('theme');
    applyTheme('light');
});

//ГЕОЛОКАЦИЯ

locationBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
        locationOutput.textContent = "Гео не поддерживается";
        return;
    }

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const { latitude, longitude } = pos.coords;
            locationOutput.textContent = `Широта: ${latitude.toFixed(4)}, Долгота: ${longitude.toFixed(4)}`;
        },
        (err) => {
            locationOutput.textContent = `Ошибка: ${err.message}`;
        }
    );
});