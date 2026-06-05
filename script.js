// ==========================================================================
// ⚙️ KONFIGURASI NAMA FOTO & TEKS
// ==========================================================================
const fileFotoUtama = 'images/foto1.jpeg'; 
const teksRomantis = "Terima kasih sudah menjadi bagian terindah dari perjalanan hidupku... ❤️";

// ==========================================================================
// LOGIKA UTAMA WEBSITE
// ==========================================================================

// A. SISTEM LOADING SCREEN
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('loading-screen').style.display = 'none';
        document.getElementById('main-content').classList.remove('hidden');
    }, 2500);
});

// B. KONTROL AUDIO/MUSIK
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');

musicBtn.addEventListener('click', () => {
    if (music.paused) { music.play(); musicBtn.innerText = "⏸️ Pause"; } 
    else { music.pause(); musicBtn.innerText = "🎵 Play"; }
});

// C. FITUR INTERAKTIF LUCU: TOMBOL KABUR (MENGHINDAR)
const fleeBtn = document.getElementById('flee-btn');

function kabur() {
    const xMax = window.innerWidth - fleeBtn.offsetWidth - 40;
    const yMax = window.innerHeight - fleeBtn.offsetHeight - 40;
    
    const acakX = Math.abs(Math.random() * xMax);
    const acakY = Math.abs(Math.random() * yMax);
    
    fleeBtn.style.position = 'fixed';
    fleeBtn.style.left = acakX + 'px';
    fleeBtn.style.top = acakY + 'px';
}

fleeBtn.addEventListener('mouseenter', kabur);
fleeBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); 
    kabur();
});

// D. TOMBOL MASUK DIKLIK
const enterBtn = document.getElementById('enter-btn');
enterBtn.addEventListener('click', () => {
    document.getElementById('interactive-section').style.display = 'none';
    document.getElementById('story-content').classList.remove('hidden');
    
    if(music.paused) { music.play(); musicBtn.innerText = "⏸️ Pause"; }
    
    mulaiAnimasiKetik();
    inisialisasiFotoHati();
});

// E. ANIMASI TEKS MENGETIK
let hurufIndex = 0;
function mulaiAnimasiKetik() {
    const targetTeks = document.getElementById('typing-text');
    if (hurufIndex < teksRomantis.length) {
        targetTeks.innerHTML += teksRomantis.charAt(hurufIndex);
        hurufIndex++;
        setTimeout(mulaiAnimasiKetik, 100);
    }
}

// F. ANIMASI FOTO TERBANG DAN BERGABUNG MEMBENTUK HATI
function inisialisasiFotoHati() {
    const wadah = document.getElementById('heart-mosaic');
    const jumlahKepingan = 22; 
    const koordinatHati = [];
    
    for (let t = 0; t < Math.PI * 2; t += (Math.PI * 2) / jumlahKepingan) {
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
        const skala = window.innerWidth < 600 ? 8 : 13;
        koordinatHati.push({ x: x * skala, y: y * skala });
    }

    for (let i = 0; i < jumlahKepingan; i++) {
        const foto = document.createElement('img');
        foto.src = fileFotoUtama;
        foto.className = 'heart-photo-fragment';
        foto.onerror = function() { this.src = 'https://picsum.photos/100/100'; };
        
        const acakX = Math.random() * (window.innerWidth + 200) - 100;
        const acakY = Math.random() * (window.innerHeight + 200) - 100;
        const rotasiAcak = Math.random() * 360;

        foto.style.left = acakX + 'px';
        foto.style.top = acakY + 'px';
        foto.style.transform = `rotate(${rotasiAcak}deg) scale(0.3)`;
        
        wadah.appendChild(foto);

        setTimeout(() => {
            const centerX = wadah.offsetWidth / 2 - (foto.offsetWidth / 2 || 30);
            const centerY = wadah.offsetHeight / 2 - (foto.offsetHeight / 2 || 30);
            
            foto.style.opacity = '1';
            foto.style.left = (centerX + koordinatHati[i].x) + 'px';
            foto.style.top = (centerY + koordinatHati[i].y) + 'px';
            foto.style.transform = `rotate(0deg) scale(1)`; 
        }, 150 + (i * 60)); 
    }
}

// G. FADE IN SAAT SCROLL
const items = document.querySelectorAll('.fade-in');
const pengamatScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if(entry.isIntersecting) { 
            entry.target.classList.add('appear'); 
            observer.unobserve(entry.target); 
        }
    });
}, { threshold: 0.15 });
items.forEach(item => pengamatScroll.observe(item));


// H. CANVAS ANIMASI HUJAN HATI LEBAT + INTERAKTIF PECAH (BURST)
const canvas = document.getElementById('heart-canvas');
const ctx = canvas.getContext('2d');

function aturUkuranCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', aturUkuranCanvas);
aturUkuranCanvas();

let arrayHati = [];
let partikelPecahan = []; // Menyimpan efek serpihan ledakan hati

// Kelas Utama Hati Jatuh
class HatiJatuh {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height; 
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -50 - 20;
        this.size = Math.random() * 14 + 10; 
        this.speedY = Math.random() * 1.5 + 0.8; 
        this.speedX = Math.sin(Math.random() * 2) * 0.4;
        this.rotasi = Math.random() * 360;
        this.kecepatanRotasi = Math.random() * 0.8 - 0.4;
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotasi += this.kecepatanRotasi;
        if (this.y > canvas.height + 20) {
            this.reset();
        }
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotasi * Math.PI) / 180);
        ctx.fillStyle = 'rgba(255, 77, 109, 0.8)'; 
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, 0, 0, this.size);
        ctx.bezierCurveTo(this.size, 0, this.size/2, -this.size/2, 0, 0);
        ctx.fill();
        ctx.restore();
    }
}

// Kelas Partikel Kecil Hasil Ledakan Hati saat disentuh
class PartikelLedakan {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 5 + 3;
        this.speedX = (Math.random() - 0.5) * 6; // Memencar ke kiri/kanan
        this.speedY = (Math.random() - 0.5) * 6; // Memencar ke atas/bawah
        this.opacity = 1;
        this.color = `hsl(${Math.random() * 20 + 340}, 100%, 65%)`; // Variasi warna pink-merah
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= 0.02; // Perlahan menghilang (fade out)
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        // Menggambar serpihan bentuk hati kecil
        ctx.translate(this.x, this.y);
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, 0, 0, this.size);
        ctx.bezierCurveTo(this.size, 0, this.size/2, -this.size/2, 0, 0);
        ctx.fill();
        ctx.restore();
    }
}

// Mengisi 120 Hati Jatuh (Lebih Lebat!)
function buatHujanHati() {
    for (let i = 0; i < 120; i++) { 
        arrayHati.push(new HatiJatuh());
    }
}
buatHujanHati();

// Deteksi Sentuhan atau Klik di Canvas untuk Memecahkan Hati
function cekInteraksiPecah(clickX, clickY) {
    arrayHati.forEach(hati => {
        // Cek jarak radius antara klik user dengan posisi tengah hati jatuh
        const jarak = Math.hypot(hati.x - clickX, hati.y - clickY);
        if (jarak < hati.size + 20) { // Toleransi sentuhan agar mudah diklik
            // Picu ledakan partikel kecil
            for (let i = 0; i < 8; i++) {
                partikelPecahan.push(new PartikelLedakan(hati.x, hati.y));
            }
            // Reset hati yang pecah terbang kembali ke atas layar
            hati.reset();
        }
    });
}

// Event Listener Klik (Laptop) & Sentuh (HP)
canvas.addEventListener('click', (e) => {
    cekInteraksiPecah(e.clientX, e.clientY);
});
canvas.addEventListener('touchstart', (e) => {
    const sentuhan = e.touches;
    cekInteraksiPecah(sentuhan.clientX, sentuhan.clientY);
});

// Loop Animasi Utama Canvas
function loopAnimasi() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Jalankan hujan hati
    arrayHati.forEach(hati => {
        hati.update();
        hati.draw();
    });

    // Jalankan efek partikel pecahan ledakan (jika ada)
    for (let i = partikelPecahan.length - 1; i >= 0; i--) {
        partikelPecahan[i].update();
        partikelPecahan[i].draw();
        if (partikelPecahan[i].opacity <= 0) {
            partikelPecahan.splice(i, 1); // Hapus partikel yang sudah hilang sepenuhnya
        }
    }

    requestAnimationFrame(loopAnimasi);
}
loopAnimasi();