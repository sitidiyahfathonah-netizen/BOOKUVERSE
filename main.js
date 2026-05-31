const navMenu = document.getElementById("nav-menu")
const navLink = document.querySelectorAll(".nav-link")
const hamburger = document.getElementById("hamburger")

// Membuka dan menutup menu saat tombol hamburger diklik
hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("left-[0]")
    hamburger.classList.toggle('ri-close-large-line')
})

// Menutup menu kembali saat salah satu link (Home, About, dll) diklik
navLink.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.toggle("left-[0]")
        hamburger.classList.toggle('ri-close-large-line')
    })
})