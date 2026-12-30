// 1. AMBIL ELEMENT HTML

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle")
const year = document.getElementById("year")

// 2. MENU NAVIGASI

menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("active");
    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "X" : "☰";
});

// Tutup menu setelah link diklik

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function(item) {

    item.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// 3. DARK / LIGHT MODE

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeToggle.textContent = isLight ? "🌙" : "☀️";

});


// 4. TAHUN OTOMATIS

year.textContent = new Date().getFullYear();