// --- AUDIO SYSTEM (Procedural Synth) ---
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

function playSound(type) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'correct') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.1);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc.start(now); osc.stop(now + 0.3);
    } else if (type === 'wrong') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.3);
        gainNode.gain.setValueAtTime(0.2, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.start(now); osc.stop(now + 0.4);
    } else if (type === 'pickup') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
        osc.start(now); osc.stop(now + 0.2);
    } else if (type === 'keyspawn') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.linearRampToValueAtTime(900, now + 0.3);
        gainNode.gain.setValueAtTime(0.2, now);
        gainNode.gain.linearRampToValueAtTime(0.01, now + 0.5);
        osc.start(now); osc.stop(now + 0.5);
    } else if (type === 'win') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.setValueAtTime(600, now + 0.15);
        osc.frequency.setValueAtTime(800, now + 0.3);
        osc.frequency.setValueAtTime(1200, now + 0.45);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.linearRampToValueAtTime(0.01, now + 1.0);
        osc.start(now); osc.stop(now + 1.0);
    }
}

// --- LOGIKA & SOAL ---
const bankSoal = [
   [
    { q: "Apa istilah ilmiah untuk kenakalan remaja?", opts: ["Juvenile delinquency", "Social deviation", "Peer pressure"], a: 0 },
    { q: "Penyimpangan yang bersifat sementara dan tidak berulang disebut?", opts: ["Penyimpangan primer", "Penyimpangan sekunder", "Penyimpangan kelompok"], a: 0 },
    { q: "Penyimpangan yang dilakukan secara berulang dan menjadi gaya hidup disebut?", opts: ["Penyimpangan individu", "Penyimpangan primer", "Penyimpangan sekunder"], a: 2 },
    { q: "Mana yang termasuk contoh penyimpangan sekunder pada remaja?", opts: ["Terlambat masuk sekolah sekali", "Kecanduan narkoba dan mencuri", "Membantah perintah orang tua"], a: 1 },
    { q: "Faktor internal pemicu kenakalan remaja adalah?", opts: ["Lingkungan rumah yang tidak harmonis", "Krisis identitas dan kontrol diri lemah", "Pengaruh tayangan media sosial"], a: 1 },
    { q: "Penyebab kenakalan remaja dari faktor keluarga biasanya karena?", opts: ["Keluarga yang terlalu protektif", "Kondisi keluarga yang broken home", "Uang saku yang terlalu banyak"], a: 1 },
    { q: "Teori yang menyatakan penyimpangan terjadi karena pemberian julukan negatif adalah?", opts: ["Teori Labelling", "Teori Konflik", "Teori Anomi"], a: 0 },
    { q: "Zat adiktif dalam rokok yang menyebabkan kecanduan adalah?", opts: ["Tar", "Nikotin", "Karbon monoksida"], a: 1 },
    { q: "Dampak fisik yang paling terlihat dari penyalahgunaan narkoba adalah?", opts: ["Pikiran menjadi lebih fokus", "Penurunan berat badan drastis dan lemas", "Nafsu makan meningkat tajam"], a: 1 },
    { q: "Tindakan merundung teman di sekolah (bullying) termasuk jenis penyimpangan?", opts: ["Penyimpangan kelompok", "Penyimpangan individu/sosial", "Penyimpangan situasional"], a: 1 },
    { q: "Apa dampak psikologis utama pada korban bullying?", opts: ["Menjadi lebih berani", "Trauma, cemas, dan depresi", "Prestasi belajar meningkat"], a: 1 },
    { q: "Perilaku seks bebas pada remaja melanggar norma apa saja?", opts: ["Hukum dan ekonomi", "Agama, kesusilaan, dan kesopanan", "Hukum adat saja"], a: 1 },
    { q: "Mengonsumsi minuman keras melanggar hukum karena dapat memicu?", opts: ["Kreativitas berpikir", "Tindakan kriminal dan kecelakaan", "Kesehatan jantung"], a: 1 },
    { q: "Aksi corat-coret fasilitas umum tanpa izin disebut?", opts: ["Vandalisme", "Seni jalanan", "Kriminalitas"], a: 0 },
    { q: "Balap liar di kalangan remaja dikategorikan penyimpangan karena?", opts: ["Menggunakan motor murah", "Membahayakan diri sendiri dan pengguna jalan", "Dilakukan di malam hari"], a: 1 },
    { q: "Menonton konten pornografi bagi remaja dapat merusak fungsi otak bagian?", opts: ["Prefrontal Cortex (PFC)", "Otak kecil", "Batang otak"], a: 0 },
    { q: "Penyimpangan yang dilakukan bersama-sama oleh suatu geng remaja disebut?", opts: ["Penyimpangan individu", "Penyimpangan kelompok", "Penyimpangan campuran"], a: 1 },
    { q: "Cabut sekolah pada jam pelajaran tanpa izin disebut tindakan?", opts: ["Bolos", "Dispensasi", "Skorsing"], a: 0 },
    { q: "Salah satu upaya preventif (pencegahan) kenakalan remaja adalah?", opts: ["Menangkap remaja yang balap liar", "Memberikan penyuluhan bahaya narkoba", "Memasukkan remaja nakal ke penjara"], a: 1 },
    { q: "Upaya represif untuk mengatasi kenakalan remaja contohnya adalah?", opts: ["Memberikan sanksi hukum sesuai aturan", "Mengajak remaja berdialog", "Membuat poster antinarkoba"], a: 0 },
    { q: "Apa peran utama sekolah dalam mencegah penyimpangan remaja?", opts: ["Menghukum siswa seberat-beratnya", "Memberikan pendidikan karakter dan BK", "Melarang siswa membawa uang"], a: 1 },
    { q: "Pengaruh negatif teman sebaya yang memaksa untuk ikut menyimpang disebut?", opts: ["Peer pressure (tekanan teman)", "Peer support", "Social bonding"], a: 0 },
    { q: "Penyimpangan berupa judi online di kalangan remaja dipicu oleh?", opts: ["Keinginan cepat kaya secara instan", "Kurangnya fasilitas olahraga", "Tugas sekolah yang menumpuk"], a: 0 },
    { q: "Tawuran antar pelajar biasanya dipicu oleh masalah sepele, yang menunjukkan?", opts: ["Remaja sangat solider", "Remaja kekurangan tempat bermain", "Emosi remaja yang labil dan mudah terprovokasi"], a: 2 },
    { q: "Tindakan menyebarkan berita bohong (hoax) di medsos oleh remaja melanggar UU?", opts: ["UU ITE", "UU Pornografi", "UU Narkotika"], a: 0 },
    { q: "Penyimpangan remaja yang berupa pencurian umumnya berawal dari?", opts: ["Gaya hidup mewah yang tidak modal", "Kebutuhan pokok yang kurang", "Perintah dari orang tua"], a: 0 },
    { q: "Norma utama yang menjadi benteng pertama remaja dari penyimpangan adalah?", opts: ["Norma hukum", "Norma agama", "Norma kesopanan"], a: 1 },
    { q: "Sikap menutup diri, murung, dan sering mengurung diri di kamar bisa jadi gejala?", opts: ["Remaja yang mandiri", "Depresi atau kecanduan gadget/narkoba", "Remaja yang rajin belajar"], a: 1 },
    { q: "Apa dampak masa depan bagi remaja yang terlibat kriminalitas berat?", opts: ["Mudah mendapatkan pekerjaan", "Masa depan suram dan rekam jejak kriminal", "Mendapat penghargaan masyarakat"], a: 1 },
    { q: "Mengapa pemanfaatan waktu luang dengan hobi positif itu penting?", opts: ["Agar tidak punya waktu untuk belajar", "Untuk meminimalkan peluang berbuat menyimpang", "Agar dipuji oleh guru sekolah"], a: 1 }
]
];

// Flatten bankSoal to a simple questions array
const allQuestions = [].concat(...bankSoal);

let gameState = 'MENU';
let timeElapsed = 0;
let timerInterval = null;

let correctAnswersCount = 0;
let keysNeeded = 10;
let hasDoorKey = false;
let keySpawned = false;
let activeChest = null;
let keyEntity = null;
let lives = 3;

// Pengaturan Labirin
let gridSize = 41; 
let mazeGrid = [];
let tileSize = 0;

let player = {
    x: 1.5, y: 1.5,
    vx: 0, vy: 0,
    speed: 0.05,      // Akselerasi player
    maxSpeed: 0.1,   // Kecepatan maksimum player
    friction: 0.8,
    radius: 0.35,
    animTime: 0
};

let door = { r: 0, c: 0 };
let chests = [];
let ghosts = []; // Array untuk menampung 3 hantu

// Input
const keys = { w: false, a: false, s: false, d: false };

// DOM Elements
const screenMenu = document.getElementById('main-menu');
const screenGame = document.getElementById('game-screen');
const modalQuestion = document.getElementById('question-modal');
const modalTrap = document.getElementById('trap-modal'); 
const modalResult = document.getElementById('result-modal');
const hudTimer = document.getElementById('hud-timer');
const hudQuests = document.getElementById('hud-quests');
const hudMessage = document.getElementById('hud-message');
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d', { alpha: false });
ctx.imageSmoothingEnabled = false;

// Events
document.getElementById('btn-start').addEventListener('click', () => {
    initAudio();
    startGame();
});
document.getElementById('btn-res-action').addEventListener('click', () => {
    modalResult.classList.remove('active');
    screenMenu.classList.add('active');
    screenGame.classList.remove('active');
});

// Touch controls 
document.querySelectorAll('.mobile-only button').forEach(btn => {
    btn.addEventListener('touchstart', (e) => {
        let dir = e.target.getAttribute('data-dir');
        if (dir === 'up') keys.w = true;
        if (dir === 'down') keys.s = true;
        if (dir === 'left') keys.a = true;
        if (dir === 'right') keys.d = true;
    });
    btn.addEventListener('touchend', (e) => {
        let dir = e.target.getAttribute('data-dir');
        if (dir === 'up') keys.w = false;
        if (dir === 'down') keys.s = false;
        if (dir === 'left') keys.a = false;
        if (dir === 'right') keys.d = false;
    });
});

window.addEventListener('keydown', (e) => {
    let k = e.key.toLowerCase();
    if (k === 'w' || e.key === 'ArrowUp') keys.w = true;
    if (k === 'a' || e.key === 'ArrowLeft') keys.a = true;
    if (k === 's' || e.key === 'ArrowDown') keys.s = true;
    if (k === 'd' || e.key === 'ArrowRight') keys.d = true;
});
window.addEventListener('keyup', (e) => {
    let k = e.key.toLowerCase();
    if (k === 'w' || e.key === 'ArrowUp') keys.w = false;
    if (k === 'a' || e.key === 'ArrowLeft') keys.a = false;
    if (k === 's' || e.key === 'ArrowDown') keys.s = false;
    if (k === 'd' || e.key === 'ArrowRight') keys.d = false;
});
window.addEventListener('resize', resizeCanvas);

// --- Game Control ---
function startGame() {
    timeElapsed = 0;
    correctAnswersCount = 0;
    hasDoorKey = false;
    keySpawned = false;
    keyEntity = null;
    lives = 3;

    screenMenu.classList.remove('active');
    screenGame.classList.add('active');

    player.x = 1.5;
    player.y = 1.5;
    player.vx = 0;
    player.vy = 0;

    generateMaze();
    placeEntities();

    updateHUD();
    resizeCanvas();

    gameState = 'PLAYING';
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (gameState === 'PLAYING') {
            timeElapsed++;
            updateHUD();
        }
    }, 1000);

    requestAnimationFrame(renderLoop);
}

function updateHUD() {
    let m = Math.floor(timeElapsed / 60).toString().padStart(2, '0');
    let s = (timeElapsed % 60).toString().padStart(2, '0');
    hudTimer.innerText = `${m}:${s}`;

    document.getElementById('hud-lives').innerText = "❤️".repeat(lives);

    if (!keySpawned && !hasDoorKey) {
        hudQuests.innerText = `${correctAnswersCount}/${keysNeeded} SOAL`;
        hudQuests.className = "text-yellow";
        hudMessage.innerText = "CARI PETI SOAL!";
        hudMessage.className = "hud-item hud-msg text-yellow";
    } else if (keySpawned && !hasDoorKey) {
        hudQuests.innerText = "KUNCI MUNCUL!";
        hudQuests.className = "text-yellow";
        hudMessage.innerText = "CARI KUNCI!";
        hudMessage.className = "hud-item hud-msg text-red";
    } else if (hasDoorKey) {
        hudQuests.innerText = "KUNCI DIDAPAT!";
        hudQuests.className = "text-green";
        hudMessage.innerText = "MENUJU PINTU!";
        hudMessage.className = "hud-item hud-msg text-green";
    }
}

// --- Maze Gen ---
function generateMaze() {
    mazeGrid = [];
    for (let r = 0; r < gridSize; r++) mazeGrid.push(new Array(gridSize).fill(1));

    const dirs = [[-2, 0], [2, 0], [0, -2], [0, 2]];
    function carve(r, c) {
        mazeGrid[r][c] = 0;
        dirs.sort(() => Math.random() - 0.5);
        for (let d of dirs) {
            let nr = r + d[0];
            let nc = c + d[1];
            if (nr > 0 && nr < gridSize - 1 && nc > 0 && nc < gridSize - 1 && mazeGrid[nr][nc] === 1) {
                mazeGrid[r + d[0] / 2][c + d[1] / 2] = 0;
                carve(nr, nc);
            }
        }
    }
    carve(1, 1);

    for (let r = 2; r < gridSize - 2; r += 2) {
        for (let c = 2; c < gridSize - 2; c += 2) {
            if (mazeGrid[r][c] === 1 && Math.random() < 0.25) { 
                mazeGrid[r][c] = 0;
            }
        }
    }
}

function placeEntities() {
    door = { r: gridSize - 2, c: gridSize - 2 };
    mazeGrid[door.r][door.c] = 0;

    let spots = [];
    for (let r = 1; r < gridSize - 1; r++) {
        for (let c = 1; c < gridSize - 1; c++) {
            if (mazeGrid[r][c] === 0) {
                if (r < 6 && c < 6) continue; 
                if (r > gridSize - 5 && c > gridSize - 5) continue;
                spots.push({ r, c });
            }
        }
    }

    spots.sort(() => Math.random() - 0.5);

    chests = [];
    // spawn lebih banyak peti awal agar pemain punya kesempatan menjawab sampai 10 soal
    for (let i = 0; i < 12; i++) {
        if (spots.length > 0) {
            let sp = spots.pop();
            chests.push({ r: sp.r, c: sp.c, active: true });
        }
    }

    // Spawn 3 Hantu lambat yang bisa menembus dinding
    ghosts = [];
    for (let i = 0; i < 2; i++) {
        if (spots.length > 0) {
            let sp = spots.pop();
            ghosts.push({ 
                x: sp.c + 0.5, 
                y: sp.r + 0.5, 
                speed: 0.02, // Diperlambat secara konstan agar adil (kecepatan max player = 0.08)
                active: true 
            });
        }
    }
}

function spawnKeyRemote() {
    playSound('keyspawn');
    keySpawned = true;
    let pR = Math.floor(player.y);
    let pC = Math.floor(player.x);

    let candidates = [];
    for (let r = 1; r < gridSize - 1; r++) {
        for (let c = 1; c < gridSize - 1; c++) {
            if (mazeGrid[r][c] === 0) {
                let dist = Math.abs(r - pR) + Math.abs(c - pC);
                if (dist > 15) candidates.push({ r, c, dist });
            }
        }
    }

    candidates.sort((a, b) => b.dist - a.dist);
    let maxChecks = Math.min(5, candidates.length);
    if (maxChecks > 0) {
        let chosen = candidates[Math.floor(Math.random() * maxChecks)];
        keyEntity = { r: chosen.r, c: chosen.c, active: true };
    } else {
        keyEntity = { r: door.r, c: door.c, active: true };
    }
    updateHUD();
}

function spawnRandomChest() {
    let pR = Math.floor(player.y);
    let pC = Math.floor(player.x);
    let candidates = [];
    for (let r = 1; r < gridSize - 1; r++) {
        for (let c = 1; c < gridSize - 1; c++) {
            if (mazeGrid[r][c] === 0) {
                let occupied = false;
                for (let ch of chests) if (ch.active && ch.r === r && ch.c === c) { occupied = true; break; }
                if (occupied) continue;
                let dist = Math.abs(r - pR) + Math.abs(c - pC);
                if (dist > 3) candidates.push({ r, c, dist });
            }
        }
    }
    if (candidates.length === 0) return;
    candidates.sort((a, b) => b.dist - a.dist);
    let maxChecks = Math.min(8, candidates.length);
    let chosen = candidates[Math.floor(Math.random() * maxChecks)];
    chests.push({ r: chosen.r, c: chosen.c, active: true });
    updateHUD();
}

// --- Scroll Engine (Camera) ---
let camera = { x: 0, y: 0 };
let viewportTiles = 15;

// --- Physics ---
function isWall(tc, tr) {
    if (tc < 0 || tc >= gridSize || tr < 0 || tr >= gridSize) return true;
    return mazeGrid[tr][tc] === 1;
}

function updatePhysics() {
    if (gameState !== 'PLAYING') return;

    // Pergerakan Player
    if (keys.w) player.vy -= player.speed;
    if (keys.s) player.vy += player.speed;
    if (keys.a) player.vx -= player.speed;
    if (keys.d) player.vx += player.speed;

    player.vx *= player.friction;
    player.vy *= player.friction;

    if (player.vx > player.maxSpeed) player.vx = player.maxSpeed;
    if (player.vx < -player.maxSpeed) player.vx = -player.maxSpeed;
    if (player.vy > player.maxSpeed) player.vy = player.maxSpeed;
    if (player.vy < -player.maxSpeed) player.vy = -player.maxSpeed;

    let shrink = 0.05;

    // Tabrakan Player Sumbu X
    let nextX = player.x + player.vx;
    let leftTileX = Math.floor(nextX - player.radius + shrink);
    let rightTileX = Math.floor(nextX + player.radius - shrink);
    let topTileY = Math.floor(player.y - player.radius + shrink);
    let botTileY = Math.floor(player.y + player.radius - shrink);

    if (player.vx > 0) {
        if (isWall(rightTileX, topTileY) || isWall(rightTileX, botTileY)) {
            nextX = rightTileX - player.radius;
            player.vx = 0;
        }
    } else if (player.vx < 0) {
        if (isWall(leftTileX, topTileY) || isWall(leftTileX, botTileY)) {
            nextX = leftTileX + 1 + player.radius;
            player.vx = 0;
        }
    }
    player.x = nextX;

    // Tabrakan Player Sumbu Y
    let nextY = player.y + player.vy;
    leftTileX = Math.floor(player.x - player.radius + shrink);
    rightTileX = Math.floor(player.x + player.radius - shrink);
    topTileY = Math.floor(nextY - player.radius + shrink);
    botTileY = Math.floor(nextY + player.radius - shrink);

    if (player.vy > 0) {
        if (isWall(leftTileX, botTileY) || isWall(rightTileX, botTileY)) {
            nextY = botTileY - player.radius;
            player.vy = 0;
        }
    } else if (player.vy < 0) {
        if (isWall(leftTileX, topTileY) || isWall(rightTileX, topTileY)) {
            nextY = topTileY + 1 + player.radius;
            player.vy = 0;
        }
    }
    player.y = nextY;

    if (Math.abs(player.vx) > 0.01 || Math.abs(player.vy) > 0.01) {
        player.animTime += 0.2;
    } else {
        player.animTime = 0;
    }

    // Pergerakan Hantu: MENEMBUS DINDING & LEBIH LAMBAT
    for (let g of ghosts) {
        if (!g.active) continue;

        // Ambil vektor jarak menuju koordinat player
        let dx = player.x - g.x;
        let dy = player.y - g.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0.05) {
            // Normalisasi pergerakan langsung lurus melewati rintangan apa saja
            g.x += (dx / distance) * g.speed;
            g.y += (dy / distance) * g.speed;
        }
    }

    checkEntities();
}

function checkEntities() {
    let pC = Math.floor(player.x);
    let pR = Math.floor(player.y);

    function hitTile(tc, tr) {
        let dx = player.x - (tc + 0.5);
        let dy = player.y - (tr + 0.5);
        return (Math.sqrt(dx * dx + dy * dy) < 0.5);
    }

    // Peti Soal
    for (let ch of chests) {
        if (ch.active && hitTile(ch.c, ch.r)) {
            playSound('pickup');
            triggerQuestion(ch);
            return;
        }
    }

    // Hitbox Hantu
    for (let g of ghosts) {
        if (g.active) {
            let dx = player.x - g.x;
            let dy = player.y - g.y;
            if (Math.sqrt(dx * dx + dy * dy) < 0.5) { 
                playSound('wrong');
                triggerGhostCatch(g);
                return;
            }
        }
    }

    // Kunci
    if (keySpawned && keyEntity && keyEntity.active && hitTile(keyEntity.c, keyEntity.r)) {
        playSound('correct');
        keyEntity.active = false;
        hasDoorKey = true;
        updateHUD();
    }

    // Pintu Keluar
    if (pR === door.r && pC === door.c) {
        if (hasDoorKey) {
            playSound('win');
            gameState = 'END';
            clearInterval(timerInterval);
            let m = Math.floor(timeElapsed / 60).toString().padStart(2, '0');
            let s = (timeElapsed % 60).toString().padStart(2, '0');
            document.getElementById('res-text').innerText = `Selesai dalam: ${m}:${s}`;
            modalResult.classList.add('active');
        }
    }
}

function triggerGhostCatch(ghost) {
    gameState = 'TRAPPED';
    lives--;
    updateHUD();

    // Teleportasi hantu menjauh saat player tertangkap
    let placed = false;
    while (!placed) {
        let rx = Math.floor(Math.random() * (gridSize - 4)) + 2;
        let ry = Math.floor(Math.random() * (gridSize - 4)) + 2;
        if (mazeGrid[ry][rx] === 0 && Math.abs(rx - player.x) > 12) {
            ghost.x = rx + 0.5;
            ghost.y = ry + 0.5;
            placed = true;
        }
    }

    keys.w = keys.a = keys.s = keys.d = false;
    player.vx = player.vy = 0;

    let mt = modalTrap.querySelector('h2');
    let pMsg = modalTrap.querySelector('p');

    if (lives <= 0) {
        mt.innerText = "NYAWA HABIS!";
        pMsg.innerText = "Kamu telah ditangkap Hantu! Game Over.";
    } else {
        mt.innerText = "DITANGKAP HANTU!";
        pMsg.innerText = "Nyawa Berkurang! Hantu diteleportasi menjauh.";
    }

    modalTrap.classList.add('active');

    setTimeout(() => {
        modalTrap.classList.remove('active');
        if (lives <= 0) {
            document.getElementById('res-title').innerText = "GAME OVER";
            document.getElementById('res-title').className = "text-red mb-2";
            document.getElementById('res-text').innerText = "Nyawa kamu habis ditangkap hantu.";
            clearInterval(timerInterval);
            modalResult.classList.add('active');
            gameState = 'END';
        } else {
            gameState = 'PLAYING';
        }
    }, 2000);
}

// --- Question ---
function triggerQuestion(chestObj) {
    gameState = 'Q_MODAL';
    activeChest = chestObj;

    keys.w = keys.a = keys.s = keys.d = false;
    player.vx = player.vy = 0;

    let qObj = allQuestions[Math.floor(Math.random() * allQuestions.length)];

    let qc = document.getElementById('q-counter');
    qc.innerText = `JAWAB SOAL UNTUK BUKA PETI!`;
    qc.className = "text-yellow mb-2";

    document.getElementById('q-text').innerText = qObj.q;
    let optsDiv = document.getElementById('q-options');
    optsDiv.innerHTML = '';

    qObj.opts.forEach((optStr, idx) => {
        let btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = optStr;
        btn.onclick = () => handleAnswer(idx, qObj.a, btn);
        optsDiv.appendChild(btn);
    });

    modalQuestion.classList.add('active');
}

function handleAnswer(selIdx, curIdx, btn) {
    const btns = document.querySelectorAll('.option-btn');
    btns.forEach(b => b.onclick = null);

    if (selIdx === curIdx) {
        playSound('pickup');
        btn.classList.add('correct');
        document.getElementById('q-counter').innerText = "BENAR! PETI TERBUKA.";
        document.getElementById('q-counter').className = "text-green mb-2";

        setTimeout(() => {
            correctAnswersCount++;
            activeChest.active = false;

            if (correctAnswersCount >= keysNeeded && !keySpawned) {
                spawnKeyRemote();
            }
            updateHUD();
            modalQuestion.classList.remove('active');
            gameState = 'PLAYING';
        }, 1200);
    } else {
        playSound('wrong');
        btn.classList.add('wrong');
        btns[curIdx].classList.add('correct');
        document.getElementById('q-counter').innerText = "SALAH! +15 Detik & Teleport!!";
        document.getElementById('q-counter').className = "text-red mb-2";

        setTimeout(() => {
            timeElapsed += 15;
            player.x = 1.5;
            player.y = 1.5;
            updateHUD();
            // Saat salah, beri kemungkinan peti lain muncul secara acak
            if (Math.random() < 0.6) spawnRandomChest();
            modalQuestion.classList.remove('active');
            gameState = 'PLAYING';
        }, 2000);
    }
}

// --- Render Visuals ---
function resizeCanvas() {
    const parent = canvas.parentElement;
    let minD = Math.min(parent.clientWidth, parent.clientHeight) - 5;
    canvas.width = minD;
    canvas.height = minD;

    tileSize = canvas.width / viewportTiles;

    ctx.imageSmoothingEnabled = false;
    if (gameState !== 'PLAYING') renderFull();
}

function renderFull() {
    ctx.fillStyle = "#0b110f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let targetCamX = player.x - viewportTiles / 2;
    let targetCamY = player.y - viewportTiles / 2;

    if (targetCamX < 0) targetCamX = 0;
    if (targetCamY < 0) targetCamY = 0;
    if (targetCamX > gridSize - viewportTiles) targetCamX = gridSize - viewportTiles;
    if (targetCamY > gridSize - viewportTiles) targetCamY = gridSize - viewportTiles;

    camera.x += (targetCamX - camera.x) * 0.1;
    camera.y += (targetCamY - camera.y) * 0.1;

    ctx.save();
    ctx.translate(-camera.x * tileSize, -camera.y * tileSize);

    let startC = Math.max(0, Math.floor(camera.x) - 1);
    let startR = Math.max(0, Math.floor(camera.y) - 1);
    let endC = Math.min(gridSize, startC + viewportTiles + 3);
    let endR = Math.min(gridSize, startR + viewportTiles + 3);

    for (let r = startR; r < endR; r++) {
        for (let c = startC; c < endC; c++) {
            if (mazeGrid[r][c] === 1) {
                drawBrickWall(c * tileSize, r * tileSize, tileSize);
            }
        }
    }

    drawDoor(door.c * tileSize, door.r * tileSize, tileSize, hasDoorKey);

    for (let ch of chests) {
        if (ch.active) drawChest(ch.c * tileSize, ch.r * tileSize, tileSize);
    }

    if (keySpawned && keyEntity && keyEntity.active) {
        drawKey(keyEntity.c * tileSize, keyEntity.r * tileSize, tileSize);
    }

    for (let g of ghosts) {
        if (g.active) drawGhost((g.x - 0.5) * tileSize, (g.y - 0.5) * tileSize, tileSize);
    }

    drawPlayer((player.x - 0.5) * tileSize, (player.y - 0.5) * tileSize, tileSize);

    ctx.restore();
}

function drawBrickWall(x, y, s) {
    ctx.fillStyle = "#212529";
    ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(s), Math.ceil(s));
    ctx.fillStyle = "#111417";
    ctx.fillRect(Math.floor(x), Math.floor(y + s * 0.4), Math.ceil(s), Math.ceil(s * 0.1));
    ctx.fillRect(Math.floor(x + s * 0.4), Math.floor(y), Math.ceil(s * 0.1), Math.ceil(s * 0.4));
    ctx.fillRect(Math.floor(x + s * 0.8), Math.floor(y + s * 0.5), Math.ceil(s * 0.1), Math.ceil(s * 0.5));
}

function drawDoor(x, y, s, hasKeyLocal) {
    ctx.fillStyle = hasKeyLocal ? "#22c55e" : "#eab308";
    ctx.fillRect(Math.floor(x + s * 0.1), Math.floor(y + s * 0.1), Math.ceil(s * 0.8), Math.ceil(s * 0.9));
    ctx.fillStyle = "#000";
    ctx.fillRect(Math.floor(x + s * 0.7), Math.floor(y + s * 0.5), Math.ceil(s * 0.1), Math.ceil(s * 0.1));
}

function drawChest(x, y, s) {
    ctx.fillStyle = "#b45309";
    ctx.fillRect(Math.floor(x + s * 0.15), Math.floor(y + s * 0.25), Math.ceil(s * 0.7), Math.ceil(s * 0.6));
    ctx.fillStyle = "#fcd34d";
    ctx.fillRect(Math.floor(x + s * 0.15), Math.floor(y + s * 0.4), Math.ceil(s * 0.7), Math.ceil(s * 0.1));
}

function drawKey(x, y, s) {
    let bounce = Math.sin(Date.now() * 0.005) * (s * 0.1);
    ctx.fillStyle = "#fcd34d";
    ctx.fillRect(Math.floor(x + s * 0.3), Math.floor(y + s * 0.3 + bounce), Math.ceil(s * 0.4), Math.ceil(s * 0.15));
    ctx.fillRect(Math.floor(x + s * 0.6), Math.floor(y + s * 0.45 + bounce), Math.ceil(s * 0.1), Math.ceil(s * 0.2));
}

function drawGhost(x, y, s) {
    let px = Math.floor(x); let py = Math.floor(y);
    let pd = Math.ceil(s);

    // Memberikan opacity/transparansi (0.5) agar efek hantu tembus pandang terlihat keren saat melewati tembok
    ctx.fillStyle = "rgba(165, 243, 252, 0.5)"; 
    let bounce = Math.sin(Date.now() * 0.005) * (pd * 0.1);
    let by = py + bounce;

    ctx.beginPath();
    ctx.arc(px + pd / 2, by + pd * 0.4, pd * 0.3, Math.PI, 0);
    ctx.fillRect(px + pd * 0.2, Math.floor(by + pd * 0.4), Math.ceil(pd * 0.6), Math.ceil(pd * 0.4));
    ctx.fill();

    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(px + pd * 0.35, by + pd * 0.35, pd * 0.1, pd * 0.1);
    ctx.fillRect(px + pd * 0.55, by + pd * 0.35, pd * 0.1, pd * 0.1);
}

function drawPlayer(x, y, s) {
    let px = Math.floor(x); let py = Math.floor(y);
    let pd = Math.ceil(s);

    let bounce = 0;
    let legOffset = 0;
    if (player.animTime > 0) {
        bounce = Math.sin(player.animTime) > 0 ? -pd * 0.08 : 0;
        legOffset = Math.sin(player.animTime) > 0 ? pd * 0.08 : -pd * 0.08;
    }

    let by = py + bounce;

    ctx.fillStyle = "#fca5a5";
    ctx.fillRect(px + pd * 0.3, by + pd * 0.1, pd * 0.4, pd * 0.4);
    ctx.fillStyle = "#3b82f6";
    ctx.fillRect(px + pd * 0.2, by + pd * 0.5, pd * 0.6, pd * 0.3);
    ctx.fillStyle = "#1e3a8a";
    ctx.fillRect(px + pd * 0.2, Math.floor(py + pd * 0.8 + legOffset / 2), Math.floor(pd * 0.25), Math.ceil(pd * 0.2));
    ctx.fillRect(px + pd * 0.55, Math.floor(py + pd * 0.8 - legOffset / 2), Math.floor(pd * 0.25), Math.ceil(pd * 0.2));
}

function renderLoop() {
    updatePhysics();
    if (gameState === 'PLAYING' || gameState === 'TRAPPED') {
        renderFull();
    }
    requestAnimationFrame(renderLoop);
}