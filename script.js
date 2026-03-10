// === ЗАДАНИЕ 1: БОКОВОЕ МЕНЮ ===

const menuToggle = document.getElementById('menuToggle');
const body = document.body;

// Функция переключения меню
function toggleMenu() {
    body.classList.toggle('menu-collapsed');
}

// Клик по заголовку меню
menuToggle.addEventListener('click', toggleMenu);

// Закрытие меню по клавише ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        body.classList.add('menu-collapsed');
    }
});

// Обработка кликов по пунктам меню
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        menuItems.forEach(i => i.classList.remove('active'));
        this.classList.add('active');
    });
});

// Инициализация меню
document.addEventListener('DOMContentLoaded', () => {
    body.classList.add('menu-collapsed');
    if (menuItems.length > 0) {
        menuItems[0].classList.add('active');
    }
});

// === ЗАДАНИЕ 2: ЗВЕЗДНЫЙ РЕЙТИНГ ===

const stars = document.querySelectorAll('.star');
const ratingValue = document.getElementById('ratingValue');
const resetBtn = document.getElementById('resetRating');
let currentRating = 0;

// Установка рейтинга
function setRating(rating) {
    currentRating = Math.min(Math.max(rating, 0), 5);
    
    stars.forEach((star, index) => {
        if (index < currentRating) {
            star.classList.add('active');
            star.classList.add('pulse');
            setTimeout(() => star.classList.remove('pulse'), 300);
        } else {
            star.classList.remove('active');
        }
    });
    
    ratingValue.textContent = currentRating;
}

// Клик по звезде
stars.forEach(star => {
    star.addEventListener('click', function() {
        const value = parseInt(this.getAttribute('data-value'));
        setRating(value);
    });
});

// Управление с клавиатуры
document.addEventListener('keydown', (e) => {
    // Цифры 1-5
    if (e.key >= '1' && e.key <= '5') {
        const num = parseInt(e.key);
        setRating(num);
    }
    
    // Стрелка вверх
    if (e.key === 'ArrowUp') {
        e.preventDefault();
        setRating(currentRating + 1);
    }
    
    // Стрелка вниз
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        setRating(currentRating - 1);
    }
});

// Сброс рейтинга
resetBtn.addEventListener('click', () => {
    setRating(0);
});

// Инициализация рейтинга
setRating(0);

// === ЗАДАНИЕ 3: СЧЕТЧИК ===

const counterValue = document.getElementById('counterValue');
const decreaseBtn = document.getElementById('decreaseBtn');
const increaseBtn = document.getElementById('increaseBtn');
const counterReset = document.getElementById('counterReset');

let currentNumber = 10;
const MIN_VALUE = 0;
const MAX_VALUE = 100;

// Обновление отображения счетчика
function updateCounter() {
    counterValue.textContent = currentNumber;
    
    // Обновляем состояние кнопок
    decreaseBtn.disabled = currentNumber <= MIN_VALUE;
    increaseBtn.disabled = currentNumber >= MAX_VALUE;
    
    // Добавляем анимацию
    counterValue.classList.remove('pulse-increase', 'pulse-decrease');
    void counterValue.offsetWidth; // Сброс анимации
}

// Увеличение значения
function increaseNumber() {
    if (currentNumber < MAX_VALUE) {
        currentNumber++;
        counterValue.classList.add('pulse-increase');
        updateCounter();
        console.log(`Число увеличено: ${currentNumber}`);
    }
}

// Уменьшение значения
function decreaseNumber() {
    if (currentNumber > MIN_VALUE) {
        currentNumber--;
        counterValue.classList.add('pulse-decrease');
        updateCounter();
        console.log(`Число уменьшено: ${currentNumber}`);
    }
}

// Сброс на начальное значение
function resetCounter() {
    currentNumber = 10;
    counterValue.classList.add('pulse-increase');
    updateCounter();
    console.log('Счетчик сброшен на 10');
}

// Клики по кнопкам
decreaseBtn.addEventListener('click', decreaseNumber);
increaseBtn.addEventListener('click', increaseNumber);
counterReset.addEventListener('click', resetCounter);

// Управление с клавиатуры (стрелки)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') {
        e.preventDefault();
        increaseNumber();
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        decreaseNumber();
    }
});

// Блокировка ввода текста в счетчик
counterValue.addEventListener('keydown', (e) => {
    // Блокируем все клавиши кроме Tab и Escape
    if (!['Tab', 'Escape'].includes(e.key)) {
        e.preventDefault();
        showInputBlockedMessage();
    }
});

counterValue.addEventListener('paste', (e) => {
    e.preventDefault();
    showInputBlockedMessage();
});

counterValue.addEventListener('cut', (e) => {
    e.preventDefault();
    showInputBlockedMessage();
});

// Сообщение о блокировке ввода
function showInputBlockedMessage() {
    let message = document.querySelector('.input-blocked-message');
    if (!message) {
        message = document.createElement('div');
        message.className = 'input-blocked-message';
        message.textContent = 'Ввод текста запрещен! Используйте кнопки или стрелки ↑↓';
        document.body.appendChild(message);
    }
    
    message.style.display = 'block';
    
    // Анимация появления
    setTimeout(() => {
        message.style.opacity = '1';
        message.style.transform = 'translateY(0)';
    }, 10);
    
    // Скрытие через 3 секунды
    setTimeout(() => {
        message.style.opacity = '0';
        message.style.transform = 'translateY(-20px)';
        setTimeout(() => {
            message.style.display = 'none';
        }, 300);
    }, 3000);
}

// Инициализация счетчика
updateCounter();

// Подсказка про управление для задания 3
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        // Показываем подсказку только если фокус не в других элементах управления
        if (e.target === document.body || e.target === counterValue) {
            showKeyHint(`Использована стрелка: ${e.key === 'ArrowUp' ? '↑' : '↓'}`);
        }
    }
});

function showKeyHint(message) {
    let hint = document.querySelector('.key-hint-message');
    if (!hint) {
        hint = document.createElement('div');
        hint.className = 'key-hint-message';
        document.body.appendChild(hint);
    }
    
    hint.textContent = message;
    hint.style.display = 'block';
    
    setTimeout(() => {
        hint.style.display = 'none';
    }, 2000);
}