
// Мобильное меню

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

function closeMenu() {
    navigation.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Открыть меню");
}

menuToggle.addEventListener("click", function () {
    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню"
    );
});


// Закрытие меню после нажатия на ссылку

const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
});


// Закрытие меню при нажатии за его пределами

document.addEventListener("click", function (event) {
    if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        closeMenu();
    }
});


// Закрытие меню клавишей Escape

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});


// Сброс мобильного меню на большом экране

window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});


// Автоматическое отображение текущего года

document.getElementById("current-year").textContent =
    new Date().getFullYear();

