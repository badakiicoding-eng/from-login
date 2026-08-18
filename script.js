// Variable Carousel Index
let currentSlideIndex = 0;
let slideInterval;

// Fungsi untuk memilih Role Button (Mahasiswa / Dosen / Admin)
function selectRole(buttonElement, roleName) {
    const allRoleButtons = document.querySelectorAll('.role-btn');
    allRoleButtons.forEach(btn => btn.classList.remove('active'));

    buttonElement.classList.add('active');
    document.getElementById('selectedRole').value = roleName;
}

// Fungsi Navigasi Carousel / Slider 5 Kutipan
function showSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');

    if (slides.length === 0) return;

    if (index >= slides.length) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = slides.length - 1;
    else currentSlideIndex = index;

    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

function goToSlide(index) {
    currentSlideIndex = index;
    showSlide(currentSlideIndex);
    resetCarouselTimer();
}

function nextSlide() {
    currentSlideIndex++;
    showSlide(currentSlideIndex);
}

function startCarouselTimer() {
    slideInterval = setInterval(nextSlide, 4500); // Berganti otomatis setiap 4.5 detik
}

function resetCarouselTimer() {
    clearInterval(slideInterval);
    startCarouselTimer();
}

// Handling Event listener saat Halaman selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Jalankan Carousel
    startCarouselTimer();

    // Event Submit Form Login
    const loginForm = document.getElementById('siakadLoginForm');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const role = document.getElementById('selectedRole').value;
        const remember = document.getElementById('ingatSaya').checked;

        // Feedback demonstrasi aksi login
        alert(`SIAKAD STIKES Papua SEHAT NABIRE\n\nLogin Berhasil!\nUsername: ${username}\nRole: ${role}\nIngat Saya: ${remember ? 'Aktif' : 'Tidak'}`);

        // Catatan: Anda bisa menambahkan perintah Fetch API / AJAX ke skrip PHP backend di sini.
    });
});