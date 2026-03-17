// Slider Logic
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function changeSlide(n) {
    slides[currentSlide].classList.remove("active");
    currentSlide = (n + currentSlide + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
}

// Auto Slide setiap 5 detik
setInterval(() => changeSlide(1), 5000);

// Modal / Popup Logic
function openModal(src) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("imgFull");
    modal.style.display = "flex";
    modalImg.src = src;
}

function closeModal() {
    document.getElementById("imageModal").style.display = "none";
}

// Menutup modal dengan tombol ESC
document.addEventListener('keydown', (e) => {
    if (e.key === "Escape") closeModal();
});