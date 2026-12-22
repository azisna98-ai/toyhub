/* =========================================
   TOYHUB PRODUCT & CATEGORY DATA
   KONSEP: MAINAN EDUKASI (60 PRODUK, 4 KATEGORI)
   ========================================= */

const PRODUCTS_STORAGE_KEY = 'toyhub_edu_products_v4';

// Daftar 4 Kategori Resmi Mainan Edukasi ToyHub
const TOYHUB_CATEGORIES = [
  { name: 'Montessori & Kayu', icon: '🪵', bg: '#E0F2FE', accent: '#38BDF8' },
  { name: 'Puzzle & Logika', icon: '🧩', bg: '#FFEDD5', accent: '#FF6B4A' },
  { name: 'Sains & STEM', icon: '🔬', bg: '#FEF9C3', accent: '#FACC15' },
  { name: 'Balok & Konstruksi', icon: '🧱', bg: '#DCFCE7', accent: '#38BDF8' }
];

// Helper thumbnail SVG cadangan jika kolom foto asli (kolom terakhir) masih kosong ''
function createToyThumbnail(bgColor, accentColor, emoji, eduTag) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="${bgColor}" />
      <circle cx="510" cy="80" r="95" fill="${accentColor}" opacity="0.22" />
      <circle cx="85" cy="390" r="115" fill="${accentColor}" opacity="0.18" />
      <rect x="195" y="105" width="210" height="210" rx="44" fill="#FFFFFF" opacity="0.88" />
      <text x="300" y="232" font-size="112" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
      <rect x="180" y="348" width="240" height="38" rx="19" fill="#1E293B" opacity="0.84" />
      <text x="300" y="372" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#FFFFFF" text-anchor="middle">${eduTag}</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;
}

/* Format per baris (11 kolom):
   [nama, kategori, harga, kelompokUsia, stok, labelEdukasi, emoji, deskripsi, featured, isNew, fotoAsli]
   Cara ganti foto asli: isi kolom paling akhir '' dengan 'assets/images/nama-foto.jpg' */
const RAW_PRODUCTS_CATALOG = [
  // ================= 1. MONTESSORI & KAYU (15 Produk) =================
  ['Papan Sibuk Montessori Busy Board Kayu', 'Montessori & Kayu', 245000, '0-2 Tahun', 8, 'SNI • Motorik Halus', '🪵', 'Papan aktivitas kayu halus berisi kunci, resleting, roda gigi, dan saklar aman untuk melatih kemandirian serta koordinasi jari balita.', true, false, 'assets/images/Wooden Busy Board – Sensory Montessori Toy for Toddlers.jpg'],
  ['Pelangi Susun Kayu Pastel 7 Lapis', 'Montessori & Kayu', 185000, '0-2 Tahun', 10, 'SNI • Open-Ended', '🌈', 'Balok lengkung kayu pinus solid dengan cat water-based non-toxic untuk melatih imajinasi, keseimbangan, dan pengenalan warna.', false, true, 'assets/images/1121185269755029712.jpg'],
  ['Kotak Sortir Bentuk Geometri Kayu', 'Montessori & Kayu', 115000, '0-2 Tahun', 12, 'SNI • Kognitif', '🔺', 'Kotak sortir berisi 12 balok bentuk geometri berwarna cerah untuk membantu anak mengenali bentuk dan melatih koordinasi mata-tangan.', false, false, 'assets/images/643381496802792729.jpg'],
['Menara Cincin Kayu Montessori', 'Montessori & Kayu', 95000, '0-2 Tahun', 15, 'SNI • Non-Toxic', '⭕', 'Mainan susun cincin kayu halus tanpa sudut tajam untuk belajar konsep ukuran besar-kecil sejak usia dini.', false, false, 'assets/images/Montessori Learning Toy for Kids.jpg'],
  ['Set Memotong Buah & Sayur Magnet Kayu', 'Montessori & Kayu', 165000, '3-5 Tahun', 9, 'SNI • Roleplay', '🍎', 'Berisi 10 buah kayu bermagnet, talenan, dan pisau kayu tumpul untuk melatih motorik halus sekaligus mengenal nama buah.', false, false, 'assets/images/Amazon_com_ iPlay, iLearn Wooden Play Food Toy….jpg'],
  ['Papan Pasak Warna & Penjepit Kayu', 'Montessori & Kayu', 135000, '3-5 Tahun', 11, 'SNI • Fokus', '🥢', 'Dilengkapi mangkuk silikon, manik kayu warna-warni, dan sumpit latihan untuk memperkuat otot jari persiapan menulis.', false, false, 'assets/images/Mushroom Peg Puzzle Colorful 2-in-1 Wooden Pegboard Puzzle Educational With.jpg'],
  ['Kotak Permanensi Objek Montessori', 'Montessori & Kayu', 125000, '0-2 Tahun', 10, 'SNI • Montessori', '📦', 'Bola kayu masuk ke lubang atas dan muncul kembali di nampan bawah untuk melatih pemahaman sebab-akibat bayi.', false, false, 'assets/images/Baby Montessori Toys For 1 Year Old, Wooden Carrots Harvest Balls Drop Toy (1).jpg'],
  ['Papan Jahit Kayu Tema Hewan Hutan', 'Montessori & Kayu', 85000, '3-5 Tahun', 14, 'SNI • Motorik Halus', '🧵', 'Terdiri dari 4 papan hewan berlubang dan tali berwarna untuk melatih kesabaran, konsentrasi, dan keterampilan menjahit dasar.', false, false, 'assets/images/Playtive Junior Wooden Threading Game in a zoo or….jpg'],
  ['Palu Pukul Pasak Kayu Warna', 'Montessori & Kayu', 110000, '0-2 Tahun', 10, 'SNI • Koordinasi', '🔨', 'Bangku pasak kayu kokoh dengan palu ringan yang melatih kekuatan pergelangan tangan dan ketepatan pukulan anak.', false, false, 'assets/images/Hape Arcobaleno bussare panchina.jpg'],
  ['Kereta Angka & Warna Kayu Magnet', 'Montessori & Kayu', 175000, '3-5 Tahun', 7, 'SNI • Numerasi', '🚂', 'Lokomotif dan 10 gerbong angka 0–9 yang terhubung magnet kuat untuk belajar urutan angka sambil bermain peran.', false, false, 'assets/images/ad eBay _ $26_00 _ Magnetic Wooden Alphabet Train Set for Kids - Fun Learning from Ages 1-3 _ Educat.jpg'],
  ['Papan Keseimbangan Kayu Balance Board', 'Montessori & Kayu', 320000, '3-5 Tahun', 5, 'SNI • Motorik Kasar', '⚖️', 'Papan lengkung kayu lapis kuat (beban hingga 80 kg) untuk melatih keseimbangan tubuh, postur, dan kreativitas gerak.', false, false, 'assets/images/Amazon_com _ WOOD CITY Wobble Board, Wooden….jpg'],
  ['Papan Jam Kayu Belajar Waktu', 'Montessori & Kayu', 98000, '6-8 Tahun', 13, 'SNI • Konsep Waktu', '🕒', 'Jam kayu dengan jarum jam dan menit berwarna berbeda serta blok angka lepas-pasang untuk memudahkan belajar membaca jam.', false, false, 'assets/images/400257485637447569.jpg'],
  ['Silinder Kenop Montessori 4 Blok', 'Montessori & Kayu', 210000, '3-5 Tahun', 6, 'SNI • Sensori Visual', '🪵', 'Set 4 blok silinder bergradasi diameter dan tinggi untuk melatih ketelitian visual dan logika perbandingan ukuran.', false, false, 'assets/images/Montessori für die Sinne_ Einsatzzylinder klein.jpg'],
  ['Papan Roda Gigi Kayu Warna-Warni', 'Montessori & Kayu', 140000, '3-5 Tahun', 9, 'SNI • Sebab Akibat', '⚙️', 'Susunan roda gigi kayu yang saling memutar satu sama lain untuk mengenalkan konsep mekanik sederhana pada balita.', false, false, 'assets/images/Wandbord - tandwielen _ Educo _ Speelset _ GRID_.jpg'],
  ['Rumah Kunci Montessori Lock Box', 'Montessori & Kayu', 235000, '3-5 Tahun', 6, 'SNI • Kemandirian', '🔐', 'Kotak kayu berisi 6 jenis pengunci pintu berbeda untuk melatih keterampilan hidup sehari-hari dan pemecahan masalah.', false, false, 'assets/images/Maison des serrures.jpg'],

  // ================= 2. PUZZLE & LOGIKA (15 Produk) =================
  ['Puzzle Peta Indonesia & Budaya Kayu', 'Puzzle & Logika', 135000, '6-8 Tahun', 12, 'SNI • Geografi', '🗺️', 'Puzzle 34 provinsi berbahan kayu tebal dengan ilustrasi rumah adat dan satwa khas nusantara yang edukatif.', true, false, 'assets/images/atlas.jpg'],
  ['Permainan Logika Kemacetan Traffic Jam', 'Puzzle & Logika', 155000, '6-8 Tahun', 9, 'Asah Logika', '🚦', 'Board game strategi mengeluarkan mobil merah dari kemacetan lengkap dengan 60 kartu tantangan dari pemula hingga mahir.', false, true, 'assets/images/920071398911494206.jpg'],
  ['Tangram Magnetik Travel 7 Bentuk', 'Puzzle & Logika', 89000, '6-8 Tahun', 16, 'Geometri Visual', '🔷', 'Buku tangram magnetik ringkas dengan 96 pola gambar hewan dan bangunan untuk melatih imajinasi spasial.', false, false, 'assets/images/Amazon_com_ Travel Tangram Puzzle Car Game….jpg'],
  ['Puzzle Knob Hewan Peternakan Kayu', 'Puzzle & Logika', 65000, '0-2 Tahun', 18, 'SNI • Motorik Halus', '🐄', 'Puzzle kayu dengan pegangan kenop besar yang mudah digenggam tangan mungil balita untuk mengenal hewan ternak.', false, false, 'assets/images/Peg Puzzle Bundle - Farm, Vehicles and Safari- Melissa and Doug.jpg'],
  ['Kubus Rubiks Speedcube 3x3 Stickerless', 'Puzzle & Logika', 95000, '9+ Tahun', 14, 'Logika Spasial', '🎲', 'Kubus putar halus anti macet dengan warna solid bebas kelupas untuk melatih memori algoritma dan kecepatan berpikir.', false, false, 'assets/images/6 PCS Puzzle Kubus 3x3 Stickerless Mainan Asah Otak Logika Warna Warni Putaran Standar Barang Tidak Sempurna.jpg'],
  ['Smart IQ Puzzler Pro 120 Tantangan', 'Puzzle & Logika', 145000, '9+ Tahun', 10, 'Asah Otak 3D', '🧠', 'Permainan susun bola warna 2D dan piramida 3D dalam kotak portabel dengan 120 level bertahap.', false, false, 'assets/images/Juego didáctico IQ Puzzler Pro.jpg'],
  ['Puzzle Lantai Tata Surya 100 Keping', 'Puzzle & Logika', 125000, '6-8 Tahun', 11, 'Sains Ruang Angkasa', '🪐', 'Puzzle karton tebal berukuran besar bergambar planet dan orbit tata surya untuk belajar astronomi dasar.', false, false, 'assets/images/100 Piece Jigsaw Solar System Planet.jpg'],
  ['Permainan Catur Kayu Lipat Edukasi', 'Puzzle & Logika', 160000, '9+ Tahun', 8, 'Strategi & Fokus', '♟️', 'Papan catur kayu magnetik ukuran standar lengkap dengan panduan langkah dasar tiap bidak untuk pemula.', false, false, 'assets/images/2in1 Catur Magnet Ular Tangga Box Board Kaleng Metal.jpg'],
  ['Puzzle Siklus Hidup Hewan 4 Lapis', 'Puzzle & Logika', 110000, '3-5 Tahun', 10, 'Biologi Anak', '🦋', 'Puzzle berlapis kayu yang menampilkan metamorfosis kupu-kupu dan katak dari telur hingga dewasa.', false, false, 'assets/images/Chicken Lifecycle 4 Layers Puzzle Board _ Kaper Kidz _ Educational Toy.jpg'],
  ['Permainan Labirin Kelereng Kayu', 'Puzzle & Logika', 175000, '6-8 Tahun', 7, 'Koordinasi & Sabar', '🌀', 'Kotak labirin dengan dua kenop pemutar kemiringan untuk mengarahkan bola baja melewati rintangan tanpa jatuh.', false, false, ''],
  ['Puzzle 3D Miniatur Candi Borobudur', 'Puzzle & Logika', 130000, '9+ Tahun', 9, 'Sejarah & 3D', '🏯', 'Model rakit presisi tanpa lem maupun gunting yang mengenalkan arsitektur warisan budaya Indonesia.', false, false, ''],
  ['Kartu Permainan Memori Cocok Gambar', 'Puzzle & Logika', 78000, '3-5 Tahun', 15, 'Daya Ingat', '🃏', 'Terdiri dari 48 kartu tebal ilustrasi profesi dan buah untuk melatih daya ingat jangka pendek bersama keluarga.', false, false, ''],
  ['Menara Hanoi Kayu 8 Cakram', 'Puzzle & Logika', 105000, '9+ Tahun', 11, 'Logika Matematis', '🗼', 'Permainan klasik memindahkan menara cakram sesuai aturan ukuran untuk melatih berpikir sistematis dan rekursif.', false, false, ''],
  ['Puzzle Blok Tetris Kayu Warna', 'Puzzle & Logika', 82000, '3-5 Tahun', 14, 'Spasial & Warna', '🧩', 'Papan tetris 40 keping kayu warna cerah yang membantu anak menyusun ruang tanpa celah kosong.', false, false, ''],
  ['Board Game Rute Kereta Strategi Junior', 'Puzzle & Logika', 240000, '9+ Tahun', 6, 'Strategi Keluarga', '🚂', 'Permainan papan menyusun rute kota dan mengumpulkan kartu tujuan, ideal untuk melatih perencanaan taktis.', false, false, ''],

  // ================= 3. SAINS & STEM (15 Produk) =================
  ['Mikroskop Edukasi Anak 1200x LED Kit', 'Sains & STEM', 285000, '9+ Tahun', 7, 'STEM Certified', '🔬', 'Mikroskop pemula dengan 3 lensa pembesaran (100x, 400x, 1200x), lampu LED, pinset, dan 5 preparat sampel siap amati.', true, false, ''],
  ['Kit Eksperimen Rangkaian Listrik Dasar', 'Sains & STEM', 195000, '9+ Tahun', 10, 'STEM • Fisika', '⚡', 'Papan sirkuit jepit aman tanpa solder untuk merakit rangkaian seri, paralel, lampu, dan kipas mini secara langsung.', false, true, ''],
  ['Robot Tenaga Surya 6-in-1 DIY Kit', 'Sains & STEM', 175000, '9+ Tahun', 9, 'Energi Terbarukan', '🤖', 'Set rakit 6 model robot berbeda yang bergerak menggunakan panel surya tanpa baterai untuk mengenalkan energi hijau.', false, false, ''],
  ['Kit Eksperimen Gunung Meletus & Kimia', 'Sains & STEM', 145000, '6-8 Tahun', 12, 'STEM • Kimia Aman', '🌋', 'Dilengkapi cetakan gunung berapi, kaca mata pelindung, pipet, dan bahan eksperimen aman berstandar edukasi anak.', false, false, ''],
  ['Teleskop Astronomi Pemula Tripod', 'Sains & STEM', 360000, '9+ Tahun', 5, 'STEM • Astronomi', '🔭', 'Teleskop refraktor ringan dengan tripod aluminium stabil untuk mengamati permukaan bulan dan objek langit cerah.', false, false, ''],
  ['Set Eksperimen Magnet & Kompas Sains', 'Sains & STEM', 125000, '6-8 Tahun', 11, 'STEM • Magnetisme', '🧲', 'Berisi magnet batang, tapal kuda, cincin, serbuk besi tertutup, dan buku panduan 15 eksperimen gaya tarik-tolak.', false, false, ''],
  ['Kit Menanam Kristal Warna-Warni Lab', 'Sains & STEM', 135000, '9+ Tahun', 10, 'Kimia Kristal', '💎', 'Anak dapat menumbuhkan 3 kristal mineral asli dalam 4–7 hari sambil mencatat pengamatan ilmiah di lembar jurnal.', false, false, ''],
  ['Model Anatomi Tubuh Manusia 3D Lepas', 'Sains & STEM', 210000, '6-8 Tahun', 8, 'Biologi Anatomi', '🫀', 'Torso mini 28 cm dengan organ jantung, paru-paru, hati, dan lambung yang bisa dibongkar-pasang untuk belajar biologi.', false, false, ''],
  ['Kit Hidrolik Lengan Robot Kayu DIY', 'Sains & STEM', 165000, '9+ Tahun', 9, 'STEM • Mekanika', '🦾', 'Merakit lengan robot pengangkat barang bertenaga tekanan air suntikan untuk memahami hukum Pascal secara nyata.', false, false, ''],
  ['Globe Dunia Edukasi 20cm Berlampu', 'Sains & STEM', 225000, '6-8 Tahun', 6, 'Geografi Dunia', '🌍', 'Bola dunia detail batas negara dan rasi bintang yang dapat menyala lembut sebagai lampu belajar malam hari.', false, false, ''],
  ['Kit Pengamatan Serangga & Kaca Pembesar', 'Sains & STEM', 98000, '3-5 Tahun', 13, 'Eksplorasi Alam', '🔍', 'Wadah observasi berventilasi lengkap dengan kaca pembesar ganda, jaring kecil, dan penjepit ramah serangga.', false, false, ''],
  ['Kit Coding Tanpa Layar Robot Jalur', 'Sains & STEM', 340000, '6-8 Tahun', 5, 'STEM • Logika Coding', '💻', 'Robot mini yang mengikuti instruksi tombol arah dan kartu perintah untuk melatih dasar pemrograman tanpa gawai.', false, false, ''],
  ['Terrarium Mini Ekosistem Tumbuhan Kit', 'Sains & STEM', 150000, '6-8 Tahun', 10, 'Botani Anak', '🌱', 'Stoples bening lengkap media tanam, biji chia/gandum, dan batu hias untuk mengamati proses fotosintesis.', false, false, ''],
  ['Kit Stasiun Cuaca Mini & Anemometer', 'Sains & STEM', 155000, '9+ Tahun', 8, 'Meteorologi', '🌦️', 'Alat rakit pengukur arah angin, kecepatan angin, suhu, dan curah hujan untuk proyek sains sekolah.', false, false, ''],
  ['Set Periskop & Prisma Cahaya Optik', 'Sains & STEM', 115000, '6-8 Tahun', 12, 'STEM • Optik', '🌈', 'Mengenalkan prinsip pemantulan cermin dan pembiasan spektrum pelangi melalui eksperimen cahaya langsung.', false, false, ''],

  // ================= 4. BALOK & KONSTRUKSI (15 Produk) =================
  ['Ubin Magnetik Transparan 64 Keping', 'Balok & Konstruksi', 345000, '3-5 Tahun', 8, 'SNI • Konstruksi 3D', '🧱', 'Magnetic tiles bening warna cerah dengan paku pengunci ganda anti lepas untuk membangun kastil, menara, dan bangun ruang.', true, false, ''],
  ['Marble Run Jalur Kelereng 105 Pcs', 'Balok & Konstruksi', 215000, '6-8 Tahun', 8, 'Fisika Gravitasi', '🔮', 'Set pipa transparan, corong putar, dan kelereng untuk merancang lintasan roller coaster mini bertenaga gravitasi.', false, true, ''],
  ['Balok Kayu Arsitektur Kota 100 Pcs', 'Balok & Konstruksi', 235000, '3-5 Tahun', 9, 'SNI • Kayu Alami', '🏙️', 'Set 100 balok kayu bergambar gedung, sekolah, dan rambu lalu lintas lengkap dengan ember penyimpanan bertutup sortir.', false, false, ''],
  ['Set Roda Gigi Konstruksi 80 Keping', 'Balok & Konstruksi', 185000, '3-5 Tahun', 11, 'STEM • Mekanik', '⚙️', 'Keping roda gigi interaktif yang bisa disambung menjadi mesin bergerak dengan engkol putar manual.', false, false, ''],
  ['Balok Susun Jumbo BPA-Free 60 Pcs', 'Balok & Konstruksi', 160000, '0-2 Tahun', 12, 'SNI • Anti Tertelan', '🟦', 'Balok ukuran besar ergonomis untuk genggaman balita, mudah dipasang-lepas, lengkap tas resleting praktis.', false, false, ''],
  ['Set Perkakas Tukang Kayu & Baut Anak', 'Balok & Konstruksi', 190000, '3-5 Tahun', 9, 'Motorik & Kreatif', '🔧', 'Kotak alat kayu berisi obeng, kunci pas, baut, dan bilah berlubang yang bisa dirakit menjadi kursi atau mobil mini.', false, false, ''],
  ['Sedotan Konstruksi Straw Builder 300 Pcs', 'Balok & Konstruksi', 125000, '6-8 Tahun', 14, 'Teknik Struktur', '📐', 'Pipa plastik lentur dan konektor sudut untuk membangun tenda, roket, maupun jembatan berukuran besar.', false, false, ''],
  ['Balok Busa EVA Lembut Warna 50 Pcs', 'Balok & Konstruksi', 140000, '0-2 Tahun', 11, 'SNI • Super Aman', '🧽', 'Balok ringan tahan air dan empuk sehingga aman bila terjatuh di atas kaki balita atau dimainkan saat mandi.', false, false, ''],
  ['Set Rakit Jembatan & Derek Mekanik', 'Balok & Konstruksi', 275000, '9+ Tahun', 6, 'STEM • Engineering', '🏗️', 'Model konstruksi jembatan gantung dan crane bertali katrol dengan 240 komponen baut dan pelat presisi.', false, false, ''],
  ['Balok Kayu Natural Kapla 120 Bilah', 'Balok & Konstruksi', 220000, '6-8 Tahun', 7, 'Keseimbangan', '🪵', '120 bilah kayu berukuran identik tanpa perekat untuk melatih ketenangan, kesabaran, dan simetri bangunan.', false, false, ''],
  ['Rel Kereta Kayu Kota 50 Keping', 'Balok & Konstruksi', 295000, '3-5 Tahun', 6, 'SNI • Imajinasi', '🚆', 'Set rel kayu melingkar dengan jembatan, stasiun, rambu, pepohonan, dan 3 gerbong kereta bermagnet.', false, false, ''],
  ['Set Rakit Kendaraan Sekrup 4-in-1', 'Balok & Konstruksi', 155000, '3-5 Tahun', 10, 'Motorik Halus', '🚜', 'Truk konstruksi yang dapat dibongkar-pasang ulang menggunakan obeng plastik aman dan bor manual ramah anak.', false, false, ''],
  ['Domino Kayu Warna Rally 120 Keping', 'Balok & Konstruksi', 115000, '6-8 Tahun', 15, 'Efek Domino', '🁢', '120 balok domino kayu halus lengkap tangga dan lonceng mini untuk merancang reaksi berantai seru.', false, false, ''],
  ['Balok Magnetik Batang & Bola 42 Pcs', 'Balok & Konstruksi', 240000, '3-5 Tahun', 9, 'SNI • Bangun Ruang', '⚪', 'Batang magnet ukuran jumbo dan bola baja besar anti tertelan untuk membuat kerangka kubus, piramida, dan bola.', false, false, ''],
  ['Model Rakit Kincir Angin Kayu Laser', 'Balok & Konstruksi', 135000, '9+ Tahun', 10, 'DIY Presisi', '🌬️', 'Lembaran kayu potongan laser presisi yang dirakit menjadi miniatur kincir angin bergerak tanpa perlu lem.', false, false, '']
];

// Konversi otomatis menjadi array objek PRODUCTS
const DEFAULT_PRODUCTS = RAW_PRODUCTS_CATALOG.map((item, index) => {
  const [
    name,
    category,
    price,
    ageGroup,
    stock,
    eduTag,
    emoji,
    description,
    featured,
    isNew,
    customImage
  ] = item;

  const catInfo = TOYHUB_CATEGORIES.find((c) => c.name === category) || {
    bg: '#E0F2FE',
    accent: '#38BDF8'
  };

  const hasCustomImage = typeof customImage === 'string' && customImage.trim() !== '';

  return {
    id: index + 1,
    name: name,
    image: hasCustomImage
      ? customImage.trim()
      : createToyThumbnail(catInfo.bg, catInfo.accent, emoji, eduTag),
    price: price,
    category: category,
    description: description,
    condition: ageGroup,
    stock: stock,
    featured: featured,
    isNew: isNew
  };
});

// Muat produk dari LocalStorage (fallback ke DEFAULT_PRODUCTS)
function loadProducts() {
  try {
    const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Gagal memuat data produk:', error);
  }
  return DEFAULT_PRODUCTS.map((item) => ({ ...item }));
}

// Simpan perubahan produk ke LocalStorage
function saveProducts(updatedList) {
  PRODUCTS = updatedList;
  localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(updatedList));
}

// Kembalikan katalog ke data awal (60 produk mainan edukasi)
function resetDefaultProducts() {
  localStorage.removeItem(PRODUCTS_STORAGE_KEY);
  PRODUCTS = DEFAULT_PRODUCTS.map((item) => ({ ...item }));
  return PRODUCTS;
}

// Variabel global PRODUCTS yang dipakai di semua halaman
let PRODUCTS = loadProducts();