// 1. Эффект печатной машинки
const roles = [
    "Web-разработчик",
    "Backend-инженер",
    "Создатель AI-инструментов"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing-text");

function typeEffect() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
        speed = 2000; // Пауза перед стиранием
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

// Запускаем печать при загрузке страницы
document.addEventListener("DOMContentLoaded", typeEffect);

// 2. Копирование Email по клику
const copyBtn = document.getElementById("copy-email");
const statusText = document.getElementById("copy-status");
const myEmail = "developer@example.com"; // Замените на вашу почту

copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(myEmail).then(() => {
        statusText.textContent = `✓ Почта ${myEmail} скопирована в буфер обмена!`;
        setTimeout(() => {
            statusText.textContent = "";
        }, 3000);
    });
});