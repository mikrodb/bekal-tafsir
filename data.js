// Data bawaan aplikasi. Boleh ditambah atau diubah sesuai arahan guru.
// "id" jangan diganti setelah dipakai, karena progres tersimpan memakai id itu.

const BIDANG = {
  tafsir: "Tafsir",
  ulum: "Ulumul Qur'an",
  hadits: "Hadits",
  musthalah: "Musthalah Hadits",
  bahasa: "Bahasa Arab",
  syariah: "Fiqh & Ushul Fiqh",
  aqidah: "Aqidah",
};

const TINGKAT = { 1: "Dasar", 2: "Menengah", 3: "Lanjut" };

// link: hanya diisi jika ada halaman khusus kitab itu. Selain itu aplikasi
// membuat link pencarian Archive.org dari judul Arabnya.
const KITAB = [
  // Tafsir
  { id: "jalalain", judul: "Tafsir Al-Jalalain", arab: "تفسير الجلالين", penulis: "Jalaluddin Al-Mahalli (w. 864 H) dan Jalaluddin As-Suyuthi (w. 911 H)", mazhab: "Syafi'i", bidang: "tafsir", tingkat: 1, metode: "Ijmali (ringkas)", ket: "Makna kata dan i'rab secara padat. Umum dipakai di pondok." },
  { id: "shafwah", judul: "Shafwatut Tafasir", arab: "صفوة التفاسير", penulis: "Muhammad Ali Ash-Shabuni (w. 1442 H)", mazhab: "", bidang: "tafsir", tingkat: 1, metode: "Ringkasan dari banyak tafsir", ket: "Bahasanya modern dan tersusun rapi: munasabah, lughah, asbabun nuzul, tafsir, balaghah." },
  { id: "marahlabid", judul: "Marah Labid (Tafsir Al-Munir)", arab: "مراح لبيد لكشف معنى القرآن المجيد", penulis: "Syekh Nawawi Al-Bantani (w. 1314/1316 H)", mazhab: "Syafi'i", bidang: "tafsir", tingkat: 1, metode: "Ijmali", ket: "Karya ulama Nusantara berbahasa Arab." },
  { id: "ibriz", judul: "Al-Ibriz", arab: "الإبريز لمعرفة تفسير القرآن العزيز", penulis: "KH Bisri Musthofa (w. 1977 M)", mazhab: "Syafi'i", bidang: "tafsir", tingkat: 1, metode: "Ijmali, makna gandul", ket: "Berbahasa Jawa dengan aksara pegon." },
  { id: "ibnukatsir", judul: "Tafsir Ibnu Katsir", arab: "تفسير القرآن العظيم لابن كثير", penulis: "Ibnu Katsir (w. 774 H)", mazhab: "Syafi'i", bidang: "tafsir", tingkat: 2, metode: "Bil ma'tsur", ket: "Menafsirkan ayat dengan ayat, hadits, dan atsar, sering disertai penilaian sanad." },
  { id: "baghawi", judul: "Ma'alimut Tanzil", arab: "معالم التنزيل للبغوي", penulis: "Al-Baghawi (w. 516 H)", mazhab: "Syafi'i", bidang: "tafsir", tingkat: 2, metode: "Bil ma'tsur", ket: "Ukurannya sedang, bahasanya relatif mudah." },
  { id: "baidhawi", judul: "Anwarut Tanzil (Tafsir Al-Baidhawi)", arab: "أنوار التنزيل وأسرار التأويل", penulis: "Al-Baidhawi (w. 685 H, ada pendapat lain)", mazhab: "Syafi'i", bidang: "tafsir", tingkat: 2, metode: "Bir ra'yi, kebahasaan", ket: "Padat. Banyak mengambil dari Al-Kasysyaf dan Ar-Razi." },
  { id: "hamka", judul: "Tafsir Al-Azhar", arab: "", penulis: "Buya Hamka (w. 1981 M)", mazhab: "", bidang: "tafsir", tingkat: 2, metode: "Tahlili, sosial kemasyarakatan", ket: "Berbahasa Indonesia." },
  { id: "mishbah", judul: "Tafsir Al-Mishbah", arab: "", penulis: "M. Quraish Shihab", mazhab: "", bidang: "tafsir", tingkat: 2, metode: "Tahlili, munasabah dan kebahasaan", ket: "Berbahasa Indonesia. Penulisnya alumni tafsir Al-Azhar." },
  { id: "thabari", judul: "Jami'ul Bayan (Tafsir Ath-Thabari)", arab: "جامع البيان عن تأويل آي القرآن", penulis: "Ibnu Jarir Ath-Thabari (w. 310 H)", mazhab: "Mujtahid mandiri", bidang: "tafsir", tingkat: 3, metode: "Bil ma'tsur", ket: "Rujukan induk tafsir riwayat, lengkap dengan sanad dan tarjih." },
  { id: "qurthubi", judul: "Al-Jami' li Ahkamil Qur'an", arab: "الجامع لأحكام القرآن للقرطبي", penulis: "Al-Qurthubi (w. 671 H)", mazhab: "Maliki", bidang: "tafsir", tingkat: 3, metode: "Tafsir ahkam", ket: "Kuat di pembahasan hukum fiqh." },
  { id: "razi", judul: "Mafatihul Ghaib", arab: "مفاتيح الغيب للرازي", penulis: "Fakhruddin Ar-Razi (w. 606 H)", mazhab: "Syafi'i", bidang: "tafsir", tingkat: 3, metode: "Bir ra'yi, kalam", ket: "Luas di pembahasan aqidah dan logika." },
  { id: "kasysyaf", judul: "Al-Kasysyaf", arab: "الكشاف عن حقائق غوامض التنزيل", penulis: "Az-Zamakhsyari (w. 538 H)", mazhab: "Hanafi, beraqidah Mu'tazilah", bidang: "tafsir", tingkat: 3, metode: "Bir ra'yi, balaghah", ket: "Rujukan balaghah Al-Qur'an. Baca dengan bimbingan guru karena memuat pandangan Mu'tazilah." },
  { id: "ibnuasyur", judul: "At-Tahrir wat Tanwir", arab: "التحرير والتنوير", penulis: "Ibnu 'Asyur (w. 1393 H)", mazhab: "Maliki", bidang: "tafsir", tingkat: 3, metode: "Balaghah dan maqashid", ket: "Tafsir modern yang mendalam di bahasa." },

  // Ulumul Qur'an
  { id: "tuhfah", judul: "Tuhfatul Athfal", arab: "تحفة الأطفال للجمزوري", penulis: "Sulaiman Al-Jamzuri (abad 12 H)", mazhab: "", bidang: "ulum", tingkat: 1, metode: "Nazham tajwid", ket: "Dasar ilmu tajwid." },
  { id: "tibyan", judul: "At-Tibyan fi Adabi Hamalatil Qur'an", arab: "التبيان في آداب حملة القرآن", penulis: "Imam An-Nawawi (w. 676 H)", mazhab: "Syafi'i", bidang: "ulum", tingkat: 1, metode: "Adab", ket: "Adab penghafal, pengajar, dan pembaca Al-Qur'an." },
  { id: "mabahits", judul: "Mabahits fi Ulumil Qur'an", arab: "مباحث في علوم القرآن مناع القطان", penulis: "Manna' Al-Qaththan (w. 1420 H)", mazhab: "", bidang: "ulum", tingkat: 1, metode: "Pengantar", ket: "Pengantar modern yang sistematis." },
  { id: "jazariyyah", judul: "Al-Muqaddimah Al-Jazariyyah", arab: "المقدمة الجزرية", penulis: "Ibnul Jazari (w. 833 H)", mazhab: "Syafi'i", bidang: "ulum", tingkat: 2, metode: "Nazham tajwid", ket: "Lanjutan tajwid setelah Tuhfatul Athfal." },
  { id: "wahidi", judul: "Asbabun Nuzul", arab: "أسباب النزول للواحدي", penulis: "Al-Wahidi (w. 468 H)", mazhab: "Syafi'i", bidang: "ulum", tingkat: 2, metode: "Riwayat", ket: "Riwayat sebab turun ayat. Derajat tiap riwayat tetap perlu dicek." },
  { id: "itqan", judul: "Al-Itqan fi Ulumil Qur'an", arab: "الإتقان في علوم القرآن", penulis: "Jalaluddin As-Suyuthi (w. 911 H)", mazhab: "Syafi'i", bidang: "ulum", tingkat: 2, metode: "Ensiklopedis", ket: "Memuat 15 ilmu yang dibutuhkan mufassir." },
  { id: "mufassirun", judul: "At-Tafsir wal Mufassirun", arab: "التفسير والمفسرون الذهبي", penulis: "Muhammad Husain Adz-Dzahabi (w. 1398 H)", mazhab: "", bidang: "ulum", tingkat: 3, metode: "Sejarah dan metode tafsir", ket: "Mengenal corak dan metode para mufassir. Penulisnya ulama Al-Azhar." },
  { id: "burhan", judul: "Al-Burhan fi Ulumil Qur'an", arab: "البرهان في علوم القرآن للزركشي", penulis: "Badruddin Az-Zarkasyi (w. 794 H)", mazhab: "Syafi'i", bidang: "ulum", tingkat: 3, metode: "Ensiklopedis", ket: "Salah satu sumber utama Al-Itqan." },
  { id: "syathibi", judul: "Hirzul Amani (Asy-Syathibiyyah)", arab: "حرز الأماني الشاطبية", penulis: "Asy-Syathibi (w. 590 H)", mazhab: "", bidang: "ulum", tingkat: 3, metode: "Nazham qira'at sab'ah", ket: "Dipelajari secara talaqqi kepada guru qira'at." },

  // Hadits
  { id: "arbain", judul: "Al-Arba'in An-Nawawiyyah", arab: "الأربعون النووية", penulis: "Imam An-Nawawi (w. 676 H)", mazhab: "Syafi'i", bidang: "hadits", tingkat: 1, metode: "Hadits pokok agama", ket: "Baik untuk dihafal lebih dulu.", link: "https://sunnah.com/nawawi40" },
  { id: "bulugh", judul: "Bulughul Maram", arab: "بلوغ المرام من أدلة الأحكام", penulis: "Ibnu Hajar Al-'Asqalani (w. 852 H)", mazhab: "Syafi'i", bidang: "hadits", tingkat: 1, metode: "Hadits ahkam", ket: "Hadits hukum, disusun menurut bab fiqh.", link: "https://sunnah.com/bulugh" },
  { id: "riyadh", judul: "Riyadhus Shalihin", arab: "رياض الصالحين", penulis: "Imam An-Nawawi (w. 676 H)", mazhab: "Syafi'i", bidang: "hadits", tingkat: 2, metode: "Adab dan akhlak", ket: "Tiap bab umumnya dibuka dengan ayat Al-Qur'an.", link: "https://sunnah.com/riyadussalihin" },
  { id: "bukhari", judul: "Shahih Al-Bukhari", arab: "صحيح البخاري", penulis: "Imam Al-Bukhari (w. 256 H)", mazhab: "", bidang: "hadits", tingkat: 2, metode: "Kitab shahih", ket: "Punya Kitabut Tafsir tersendiri di dalamnya.", link: "https://sunnah.com/bukhari" },
  { id: "muslim", judul: "Shahih Muslim", arab: "صحيح مسلم", penulis: "Imam Muslim (w. 261 H)", mazhab: "", bidang: "hadits", tingkat: 2, metode: "Kitab shahih", ket: "Jalur-jalur hadits dikumpulkan di satu tempat.", link: "https://sunnah.com/muslim" },
  { id: "abudawud", judul: "Sunan Abi Dawud", arab: "سنن أبي داود", penulis: "Abu Dawud (w. 275 H)", mazhab: "", bidang: "hadits", tingkat: 3, metode: "Sunan", ket: "Fokus pada hadits hukum.", link: "https://sunnah.com/abudawud" },
  { id: "tirmidzi", judul: "Jami' At-Tirmidzi", arab: "سنن الترمذي", penulis: "At-Tirmidzi (w. 279 H)", mazhab: "", bidang: "hadits", tingkat: 3, metode: "Jami'", ket: "Menyebut derajat hadits dan pendapat ahli fiqh.", link: "https://sunnah.com/tirmidhi" },
  { id: "nasai", judul: "Sunan An-Nasa'i", arab: "سنن النسائي", penulis: "An-Nasa'i (w. 303 H)", mazhab: "", bidang: "hadits", tingkat: 3, metode: "Sunan", ket: "Teliti dalam menjelaskan perbedaan sanad.", link: "https://sunnah.com/nasai" },
  { id: "ibnumajah", judul: "Sunan Ibni Majah", arab: "سنن ابن ماجه", penulis: "Ibnu Majah (w. 273 H)", mazhab: "", bidang: "hadits", tingkat: 3, metode: "Sunan", ket: "Memuat sejumlah hadits dha'if, jadi cek derajatnya.", link: "https://sunnah.com/ibnmajah" },
  { id: "fathulbari", judul: "Fathul Bari", arab: "فتح الباري شرح صحيح البخاري", penulis: "Ibnu Hajar Al-'Asqalani (w. 852 H)", mazhab: "Syafi'i", bidang: "hadits", tingkat: 3, metode: "Syarah Shahih Al-Bukhari", ket: "Syarah hadits yang paling banyak dirujuk." },
  { id: "syarahmuslim", judul: "Al-Minhaj Syarah Shahih Muslim", arab: "المنهاج شرح صحيح مسلم", penulis: "Imam An-Nawawi (w. 676 H)", mazhab: "Syafi'i", bidang: "hadits", tingkat: 3, metode: "Syarah Shahih Muslim", ket: "Ringkas dan jelas." },

  // Musthalah
  { id: "baiquniyyah", judul: "Al-Manzhumah Al-Baiquniyyah", arab: "المنظومة البيقونية", penulis: "Al-Baiquni (abad 11 H)", mazhab: "", bidang: "musthalah", tingkat: 1, metode: "Nazham", ket: "34 bait istilah dasar ilmu hadits." },
  { id: "taisir", judul: "Taisir Musthalahil Hadits", arab: "تيسير مصطلح الحديث", penulis: "Mahmud Ath-Thahhan", mazhab: "", bidang: "musthalah", tingkat: 2, metode: "Pengantar modern", ket: "Definisi, contoh, dan hukum tiap istilah tersusun rapi." },
  { id: "nukhbah", judul: "Nukhbatul Fikar", arab: "نخبة الفكر", penulis: "Ibnu Hajar Al-'Asqalani (w. 852 H)", mazhab: "Syafi'i", bidang: "musthalah", tingkat: 2, metode: "Matan ringkas", ket: "Biasanya dibaca bersama syarahnya, Nuzhatun Nazhar." },
  { id: "ibnushalah", judul: "Muqaddimah Ibnish Shalah", arab: "مقدمة ابن الصلاح", penulis: "Ibnush Shalah (w. 643 H)", mazhab: "Syafi'i", bidang: "musthalah", tingkat: 3, metode: "Rujukan induk", ket: "Dasar bagi banyak kitab musthalah setelahnya." },
  { id: "tadrib", judul: "Tadribur Rawi", arab: "تدريب الراوي", penulis: "Jalaluddin As-Suyuthi (w. 911 H)", mazhab: "Syafi'i", bidang: "musthalah", tingkat: 3, metode: "Syarah Taqrib An-Nawawi", ket: "Pembahasan luas dengan banyak contoh." },

  // Bahasa
  { id: "jurumiyyah", judul: "Al-Jurumiyyah", arab: "الآجرومية", penulis: "Ibnu Ajurrum (w. 723 H)", mazhab: "", bidang: "bahasa", tingkat: 1, metode: "Nahwu", ket: "Dasar nahwu." },
  { id: "amtsilah", judul: "Al-Amtsilah At-Tashrifiyyah", arab: "الأمثلة التصريفية", penulis: "KH Ma'shum bin Ali, Jombang", mazhab: "Syafi'i", bidang: "bahasa", tingkat: 1, metode: "Sharaf", ket: "Hafalan tashrif yang umum di pondok." },
  { id: "imrithi", judul: "Nazham Al-'Imrithi", arab: "نظم العمريطي", penulis: "Syarafuddin Al-'Imrithi (abad 10 H)", mazhab: "Syafi'i", bidang: "bahasa", tingkat: 2, metode: "Nahwu", ket: "Nazham dari Al-Jurumiyyah." },
  { id: "alfiyah", judul: "Alfiyah Ibnu Malik", arab: "ألفية ابن مالك", penulis: "Ibnu Malik (w. 672 H)", mazhab: "", bidang: "bahasa", tingkat: 2, metode: "Nahwu dan sharaf", ket: "Sering dibaca bersama Syarah Ibnu 'Aqil." },
  { id: "jauharmaknun", judul: "Al-Jauharul Maknun", arab: "الجوهر المكنون", penulis: "Abdurrahman Al-Akhdhari (abad 10 H)", mazhab: "Maliki", bidang: "bahasa", tingkat: 3, metode: "Balaghah", ket: "Ma'ani, bayan, dan badi'." },

  // Fiqh dan ushul
  { id: "fathulqarib", judul: "Fathul Qarib", arab: "فتح القريب المجيب", penulis: "Ibnu Qasim Al-Ghazzi (w. 918 H)", mazhab: "Syafi'i", bidang: "syariah", tingkat: 1, metode: "Fiqh", ket: "Syarah Matan Abi Syuja'." },
  { id: "waraqat", judul: "Al-Waraqat", arab: "الورقات في أصول الفقه", penulis: "Imamul Haramain Al-Juwaini (w. 478 H)", mazhab: "Syafi'i", bidang: "syariah", tingkat: 1, metode: "Ushul fiqh", ket: "Pintu masuk ushul fiqh." },
  { id: "fathulmuin", judul: "Fathul Mu'in", arab: "فتح المعين بشرح قرة العين", penulis: "Zainuddin Al-Malibari (abad 10 H)", mazhab: "Syafi'i", bidang: "syariah", tingkat: 2, metode: "Fiqh", ket: "Kitab fiqh lanjutan yang umum di pondok." },
  { id: "luma", judul: "Al-Luma'", arab: "اللمع في أصول الفقه", penulis: "Abu Ishaq Asy-Syirazi (w. 476 H)", mazhab: "Syafi'i", bidang: "syariah", tingkat: 2, metode: "Ushul fiqh", ket: "Lanjutan setelah Al-Waraqat." },
  { id: "jamuljawami", judul: "Jam'ul Jawami'", arab: "جمع الجوامع السبكي", penulis: "Tajuddin As-Subki (w. 771 H)", mazhab: "Syafi'i", bidang: "syariah", tingkat: 3, metode: "Ushul fiqh", ket: "Sangat padat, perlu syarah dan guru." },

  // Aqidah
  { id: "aqidatulawam", judul: "'Aqidatul 'Awam", arab: "عقيدة العوام", penulis: "Ahmad Al-Marzuqi (abad 13 H)", mazhab: "Maliki", bidang: "aqidah", tingkat: 1, metode: "Nazham", ket: "Dasar aqidah Asy'ariyyah." },
  { id: "ummulbarahin", judul: "Ummul Barahin", arab: "أم البراهين السنوسي", penulis: "As-Sanusi (w. 895 H)", mazhab: "Maliki", bidang: "aqidah", tingkat: 2, metode: "Matan", ket: "Dalil aqli sifat-sifat Allah." },
  { id: "jauharah", judul: "Jauharatut Tauhid", arab: "جوهرة التوحيد", penulis: "Ibrahim Al-Laqqani (w. 1041 H)", mazhab: "Maliki", bidang: "aqidah", tingkat: 2, metode: "Nazham", ket: "Sering dibaca dengan syarah Al-Baijuri, ulama dan Syekh Al-Azhar." },
];

// Kemampuan di luar khatam kitab, dikelompokkan per tahap
const TAHAP = [
  { tingkat: 1, nama: "Fondasi di pondok", tujuan: "Bacaan benar, bahasa Arab mulai jalan, istilah dasar dikuasai.", ilmu: [
    { id: "s-tajwid", nama: "Bacaan Al-Qur'an sudah ditashih guru" },
    { id: "s-hafal5", nama: "Hafal minimal 5 juz dan dimuraja'ah rutin" },
    { id: "s-irab", nama: "Bisa meng-i'rab kalimat sederhana" },
    { id: "s-kamus", nama: "Bisa mencari kata di kamus Arab lewat akar katanya" },
  ]},
  { tingkat: 2, nama: "Siap berangkat", tujuan: "Membaca kitab gundul dan mengikuti pelajaran dalam bahasa Arab.", ilmu: [
    { id: "s-hafal15", nama: "Hafal minimal 15 juz dan dimuraja'ah rutin" },
    { id: "s-gundul", nama: "Membaca satu halaman kitab gundul di depan guru" },
    { id: "s-simak", nama: "Memahami ceramah berbahasa Arab tanpa terjemah" },
    { id: "s-tulis", nama: "Menulis ringkasan satu halaman dalam bahasa Arab" },
    { id: "s-banding", nama: "Membandingkan satu ayat dari tiga kitab tafsir" },
  ]},
  { tingkat: 3, nama: "Pendalaman di Al-Azhar", tujuan: "Merujuk kitab induk dan menulis penelitian sendiri.", ilmu: [
    { id: "s-hafal30", nama: "Khatam hafalan 30 juz" },
    { id: "s-takhrij", nama: "Mentakhrij hadits sampai kitab asalnya" },
    { id: "s-qiraat", nama: "Talaqqi qira'at kepada guru bersanad" },
    { id: "s-tahqiq", nama: "Mengenal dasar tahqiq dan membandingkan cetakan" },
    { id: "s-bahts", nama: "Menulis satu bahts (penelitian) tafsir" },
  ]},
];

const AZHAR = [
  { grup: "Akademik", isi: [
    { id: "a-muadalah", nama: "Tanyakan ke pondok: apakah ijazahnya mu'adalah (diakui) Al-Azhar?" },
    { id: "a-jurusan", nama: "Mantapkan pilihan: Ushuluddin, jurusan Tafsir atau Hadits" },
    { id: "a-info", nama: "Catat jadwal dan syarat seleksi tahun ini dari Kemenag" },
    { id: "a-tes", nama: "Latihan soal tes bahasa Arab" },
    { id: "a-hafalan", nama: "Uji hafalan di depan guru" },
  ]},
  { grup: "Dokumen", isi: [
    { id: "a-ijazah", nama: "Ijazah dan transkrip nilai" },
    { id: "a-akta", nama: "Akta kelahiran" },
    { id: "a-terjemah", nama: "Terjemahan dan legalisasi, sesuai syarat terbaru" },
    { id: "a-paspor", nama: "Paspor" },
    { id: "a-sehat", nama: "Surat keterangan sehat" },
    { id: "a-visa", nama: "Visa dan izin tinggal" },
  ]},
  { grup: "Bekal", isi: [
    { id: "a-restu", nama: "Restu orang tua dan guru" },
    { id: "a-biaya", nama: "Rencana biaya kuliah, hidup, dan tiket" },
    { id: "a-beasiswa", nama: "Cari info beasiswa" },
    { id: "a-alumni", nama: "Berkenalan dengan alumni atau mahasiswa di Kairo" },
    { id: "a-amiyah", nama: "Kosakata 'ammiyah Mesir untuk sehari-hari" },
  ]},
];

const SUMBER = [
  { nama: "Maktabah Syamilah", url: "https://shamela.ws", guna: "Mencari teks di ribuan kitab" },
  { nama: "Waqfeya", url: "https://waqfeya.net", guna: "Scan kitab cetak, untuk mencocokkan jilid dan halaman" },
  { nama: "Tafsir.app", url: "https://tafsir.app", guna: "Membandingkan banyak tafsir per ayat" },
  { nama: "Altafsir", url: "https://www.altafsir.com", guna: "Kumpulan tafsir dan ulumul Qur'an" },
  { nama: "Quran Kemenag", url: "https://quran.kemenag.go.id", guna: "Terjemah dan tafsir bahasa Indonesia" },
  { nama: "Dorar", url: "https://dorar.net/hadith", guna: "Mencari hadits dan penilaian derajatnya" },
  { nama: "Sunnah.com", url: "https://sunnah.com", guna: "Teks kitab-kitab hadits" },
];

const TARGET_AWAL = [
  { id: "t1", nama: "Hafalan baru", jumlah: "½ halaman" },
  { id: "t2", nama: "Muraja'ah", jumlah: "½ juz" },
  { id: "t3", nama: "Mufradat baru", jumlah: "10 kata" },
  { id: "t4", nama: "Baca kitab", jumlah: "1 halaman" },
];

// Nama surah dan jumlah ayat (hitungan Kufi, total 6236)
const SURAH = "Al-Fatihah:7|Al-Baqarah:286|Ali 'Imran:200|An-Nisa':176|Al-Ma'idah:120|Al-An'am:165|Al-A'raf:206|Al-Anfal:75|At-Taubah:129|Yunus:109|Hud:123|Yusuf:111|Ar-Ra'd:43|Ibrahim:52|Al-Hijr:99|An-Nahl:128|Al-Isra':111|Al-Kahf:110|Maryam:98|Thaha:135|Al-Anbiya':112|Al-Hajj:78|Al-Mu'minun:118|An-Nur:64|Al-Furqan:77|Asy-Syu'ara':227|An-Naml:93|Al-Qashash:88|Al-'Ankabut:69|Ar-Rum:60|Luqman:34|As-Sajdah:30|Al-Ahzab:73|Saba':54|Fathir:45|Yasin:83|Ash-Shaffat:182|Shad:88|Az-Zumar:75|Ghafir:85|Fushshilat:54|Asy-Syura:53|Az-Zukhruf:89|Ad-Dukhan:59|Al-Jatsiyah:37|Al-Ahqaf:35|Muhammad:38|Al-Fath:29|Al-Hujurat:18|Qaf:45|Adz-Dzariyat:60|Ath-Thur:49|An-Najm:62|Al-Qamar:55|Ar-Rahman:78|Al-Waqi'ah:96|Al-Hadid:29|Al-Mujadilah:22|Al-Hasyr:24|Al-Mumtahanah:13|Ash-Shaff:14|Al-Jumu'ah:11|Al-Munafiqun:11|At-Taghabun:18|Ath-Thalaq:12|At-Tahrim:12|Al-Mulk:30|Al-Qalam:52|Al-Haqqah:52|Al-Ma'arij:44|Nuh:28|Al-Jinn:28|Al-Muzzammil:20|Al-Muddatstsir:56|Al-Qiyamah:40|Al-Insan:31|Al-Mursalat:50|An-Naba':40|An-Nazi'at:46|'Abasa:42|At-Takwir:29|Al-Infithar:19|Al-Muthaffifin:36|Al-Insyiqaq:25|Al-Buruj:22|Ath-Thariq:17|Al-A'la:19|Al-Ghasyiyah:26|Al-Fajr:30|Al-Balad:20|Asy-Syams:15|Al-Lail:21|Adh-Dhuha:11|Asy-Syarh:8|At-Tin:8|Al-'Alaq:19|Al-Qadr:5|Al-Bayyinah:8|Az-Zalzalah:8|Al-'Adiyat:11|Al-Qari'ah:11|At-Takatsur:8|Al-'Ashr:3|Al-Humazah:9|Al-Fil:5|Quraisy:4|Al-Ma'un:7|Al-Kautsar:3|Al-Kafirun:6|An-Nashr:3|Al-Masad:5|Al-Ikhlash:4|Al-Falaq:5|An-Nas:6"
  .split("|").map(s => { const [nama, n] = s.split(":"); return { nama, ayat: +n }; });
