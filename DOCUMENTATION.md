# Dokumentasi Pengembangan — Media Pembelajaran Interaktif Algoritma Bubble Sort (BubbleLab)

Media pembelajaran berbasis website interaktif untuk materi **Algoritma Bubble Sort** peserta didik **Kelas X PPLG SMK (Fase E — Kurikulum Merdeka)**, disusun selaras dengan **Modul Ajar Bubble Sort SMK Negeri 2 Surakarta** menggunakan HTML5, CSS3, dan JavaScript Vanilla tanpa framework maupun backend.

---

## 1. Struktur Direktori Proyek

```text
bubble-sort-learning/
├── index.html                  # Kerangka HTML5 utama (sidebar, topbar, kontainer konten, modal, toast)
├── DOCUMENTATION.md            # Dokumentasi arsitektur, fitur, fungsi, alur simulator, dan changelog
├── css/
│   ├── style.css               # Design tokens, tema warna konsisten, layout sidebar/topbar, modal, responsivitas
│   ├── dashboard.css           # Styling halaman Beranda, hero animasi, statistik progres, dan peta modul
│   ├── learning.css            # Styling modul pembelajaran 1–10, widget interaktif, code playground, kuis, tantangan
│   └── simulator.css           # Styling simulator balok vertikal, legenda 4 warna, kontrol, telemetri, riwayat log
├── js/
│   ├── progress.js             # Katalog 10 modul, glosarium 16 istilah, & manajemen state LocalStorage
│   ├── simulator.js            # Mesin algoritma murni (BubbleSortEngine) + komponen visualisasi animasi
│   ├── lessons.js              # Konten interaktif, LKPD, animasi analogi, playground kode, & efisiensi (Modul 1–8)
│   ├── quiz.js                 # Evaluasi interaktif 18 soal beragam tipe, feedback, & rapor KKTP 75 (Modul 9)
│   ├── challenges.js           # 6 tantangan praktik interaktif & formulir refleksi peserta didik (Modul 10)
│   ├── navigation.js           # Navigasi sidebar/mobile drawer, router hash, dan modal alat bantu belajar
│   └── app.js                  # Entry point aplikasi, Beranda/Dashboard, animasi hero, & dispatcher rute
└── assets/
    ├── icons/
    │   └── logo.svg            # Ikon logo vektor BubbleLab
    └── images/
        └── bubble-analogy.svg  # Ilustrasi vektor analogi gelembung udara di dalam gelas air
```

---

## 2. Fungsi Setiap File

| File | Peran & Tanggung Jawab |
| :--- | :--- |
| `index.html` | Menyediakan struktur semantik HTML5 (sidebar navigasi, topbar sticky, area konten utama, jendela modal reusable, toast notifikasi) dan memuat seluruh CSS serta JS modular melalui tag `<script defer>` agar kompatibel saat dibuka langsung via `file://` maupun Live Server. |
| `css/style.css` | Mendefinisikan variabel CSS (`--sim-normal`, `--sim-compare`, `--sim-swap`, `--sim-sorted`), tipografi nyaman baca (`Plus Jakarta Sans` & `JetBrains Mono`), tombol, kartu, modal, toast, dan breakpoint responsif. |
| `css/dashboard.css` | Mengatur tata letak Beranda: banner hero gradien, panggung ilustrasi pengurutan mini, 4 kartu statistik progres, kartu tujuan pembelajaran, serta grid peta 10 modul. |
| `css/learning.css` | Mengatur tampilan halaman modul, banner tujuan, pertanyaan pemantik, tab anatomi istilah, pass stepper, editor/viewer pseudocode & konsol playground, kuis interaktif, rapor KKTP, dan arena tantangan. |
| `css/simulator.css` | Mengatur panggung visualisasi balok vertikal proporsional dengan transisi horizontal `left` untuk animasi pertukaran yang halus, legenda 4 warna, dek kontrol, panel narasi dinamis, telemetri, dan log riwayat. |
| `js/progress.js` | Menyimpan katalog `MODULES` (1–10), daftar `GLOSSARY` (16 istilah), dan `ProgressStore` berbasis `localStorage` (`bubbleSortLearning_v1`) dengan fallback memori aman. |
| `js/simulator.js` | Memisahkan total logika algoritma (`BubbleSortEngine`) dari animasi tampilan (`BubbleSortSimulator`) serta menyediakan `SimulatorRegistry` untuk menghentikan timer otomatis saat berpindah halaman. |
| `js/lessons.js` | Merender Modul 1 sampai Modul 8 lengkap dengan tujuan pembelajaran, contoh konkret modul ajar, visualisasi interaktif unik di tiap modul, aktivitas LKPD, ringkasan, dan cek pemahaman singkat. |
| `js/quiz.js` | Mengelola Evaluasi Modul 9 berisi 18 soal bertahap (pilihan ganda, benar/salah, keputusan swap visual, menyusun urutan langkah, prediksi pass, pseudocode, dan Big O) beserta rapor nilai KKTP 75. |
| `js/challenges.js` | Mengelola Modul 10 berisi 6 tantangan praktik (mode "Kamu adalah Algoritmanya" ascending/descending, penyusun hasil Pass 1, penghitung swap terverifikasi mesin algoritma, pengayaan 6 angka) dan refleksi siswa. |
| `js/navigation.js` | Menangani perpindahan rute, drawer sidebar mobile, sinkronisasi progress bar sidebar, tombol Resume Learning, serta jendela modal Glosarium, Bookmark, Catatan Pribadi (termasuk unduh `.txt`), dan Reset Progres. |
| `js/app.js` | Menjalankan inisialisasi aplikasi (`bootstrap`), merender halaman Beranda beserta animasi mini hero `[7, 3, 5, 2]`, dan menyalurkan rute ke `lessons.js`, `quiz.js`, atau `challenges.js`. |

---

## 3. Lokasi Implementasi Setiap Fitur

- **Dashboard / Beranda & Peta Pembelajaran**: `js/app.js` (`renderDashboard`, `startHeroAnimation`) & `css/dashboard.css`
- **Modul 1 – Pengenalan Sorting (+ Pemantik, Demo Acak vs Urut, Visualisasi Asc/Desc, LKPD 1)**: `js/lessons.js` (`renderModule1`)
- **Modul 2 – Pengenalan Bubble Sort (+ Analogi Gelembung SVG & Langkah `[7, 3, 5, 2]`)**: `js/lessons.js` (`renderModule2`) & `assets/images/bubble-analogy.svg`
- **Modul 3 – Mekanisme 6 Istilah (+ Eksplorator Interaktif & LKPD 2 `[14, 9, 21, 6, 18]`)**: `js/lessons.js` (`renderModule3`)
- **Modul 4 – Simulator Interaktif Utama**: `js/lessons.js` (`renderModule4`) + `js/simulator.js` (`BubbleSortSimulator`)
- **Modul 5 – Proses Bertahap `[7, 3, 5, 2]` Pass 1–3**: `js/lessons.js` (`renderModule5`)
- **Modul 6 – Simulator Dual Mode Ascending & Descending**: `js/lessons.js` (`renderModule6`) + `js/simulator.js`
- **Modul 7 – Pseudocode Interaktif, Kode JS, & Code Playground**: `js/lessons.js` (`renderModule7`)
- **Modul 8 – Analisis Efisiensi Big O, Slider Pertumbuhan `n`, & Komparasi Flag `swapped`**: `js/lessons.js` (`renderModule8`)
- **Modul 9 – Evaluasi 18 Soal & Rapor KKTP 75**: `js/quiz.js` (`renderModule9`, `getPredicateAndAction`)
- **Modul 10 – 6 Tantangan Praktik Interaktif & Refleksi Siswa**: `js/challenges.js` (`renderModule10`)
- **Progress Tracking & Resume Learning**: `js/progress.js` (`ProgressStore`) & `js/navigation.js`
- **Bookmark, Catatan Pribadi (+ Ekspor `.txt`), Glosarium, & Reset Progres**: `js/navigation.js` (`openGlossaryModal`, `openBookmarksModal`, `openNotesModal`, `openResetModal`)

---

## 4. Nama Fungsi & Objek Penting

### `js/simulator.js`
- `BubbleSortEngine.createInitialElements(numbers)` — Membentuk objek elemen `{ uid, value }` agar tiap balok dapat dianimasikan perpindahannya.
- `BubbleSortEngine.parseAndValidateInput(rawString)` — Memvalidasi input kustom (3–10 bilangan bulat 1–999).
- `BubbleSortEngine.generateRandomArray(length)` — Membuat array angka acak unik untuk tombol Shuffle.
- `BubbleSortEngine.shouldSwap(leftVal, rightVal, direction)` — Menentukan kondisi tukar (`>` untuk `asc`, `<` untuk `desc`).
- `BubbleSortEngine.performSwap(arr, idxA, idxB)` — Melakukan pertukaran secara immutable (tidak merusak array asal).
- `BubbleSortEngine.buildSortedIndices(n, completedPasses)` — Menghasilkan daftar indeks yang masuk *Sorted Portion*.
- `BubbleSortEngine.generateSteps(initialNumbers, options)` — Menghasilkan daftar snapshot langkah lengkap (`init`, `compare`, `swap`, `keep`, `pass_complete`, `early_stop`, `done`).
- `BubbleSortSimulator` — Komponen UI simulator dengan metode `play()`, `pause()`, `stepForward()`, `stepBackward()`, `runNextPass()`, `reset()`, `setDirection()`, dan `loadData()`.

### `js/progress.js`
- `ProgressStore.markModuleComplete(id)` / `toggleModuleComplete(id)` — Menyimpan status selesai modul.
- `ProgressStore.getProgressStats()` — Menghitung persentase penyelesaian dan modul berikutnya yang disarankan.
- `ProgressStore.toggleBookmark(id)` / `saveNote(key, text)` — Mengelola bookmark dan catatan pribadi di LocalStorage.
- `ProgressStore.saveQuizResult(result)` / `markChallengeComplete(id, meta)` — Menyimpan hasil evaluasi KKTP 75 dan tantangan praktik.
- `ProgressStore.resetProgress(includePersonalData)` — Mereset progres dengan opsi mempertahankan atau menghapus bookmark & catatan.

### `js/navigation.js`
- `Navigation.navigateTo(route)` — Menghentikan timer simulator aktif, menyimpan rute terakhir untuk Resume Learning, memperbarui hash URL, dan merender halaman target.

---

## 5. Alur Kerja Simulator (Step-Based Architecture)

Simulator menggunakan pola **pemisahan penuh antara logika algoritma dan animasi visual**:

1. **Input & Validasi**: Data awal (default `[7, 3, 5, 2]`, preset, hasil Shuffle, atau Input Kustom) divalidasi oleh `parseAndValidateInput()`.
2. **Pembentukan Snapshot Langkah (`generateSteps`)**: Mesin algoritma menjalankan Bubble Sort pada salinan array dengan `uid` tetap per elemen dan mencatat setiap kejadian atomik ke array `steps[]`:
   - `init`: kondisi awal sebelum perbandingan dimulai.
   - `compare`: dua elemen bersebelahan disorot **Kuning** disertai alasan apakah perlu ditukar; penghitung `comparisons` bertambah 1.
   - `swap`: dua elemen disorot **Merah**, posisi keduanya ditukar dalam snapshot, penghitung `swaps` bertambah 1, dan CSS `transition: left` meluncurkan kedua balok saling bertukar tempat.
   - `keep`: dua elemen disorot **Kuning** dan dipertahankan posisinya tanpa swap.
   - `pass_complete`: satu elemen ekstrem di akhir *Unsorted Portion* ditandai **Hijau** (*Sorted Portion*) sehingga tidak dibandingkan kembali pada pass selanjutnya.
   - `early_stop` *(opsional pada optimasi flag `swapped`)*: berhenti lebih cepat jika satu pass tanpa pertukaran.
   - `done`: seluruh elemen ditandai **Hijau** dengan ringkasan total comparison dan swap.
3. **Kontrol Pemutaran**:
   - **Play / Pause**: Menjalankan/menghentikan timer `setTimeout` sesuai `speedLevel` (0.5× hingga 3×).
   - **Step / Mundur**: Memajukan atau memundurkan `currentStep` satu snapshot untuk pengamatan rinci.
   - **Next Pass**: Memutar hingga tepat mencapai snapshot `pass_complete` (atau `done`) berikutnya lalu otomatis berhenti agar siswa dapat membaca kesimpulan pass tersebut.
   - **Reset**: Menghentikan timer dan mengembalikan `currentStep = 0` beserta seluruh status tampilan ke awal secara utuh.

---

## 6. Cara Menjalankan Website

Website dapat dijalankan **sepenuhnya secara lokal tanpa server maupun instalasi dependensi**:

### Cara 1: Membuka Langsung via Browser
1. Masuk ke folder `bubble-sort-learning/`.
2. Klik dua kali file `index.html` (atau klik kanan → *Open with* → Google Chrome / Microsoft Edge / Firefox).
3. Seluruh fitur, visualisasi, simulator, evaluasi, tantangan, dan penyimpanan LocalStorage langsung aktif.

### Cara 2: Menggunakan Live Server (VS Code)
1. Buka folder `bubble-sort-learning/` di Visual Studio Code.
2. Klik kanan pada `index.html` → pilih **Open with Live Server**.
3. Website akan terbuka di `http://127.0.0.1:5500/index.html`.

---

## 7. Catatan Perubahan dan Pengembangan (Changelog)

| Versi / Tanggal | File Terkait | Deskripsi Perubahan & Tujuan |
| :--- | :--- | :--- |
| **v1.0.0** (2026-12-07) | `index.html`, `css/*`, `assets/*` | Pembuatan kerangka HTML5 semantik, aset vektor logo & analogi gelembung, serta sistem desain CSS3 responsif dengan 4 warna semantik konsisten (Biru, Kuning, Merah, Hijau). |
| **v1.0.0** (2026-12-07) | `js/progress.js`, `js/navigation.js` | Implementasi persistensi `localStorage`, navigasi 10 modul + mobile drawer, Resume Learning, Glosarium 16 istilah, Bookmark, Catatan Pribadi (+ ekspor `.txt`), dan Reset Progres berkonfirmasi. |
| **v1.0.0** (2026-12-07) | `js/simulator.js` | Implementasi `BubbleSortEngine` (step-based immutable) dan komponen `BubbleSortSimulator` dengan animasi pergeseran fisik balok, kontrol Play/Pause/Step/Mundur/Next Pass/Reset/Speed/Shuffle/Custom Input, dan mode Ascending/Descending. |
| **v1.0.0** (2026-12-07) | `js/lessons.js` | Implementasi lengkap Modul 1–8 selaras Modul Ajar SMKN 2 Surakarta: pemantik, demo acak vs urut, visualisasi asc/desc, aktivitas LKPD 1 & 2, analogi gelembung, eksplorator 6 istilah, pass-by-pass `[7, 3, 5, 2]`, pseudocode & JS interaktif, code playground, grafik pertumbuhan Big O, dan komparasi flag `swapped`. |
| **v1.0.0** (2026-12-07) | `js/quiz.js`, `js/challenges.js`, `js/app.js` | Implementasi Modul 9 (18 soal bertahap + rapor KKTP 75 & rekomendasi remedial/pengayaan), Modul 10 (6 tantangan praktik interaktif + refleksi siswa), dan integrasi Beranda dengan animasi mini hero. |
| **v1.0.1** (2026-12-07) | `css/learning.css`, `js/lessons.js`, `js/simulator.js`, `js/navigation.js`, `js/challenges.js` | Perbaikan kualitas pasca-audit: (1) menambahkan kelas responsif `.playground-controls-grid` pada Modul 7, (2) menghubungkan `id` unik antara `<label>` dan `<input>` data kustom di `BubbleSortSimulator.buildShell`, (3) menyinkronkan status tombol `#mod-bookmark-btn` saat topbar bookmark ditekan di `syncTopbar()`, (4) memperbaiki duplikasi atribut `style` pada tombol kartu Tantangan #4 (`mountPass1Builder`), dan (5) menambahkan animasi jeda swap 460ms di `mountInteractiveSort` agar sorotan merah saat tukar tidak tumpang tindih dengan sorotan kuning pasangan berikutnya. |
