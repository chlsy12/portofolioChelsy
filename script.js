// Dapatkan elemen tombol CTA
const ctaButton = document.getElementById('ctaButton');

ctaButton.addEventListener('click', function(event) {
    // Mencegah perilaku default (yang biasanya me-refresh halaman)
    event.preventDefault(); 
    
    // 1. Tambahkan kelas "clicked" untuk animasi atau perubahan warna
    this.classList.add('clicked');
    
    // 2. Gulir (scroll) halaman ke bagian Portofolio dengan animasi smooth
    const portfolioSection = document.getElementById('portfolio');
    portfolioSection.scrollIntoView({ behavior: 'smooth' });

    // Opsional: Hapus kelas 'clicked' setelah beberapa saat
    setTimeout(() => {
        this.classList.remove('clicked');
    }, 1000); 
});

// Anda bisa menambahkan kode untuk membuat menu navigasi responsif di sini