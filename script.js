// Data Harga
const HARGA_DEWASA = 20000;
const HARGA_ANAK = 10000;
let countDewasa = 1;
let countAnak = 0;

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

// Counter Logic
function updateCounter(type, change) {
    if (type === 'dewasa') {
        countDewasa = Math.max(1, countDewasa + change);
        document.getElementById('count-dewasa').innerText = countDewasa;
    } else {
        countAnak = Math.max(0, countAnak + change);
        document.getElementById('count-anak').innerText = countAnak;
    }
    hitungTotal();
}

// Perhitungan Harga
function hitungTotal() {
    const kategori = document.getElementById('kategori').value;
    let subtotal = (countDewasa * HARGA_DEWASA) + (countAnak * HARGA_ANAK);
    let diskon = 0;
    
    // Diskon rombongan jika tiket > 15
    if (kategori === 'rombongan' && (countDewasa + countAnak) > 15) {
        diskon = subtotal * 0.15; // 15% diskon
    }
    
    const total = subtotal - diskon;
    document.getElementById('subtotal').innerText = `Rp ${subtotal.toLocaleString('id-ID')}`;
    document.getElementById('diskon').innerText = `- Rp ${diskon.toLocaleString('id-ID')}`;
    document.getElementById('total-harga').innerText = `Rp ${total.toLocaleString('id-ID')}`;
}

// Event listener untuk kategori tiket
document.getElementById('kategori').addEventListener('change', hitungTotal);

/// Form Submission - Langsung ke WhatsApp dengan template biodata
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const nama = document.getElementById('nama').value;
    const tanggal = document.getElementById('tanggal').value;
    const kategori = document.getElementById('kategori').value;
    const totalHarga = document.getElementById('total-harga').innerText;

    const metodeElem = document.getElementById('metode-bayar');
    const metodeBayar = metodeElem ? metodeElem.value : "Transfer Bank";

    // Generate Kode Booking Unik
    const randomCode = 'DW-' + Math.random().toString(36).substr(2, 5).toUpperCase();

    // Set nilai text dasar di dalam modal
    document.getElementById('res-nama').innerText = nama;
    document.getElementById('res-code').innerText = randomCode;

    // FIX TYPO: Menyembunyikan semua box info pembayaran dengan sintaks yang benar
    document.getElementById('qris-box').style.display = 'none';
    document.getElementById('bank-box').style.display = 'none';
    document.getElementById('cash-box').style.display = 'none';

    // Munculkan box spesifik berdasarkan pilihan metode pembayaran customer
    if (metodeBayar === 'QRIS') {
        document.getElementById('qris-box').style.display = 'block';
    } else if (metodeBayar === 'Transfer Bank') {
        document.getElementById('bank-box').style.display = 'block';
    } else if (metodeBayar === 'Bayar di Tempat') {
        document.getElementById('cash-box').style.display = 'block';
    }

    // Tampilkan modal overlay secara utuh
    document.getElementById('modal').classList.add('show');

    // Nomor WhatsApp admin
    const nomorWA = "6287788481808";

    // Template pesan
    const pesan =
        `🌊 *RESERVASI PANTAI DUTA WISATA* 🌊%0A` +
        `==============================%0A` +
        `*Kode Booking:* ${randomCode}%0A%0A` +
        `Halo Admin! Saya ingin melakukan reservasi. Berikut data saya:%0A%0A` +
        `*DATA KUNJUNGAN*%0A` +
        `• *Tanggal Kunjungan:* ${tanggal}%0A` +
        `• *Kategori Tiket:* ${kategori}%0A` +
        `• *Jumlah Peserta:* ${countDewasa} Dewasa, ${countAnak} Anak%0A` +
        `• *Metode Pembayaran:* ${metodeBayar}%0A` +
        `• *Total Bayar:* ${totalHarga}%0A%0A` +
        `==============================%0A` +
        `📋 *BIODATA PEMESAN*%0A` +
        `• *Nama Lengkap:* ${nama}%0A` +
        `• *No. KTP:* [ISI NOMOR KTP ANDA]%0A` +
        `• *Asal Kota:* [ISI KOTA ASAL ANDA]%0A%0A` +
        `==============================%0A` +
        `_Ganti teks dalam [ ] dengan data Anda, lalu kirim pesan ini._`;

    // Buka WhatsApp di tab baru
    window.open(`https://wa.me/${nomorWA}?text=${pesan}`, '_blank');
});
// Fungsi pembantu untuk menyalin nomor rekening bank
function copyRekening() {
    const noRek = document.getElementById('no-rek').innerText.replace(/\s/g, '');
    navigator.clipboard.writeText(noRek).then(() => {
        const btn = document.querySelector('.btn-copy-action');
        btn.innerText = '✅ Tersalin';
        btn.style.background = '#27ae60';
        btn.style.color = '#fff';
        
        setTimeout(() => {
            btn.innerText = '📋 Salin No.Rek';
            btn.style.background = '#eef6fa';
            btn.style.color = 'var(--ocean)';
        }, 2000);
    }).catch(err => {
        alert('Gagal menyalin otomatis, silakan salin manual.');
    });
}

// Perbaikan fungsi tutup modal agar mereset seluruh state layout dengan bersih
function closeModal() {
    document.getElementById('qris-box').style.display = 'none';
    document.getElementById('bank-box').style.display = 'none';
    document.getElementById('cash-box').style.display = 'none';
    document.getElementById('modal').classList.remove('show');
    document.getElementById('bookingForm').reset();
    countDewasa = 1;
    countAnak = 0;
    document.getElementById('count-dewasa').innerText = "1";
    document.getElementById('count-anak').innerText = "0";
    hitungTotal();
}