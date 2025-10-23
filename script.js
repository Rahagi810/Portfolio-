// --- Inisialisasi DOM Elements ---
const body = document.body;
const navButtons = document.querySelectorAll('.nav-button');
const popSound = document.getElementById('pop-sound');
const mainContent = document.getElementById('main-content');
const achievement = document.getElementById('achievement');
const initialBubblesOverlay = document.getElementById('initial-bubbles-overlay');
const skillSection = document.getElementById('skill-section');
const floatingEmojisContainer = document.getElementById('floating-emojis-container');
const sections = document.querySelectorAll('.section');

let bubblePopCount = 0;
const MAX_BUBBLE_COUNT = 8;
const BUBBLE_EMOJIS = ["🏀", "🧩", "🎸"]; // Emoji untuk Floating Emojis di Skill

// --- FUNGSI 1: EFEK KURSOR AIR (RIPPLE) ---
document.addEventListener('mousemove', (e) => {
    // Membuat elemen riak
    const ripple = document.createElement('div');
    ripple.className = 'water-ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    body.appendChild(ripple);

    // Hapus riak setelah animasi selesai
    setTimeout(() => {
        ripple.remove();
    }, 800);
});

// --- FUNGSI 2: GELEMBUNG LATAR BELAKANG INTERAKTIF ---
function createBubble(isInitial = false) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';

    // Ukuran gelembung acak (15px - 50px)
    const size = Math.random() * 35 + 15;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;

    // Posisi horizontal acak
    bubble.style.left = `${Math.random() * 100}%`;

    // Durasi animasi acak (untuk variasi gerakan)
    const duration = Math.random() * 10 + 5; // 5s to 15s
    bubble.style.animationDuration = `${duration}s`;

    // Delay acak
    const delay = Math.random() * 5;
    bubble.style.animationDelay = `${delay}s`;

    mainContent.appendChild(bubble);

    // Event Listener untuk POP!
    bubble.addEventListener('click', () => {
        // Mainkan Suara Pop
        popSound.currentTime = 0;
        popSound.play();

        // Efek visual pop
        bubble.classList.add('popped');
        bubblePopCount++;

        // Cek Easter Egg
        if (bubblePopCount === MAX_BUBBLE_COUNT) {
            showAchievement();
        }

        // Hapus elemen setelah animasi pop
        setTimeout(() => {
            bubble.remove();
            // Ganti gelembung yang pecah
            if (!isInitial) createBubble();
        }, 300);
    });

    // Hapus gelembung setelah selesai animasi (jika tidak di-pop)
    setTimeout(() => {
        if (!bubble.classList.contains('popped')) {
            bubble.remove();
            if (!isInitial) createBubble(); // Ganti gelembung
        }
    }, duration * 1000 + delay * 1000 + 100);
}

// Generate sejumlah gelembung latar belakang
for (let i = 0; i < 15; i++) { // 15 gelembung melayang
    createBubble();
}

// --- FUNGSI 3: GELEMBUNG AWAL (PRELOADER) ---
function runInitialBubbles() {
    for (let i = 0; i < 50; i++) { // 50 gelembung untuk preloader
        const bubble = document.createElement('div');
        bubble.className = 'bubble initial-bubble';

        const size = Math.random() * 30 + 5;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}%`;
        bubble.style.bottom = `${Math.random() * 100}vh`; // Mulai dari bawah
        bubble.style.animationDuration = `${Math.random() * 4 + 2}s`;
        bubble.style.animationDelay = `${Math.random() * 2}s`;
        bubble.style.animationIterationCount = '1';
        initialBubblesOverlay.appendChild(bubble);

        // Hapus setelah selesai
        setTimeout(() => {
            bubble.remove();
        }, 5000);
    }

    // Fade out overlay setelah 1.5 detik
    setTimeout(() => {
        initialBubblesOverlay.classList.add('fade-out');
    }, 1500);
}

window.addEventListener('load', runInitialBubbles);

// --- FUNGSI 4: NAVIGASI BUTTON INTERAKTIF (POP + SCROLL) ---
navButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Mainkan Suara Pop
        popSound.currentTime = 0;
        popSound.play();

        // Target section
        const targetId = button.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            // Scroll ke target section
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
        
        // Buat gelembung pop di lokasi tombol
        for(let i=0; i<5; i++) {
            const tempBubble = document.createElement('div');
            tempBubble.className = 'bubble nav-pop-bubble';
            
            const size = Math.random() * 10 + 5;
            tempBubble.style.width = `${size}px`;
            tempBubble.style.height = `${size}px`;
            
            // Posisi relatif terhadap tombol
            const rect = button.getBoundingClientRect();
            tempBubble.style.left = `${rect.left + rect.width / 2 + (Math.random() - 0.5) * 50}px`;
            tempBubble.style.top = `${rect.top + rect.height / 2 + (Math.random() - 0.5) * 50}px`;
            tempBubble.style.position = 'fixed'; // Gunakan fixed agar muncul di sekitar tombol
            tempBubble.style.animation = `bubble-rise 1.5s ease-out forwards`;
            tempBubble.style.opacity = 1;
            tempBubble.style.zIndex = 5000;

            document.body.appendChild(tempBubble);

            setTimeout(() => {
                tempBubble.remove();
            }, 1500);
        }
    });
});


// --- FUNGSI 5: GRADASI WARNA TEKS BERDASARKAN SCROLL ---
// Dan Floating Emojis di Skill Section
function handleScrollEffects() {
    const scrollPosition = window.scrollY;
    const viewportHeight = window.innerHeight;

    // 1. Teks Gradasi (Kebalikan Gradasi Background)
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        // Hitung persentase posisi scroll relatif terhadap section (0 di atas, 1 di bawah)
        let scrollPercent = (scrollPosition + viewportHeight / 2 - sectionTop) / sectionHeight;
        
        // Pastikan nilai antara 0 dan 1
        scrollPercent = Math.max(0, Math.min(1, scrollPercent)); 

        // Teks harus semakin TERANG (putih) seiring kedalaman scroll (biru gelap)
        // Gradasi Teks: Gelap (atas) -> Terang (bawah)
        // Kita gunakan linear interpolation untuk menentukan kecerahan
        
        // Tentukan kecerahan teks. 0 = gelap, 1 = terang
        // Karena scrollPercent > 0 di bawah, teks akan menjadi lebih terang di bawah
        const brightness = scrollPercent; 
        
        // Hapus semua class warna teks
        section.querySelectorAll('*').forEach(el => {
            el.classList.remove('light-text', 'medium-text');
        });

        // Terapkan class warna teks ke elemen penting di section
        const elementsToColor = [section.querySelector('h2'), ...section.querySelectorAll('p, strong, a, h3')];

        elementsToColor.forEach(el => {
            if (el) {
                // Di bagian atas (biru cerah), teks gelap (default), di bawah (biru gelap), teks terang/putih
                if (brightness > 0.7) {
                    el.classList.add('light-text'); // Putih
                } else if (brightness > 0.4) {
                    el.classList.add('medium-text'); // Abu-abu terang
                }
                // Jika brightness < 0.4, gunakan warna teks default (gelap)
            }
        });
    });

    // 2. Floating Emojis di Skill Section (Fade In/Out)
    const skillRect = skillSection.getBoundingClientRect();
    const isSkillVisible = skillRect.top < viewportHeight && skillRect.bottom > 0;
    
    if (isSkillVisible && floatingEmojisContainer.children.length === 0) {
        // Munculkan emojis
        createFloatingEmojis();
    } else if (!isSkillVisible && floatingEmojisContainer.children.length > 0) {
        // Hilangkan emojis (Fade Away)
        Array.from(floatingEmojisContainer.children).forEach(el => {
            el.style.opacity = 0;
            // Hapus elemen setelah fade
            setTimeout(() => el.remove(), 500);
        });
    }
}

window.addEventListener('scroll', handleScrollEffects);
// Panggil sekali untuk inisialisasi teks
window.addEventListener('load', handleScrollEffects);

// --- FUNGSI 6: EASTER EGG (ACHIEVEMENT) ---
function showAchievement() {
    achievement.classList.add('achievement-visible');
    // Hilangkan achievement setelah 5 detik
    setTimeout(() => {
        achievement.classList.remove('achievement-visible');
    }, 5000);
}

// --- FUNGSI 7: FLOATING EMOJIS KHUSUS SKILL ---
function createFloatingEmojis() {
    for (let i = 0; i < 10; i++) { // 10 emoji melayang
        const emoji = document.createElement('div');
        emoji.className = 'floating-emoji';
        emoji.textContent = BUBBLE_EMOJIS[i % BUBBLE_EMOJIS.length];

        // Posisi dan ukuran acak
        emoji.style.left = `${Math.random() * 100}%`;
        emoji.style.top = `${Math.random() * 100}%`;
        emoji.style.fontSize = `${Math.random() * 2 + 1.5}rem`;
        emoji.style.opacity = 0.5;
        emoji.style.animationDuration = `${Math.random() * 15 + 10}s`;
        emoji.style.animationDelay = `-${Math.random() * 10}s`; // Agar sudah bergerak saat muncul

        floatingEmojisContainer.appendChild(emoji);
        
        // Fade in
        setTimeout(() => {
            emoji.style.opacity = 0.5; 
        }, 10); 
    }
}
// Dapatkan elemen audio dan elemen yang ingin diberi efek
const hoverAudio = document.getElementById('hoverSound');
const button = document.getElementById('myButton'); 

// FUNGSI UNTUK MEMUTAR SUARA
function playHoverSound() {
    // 1. Reset waktu suara ke awal (0)
    // Ini PENTING agar suara bisa dimainkan kembali dengan cepat,
    // bahkan jika suara sebelumnya belum selesai.
    hoverAudio.currentTime = 0; 

    // 2. Mainkan suara
    hoverAudio.play();
}

// Tambahkan event listener untuk event 'mouseover' (saat kursor masuk)
button.addEventListener('mouseover', playHoverSound); 

// Opsional: Jika Anda ingin suara berhenti saat kursor menjauh (mouseout)
// button.addEventListener('mouseout', () => {
//     hoverAudio.pause();
//     hoverAudio.currentTime = 0;
// });
