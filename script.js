document.addEventListener('DOMContentLoaded', function() {

    // Efek Navbar berubah warna saat scroll
    const nav = document.querySelector('.navbar-custom');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // Inisialisasi Typed.js untuk efek mengetik
    new Typed('#typing-effect', {
        strings: ['Rahmania Naysalma NibrasHati', 'Creative Designer', '3D Artist'],
        typeSpeed: 70,
        backSpeed: 40,
        backDelay: 1500,
        loop: true
    });

    // Inisialisasi AOS (Animate on Scroll)
    AOS.init({
        duration: 1000, // durasi animasi dalam ms
        once: true,     // animasi hanya terjadi sekali
        offset: 100,    // offset (dalam px) dari titik pemicu asli
    });

    // Hapus observer untuk skill bar karena sudah tidak digunakan
    // const skillObserver = new IntersectionObserver((entries, observer) => {
    //     entries.forEach(entry => {
    //         if (entry.isIntersecting) {
    //             const skillLevel = entry.target;
    //             const level = skillLevel.getAttribute('data-level');
    //             skillLevel.style.width = level + '%';
    //             skillLevel.textContent = level + '%';
    //             observer.unobserve(skillLevel); // Hentikan pengamatan setelah animasi
    //         }
    //     });
    // }, { threshold: 0.5 }); // Pemicu saat 50% elemen terlihat

    // document.querySelectorAll('.skill-level').forEach(skill => {
    //     skillObserver.observe(skill);
    // });

});
