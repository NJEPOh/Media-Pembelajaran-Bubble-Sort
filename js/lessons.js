/* =========================================================
   lessons.js — Interactive Pedagogical Content for Modules 1–8
   Aligned with Modul Ajar Bubble Sort X PPLG (SMKN 2 Surakarta)
   ========================================================= */

(function (global) {
  'use strict';

  const BubbleLearn = (global.BubbleLearn = global.BubbleLearn || {});

  /* ---------------------------------------------------------
     Shared Helpers: Module Header, Quick Check, & Footer Nav
     --------------------------------------------------------- */
  function renderModuleShell(moduleId, subtitle, objectives, bodyHtml, summaryPoints, quickCheck) {
    const store = BubbleLearn.ProgressStore;
    const mod = store.getModuleMeta(moduleId);
    const isDone = store.isModuleCompleted(moduleId);
    const isBm = store.isBookmarked(moduleId);
    const prevMod = BubbleLearn.MODULES[mod.number - 2] || null;
    const nextMod = BubbleLearn.MODULES[mod.number] || null;

    const summaryHtml = summaryPoints && summaryPoints.length
      ? '<section class="summary-box">' +
          '<h3>✨ Ringkasan Materi</h3>' +
          '<ul class="summary-list">' +
            summaryPoints.map(function (pt) { return '<li>' + pt + '</li>'; }).join('') +
          '</ul>' +
        '</section>'
      : '';

    const quickCheckHtml = quickCheck
      ? '<section class="quick-check-card" id="quick-check-section">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
            '<span class="badge badge-blue">🧠 Cek Pemahaman Singkat</span>' +
            '<span style="font-size:0.84rem;color:var(--text-muted);font-weight:600;">Jawab benar untuk menandai modul selesai otomatis</span>' +
          '</div>' +
          '<h3 style="font-size:1.08rem;margin-bottom:6px;">' + quickCheck.question + '</h3>' +
          '<div class="quick-check-options">' +
            quickCheck.options.map(function (opt, idx) {
              const letter = String.fromCharCode(65 + idx);
              return (
                '<button type="button" class="option-btn" data-qc-idx="' + idx + '">' +
                  '<span class="option-letter">' + letter + '</span>' +
                  '<span>' + opt + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<div id="quick-check-feedback" class="hidden"></div>' +
        '</section>'
      : '';

    return (
      '<div class="view-fade-in">' +
        '<header class="module-header-card">' +
          '<div class="module-header-meta">' +
            '<div class="module-header-badges">' +
              '<span class="badge badge-blue">' + mod.icon + ' ' + BubbleLearn.escapeHtml(mod.phase) + '</span>' +
              '<span class="badge badge-neutral">⏱ ' + BubbleLearn.escapeHtml(mod.duration) + '</span>' +
              '<span class="badge ' + (isDone ? 'badge-green' : 'badge-yellow') + '" id="module-status-pill">' +
                (isDone ? '✓ Sudah Selesai' : '● Belum Selesai') +
              '</span>' +
            '</div>' +
            '<div class="module-header-tools">' +
              '<button type="button" class="btn btn-secondary btn-sm" id="mod-bookmark-btn">' +
                (isBm ? '★ Tersimpan di Bookmark' : '☆ Tandai Bookmark') +
              '</button>' +
              '<button type="button" class="btn btn-soft btn-sm" id="mod-note-btn">📝 Catatan Modul</button>' +
            '</div>' +
          '</div>' +
          '<h1 class="module-header-title">' + BubbleLearn.escapeHtml(mod.title) + '</h1>' +
          '<p class="module-header-subtitle">' + subtitle + '</p>' +
        '</header>' +

        '<section class="objective-banner">' +
          '<h3>🎯 Tujuan Pembelajaran Modul Ini</h3>' +
          '<ul>' + objectives.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ul>' +
        '</section>' +

        '<div class="lesson-stack">' +
          bodyHtml +
          summaryHtml +
          quickCheckHtml +
        '</div>' +

        '<footer class="module-footer-nav">' +
          '<div>' +
            (prevMod
              ? '<button type="button" class="btn btn-secondary" data-nav-target="' + prevMod.id + '">← ' + BubbleLearn.escapeHtml(prevMod.shortTitle) + '</button>'
              : '<button type="button" class="btn btn-secondary" data-nav-target="dashboard">← Kembali ke Beranda</button>') +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
            '<button type="button" class="btn ' + (isDone ? 'btn-secondary' : 'btn-success') + '" id="mod-toggle-complete-btn">' +
              (isDone ? '✓ Modul Selesai (Klik untuk Batal)' : '✓ Tandai Modul Selesai') +
            '</button>' +
            (nextMod
              ? '<button type="button" class="btn btn-primary" data-nav-target="' + nextMod.id + '">Lanjut: ' + BubbleLearn.escapeHtml(nextMod.shortTitle) + ' →</button>'
              : '<button type="button" class="btn btn-primary" data-nav-target="dashboard">Selesai • Ke Beranda →</button>') +
          '</div>' +
        '</footer>' +
      '</div>'
    );
  }

  function bindCommonModuleEvents(container, moduleId, quickCheck) {
    const store = BubbleLearn.ProgressStore;

    // Navigation buttons
    container.querySelectorAll('[data-nav-target]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        BubbleLearn.Navigation.navigateTo(btn.getAttribute('data-nav-target'));
      });
    });

    // Bookmark button
    const bmBtn = container.querySelector('#mod-bookmark-btn');
    if (bmBtn) {
      bmBtn.addEventListener('click', function () {
        const added = store.toggleBookmark(moduleId);
        bmBtn.textContent = added ? '★ Tersimpan di Bookmark' : '☆ Tandai Bookmark';
        BubbleLearn.showToast(added ? 'Modul disimpan ke Bookmark ★' : 'Bookmark dihapus.', added ? 'success' : 'warning');
      });
    }

    // Note button
    const noteBtn = container.querySelector('#mod-note-btn');
    if (noteBtn) {
      noteBtn.addEventListener('click', function () {
        BubbleLearn.Navigation.openNotesModal(moduleId);
      });
    }

    // Toggle complete button
    const toggleBtn = container.querySelector('#mod-toggle-complete-btn');
    const statusPill = container.querySelector('#module-status-pill');
    function syncDoneUI(done) {
      if (toggleBtn) {
        toggleBtn.className = 'btn ' + (done ? 'btn-secondary' : 'btn-success');
        toggleBtn.textContent = done ? '✓ Modul Selesai (Klik untuk Batal)' : '✓ Tandai Modul Selesai';
      }
      if (statusPill) {
        statusPill.className = 'badge ' + (done ? 'badge-green' : 'badge-yellow');
        statusPill.textContent = done ? '✓ Sudah Selesai' : '● Belum Selesai';
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        const nowDone = store.toggleModuleComplete(moduleId);
        syncDoneUI(nowDone);
        BubbleLearn.showToast(
          nowDone ? 'Hebat! Modul ditandai selesai ✓' : 'Status selesai dibatalkan.',
          nowDone ? 'success' : 'warning'
        );
      });
    }

    // Quick Check interaction
    if (quickCheck) {
      const optBtns = container.querySelectorAll('[data-qc-idx]');
      const fbEl = container.querySelector('#quick-check-feedback');

      optBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const picked = parseInt(btn.getAttribute('data-qc-idx'), 10);
          const isCorrect = picked === quickCheck.correctIndex;

          optBtns.forEach(function (b) {
            const idx = parseInt(b.getAttribute('data-qc-idx'), 10);
            b.classList.remove('selected', 'correct', 'wrong');
            if (idx === picked) {
              b.classList.add(isCorrect ? 'correct' : 'wrong');
            }
            if (!isCorrect && idx === quickCheck.correctIndex) {
              b.classList.add('correct');
            }
          });

          if (fbEl) {
            fbEl.className = 'feedback-box ' + (isCorrect ? 'correct' : 'wrong');
            fbEl.innerHTML =
              '<strong>' + (isCorrect ? '✅ Tepat Sekali! ' : '❌ Belum Tepat. ') + '</strong>' +
              quickCheck.explanation;
          }

          if (isCorrect) {
            store.saveQuickCheck(moduleId, true);
            syncDoneUI(true);
            BubbleLearn.showToast('Pemahaman terkonfirmasi! Modul ditandai selesai ✓', 'success');
          }
        });
      });
    }
  }

  /* =========================================================
     MODUL 1 — PENGENALAN SORTING
     ========================================================= */
  function renderModule1(container) {
    const objectives = [
      'Menjelaskan pengertian pengurutan data (<em>sorting</em>) dengan tepat.',
      'Menyebutkan manfaat data terurut dalam kehidupan sehari-hari dan pengembangan perangkat lunak.',
      'Membedakan pengurutan secara menaik (<em>ascending</em>) dan menurun (<em>descending</em>) beserta contoh penerapannya.'
    ];

    const bodyHtml =
      '<!-- Pertanyaan Pemantik (Modul Ajar) -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">?</span> Pertanyaan Pemantik</h2>' +
        '<p>Sebelum masuk ke materi, pikirkan tiga situasi nyata berikut. Klik setiap kartu untuk melihat kaitannya dengan pemrograman!</p>' +
        '<div class="spark-grid">' +
          '<button type="button" class="spark-card" data-spark="0">' +
            '<div class="spark-q">1. Saat berbelanja di aplikasi toko daring (e-commerce), fitur apa yang paling sering dipakai agar produk termurah muncul paling atas?</div>' +
            '<div class="spark-hint">👆 Klik untuk lihat pembahasan</div>' +
            '<div class="spark-answer hidden">Fitur <strong>Urutkan: Harga Termurah (Terendah ke Tertinggi)</strong> — inilah penerapan pengurutan <em>ascending</em>!</div>' +
          '</button>' +
          '<button type="button" class="spark-card" data-spark="1">' +
            '<div class="spark-q">2. Bagaimana cara menyusun barisan siswa berdasarkan tinggi badan dari terpendek hingga tertinggi tanpa komputer?</div>' +
            '<div class="spark-hint">👆 Klik untuk lihat pembahasan</div>' +
            '<div class="spark-answer hidden">Kita membandingkan tinggi siswa satu sama lain lalu menukar posisi yang lebih tinggi ke belakang secara bertahap hingga rapi.</div>' +
          '</button>' +
          '<button type="button" class="spark-card" data-spark="2">' +
            '<div class="spark-q">3. Mengapa program komputer memerlukan aturan langkah yang jelas agar dapat mengurutkan ratusan nilai ulangan secara otomatis?</div>' +
            '<div class="spark-hint">👆 Klik untuk lihat pembahasan</div>' +
            '<div class="spark-answer hidden">Komputer tidak bisa menebak. Ia membutuhkan <strong>algoritma</strong> (aturan langkah logis yang jelas dan terukur) agar hasilnya selalu akurat.</div>' +
          '</button>' +
        '</div>' +
      '</section>' +

      '<!-- 1. Apa Itu Sorting? -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">1</span> Apa Itu Sorting?</h2>' +
        '<p>Dalam kehidupan sehari-hari maupun dunia pemrograman, kita sering berhadapan dengan sekumpulan data yang masih tersusun secara acak. <strong>Pengurutan data (<em>sorting</em>)</strong> adalah proses menyusun sekumpulan elemen data berdasarkan aturan atau urutan tertentu agar tersusun rapi dan mudah digunakan.</p>' +
        '<div class="example-grid">' +
          '<div class="example-tile"><span class="example-tile-icon">🎓</span><h4>Nilai Ujian Siswa</h4><p>Mengurutkan nilai ulangan kelas X PPLG untuk menentukan peringkat juara 1 sampai 5.</p></div>' +
          '<div class="example-tile"><span class="example-tile-icon">🛒</span><h4>Harga di E-Commerce</h4><p>Menyaring harga barang dari yang paling murah hingga termahal agar mudah dipilih pembeli.</p></div>' +
          '<div class="example-tile"><span class="example-tile-icon">🔤</span><h4>Nama Berdasarkan Abjad</h4><p>Menyusun daftar hadir siswa atau daftar kontak di ponsel dari huruf A sampai Z.</p></div>' +
          '<div class="example-tile"><span class="example-tile-icon">🏆</span><h4>Peringkat Pemain Game</h4><p>Menampilkan papan skor (<em>leaderboard</em>) dengan pemain berskor tertinggi di urutan teratas.</p></div>' +
        '</div>' +
      '</section>' +

      '<!-- 2. Mengapa Data Perlu Diurutkan? -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">2</span> Mengapa Data Perlu Diurutkan?</h2>' +
        '<p>Data yang sudah tersusun teratur memberikan empat manfaat nyata bagi pengguna maupun sistem aplikasi:</p>' +
        '<div class="example-grid">' +
          '<div class="example-tile"><span class="example-tile-icon">🔍</span><h4>Mempermudah Pencarian Data</h4><p>Mencari nama pada daftar absen yang urut abjad jauh lebih cepat dibanding daftar acak.</p></div>' +
          '<div class="example-tile"><span class="example-tile-icon">🎯</span><h4>Identifikasi Tertinggi &amp; Terendah</h4><p>Nilai maksimum dan minimum langsung terlihat di ujung pertama atau ujung terakhir data.</p></div>' +
          '<div class="example-tile"><span class="example-tile-icon">📋</span><h4>Informasi Lebih Terstruktur</h4><p>Laporan nilai, katalog barang, dan tabel statistik jauh lebih nyaman dibaca pengguna.</p></div>' +
          '<div class="example-tile"><span class="example-tile-icon">⚡</span><h4>Membantu Pengolahan Aplikasi</h4><p>Algoritma lain seperti pencarian cepat (<em>binary search</em>) dan deteksi duplikat butuh data terurut.</p></div>' +
        '</div>' +

        '<!-- Mini Interactive Demo: Cari angka di data acak vs terurut -->' +
        '<div class="interactive-widget">' +
          '<div class="widget-toolbar">' +
            '<span class="widget-title">🔬 Eksperimen Mini: Bandingkan Data Acak vs Data Terurut</span>' +
            '<button type="button" class="btn btn-soft btn-sm" id="m1-toggle-sorted-demo">Tampilkan Versi Terurut</button>' +
          '</div>' +
          '<p style="font-size:0.92rem;margin-bottom:10px;" id="m1-find-prompt">Coba temukan <strong>nilai tertinggi</strong> dan <strong>nilai terendah</strong> dari deretan nilai 10 siswa di bawah ini:</p>' +
          '<div class="array-chips" id="m1-find-chips"></div>' +
          '<p style="font-size:0.88rem;color:var(--text-muted);margin-top:8px;" id="m1-find-note">Pada data acak, kamu harus memeriksa seluruh angka satu per satu dari kiri ke kanan!</p>' +
        '</div>' +
      '</section>' +

      '<!-- 3. Jenis Pengurutan: Ascending & Descending -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">3</span> Jenis Pengurutan: Ascending dan Descending</h2>' +
        '<p>Secara umum, pengurutan data dibagi menjadi dua arah utama yang wajib dikuasai calon pengembang perangkat lunak:</p>' +
        '<div class="data-table-wrap">' +
          '<table class="data-table">' +
            '<thead><tr><th>Jenis Urutan</th><th>Arah Susunan</th><th>Contoh Data Angka</th><th>Contoh Penerapan Nyata</th></tr></thead>' +
            '<tbody>' +
              '<tr>' +
                '<td><span class="badge badge-blue">↑ Ascending (Menaik)</span></td>' +
                '<td>Dari nilai <strong>terkecil ke terbesar</strong> (atau abjad A → Z).</td>' +
                '<td><code>[12, 25, 38, 49, 60]</code></td>' +
                '<td>Filter harga termurah di toko daring, urutan abjad daftar hadir siswa, waktu tempuh lari tercepat.</td>' +
              '</tr>' +
              '<tr>' +
                '<td><span class="badge badge-purple">↓ Descending (Menurun)</span></td>' +
                '<td>Dari nilai <strong>terbesar ke terkecil</strong> (atau abjad Z → A).</td>' +
                '<td><code>[60, 49, 38, 25, 12]</code></td>' +
                '<td>Peringkat juara kelas (nilai tertinggi di atas), papan skor (<em>leaderboard</em>) gim, daftar produk terlaris.</td>' +
              '</tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +

        '<!-- Interactive Ascending vs Descending Comparison Playground -->' +
        '<div class="interactive-widget">' +
          '<div class="widget-toolbar">' +
            '<span class="widget-title">🎛️ Coba Sendiri: Visualisasi Ascending vs Descending</span>' +
            '<div class="widget-btn-row">' +
              '<select id="m1-dataset-select" class="select-input" style="width:auto;padding:7px 12px;font-size:0.88rem;">' +
                '<option value="modul">Angka Modul [12, 25, 38, 49, 60]</option>' +
                '<option value="harga">Harga Barang E-Commerce</option>' +
                '<option value="nilai">Nilai Ujian X PPLG</option>' +
                '<option value="game">Skor Leaderboard Gim</option>' +
              '</select>' +
              '<button type="button" class="btn btn-secondary btn-sm" id="m1-btn-shuffle">🔀 Acak</button>' +
              '<button type="button" class="btn btn-primary btn-sm" id="m1-btn-asc">↑ Ascending</button>' +
              '<button type="button" class="btn btn-soft btn-sm" id="m1-btn-desc">↓ Descending</button>' +
            '</div>' +
          '</div>' +
          '<div id="m1-sort-status" class="callout callout-info" style="margin:0 0 12px;padding:10px 14px;font-size:0.9rem;"></div>' +
          '<div class="asc-desc-stage" id="m1-asc-desc-stage"></div>' +
        '</div>' +
      '</section>' +

      '<!-- Mini Aktivitas LKPD 1 (Klasifikasi Kasus) -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">4</span> Aktivitas LKPD: Klasifikasi Kasus Nyata</h2>' +
        '<p>Latih pemahamanmu dengan 4 kasus nyata dari <strong>LKPD Modul Ajar</strong>. Pilih apakah kasus berikut lebih tepat menggunakan <em>Ascending</em> atau <em>Descending</em>!</p>' +
        '<div id="m1-lkpd-list" style="display:flex;flex-direction:column;gap:12px;margin-top:12px;"></div>' +
      '</section>';

    const summary = [
      '<strong>Sorting</strong> adalah proses menyusun data acak menjadi urutan teratur berdasarkan aturan tertentu.',
      'Data terurut mempercepat pencarian, memudahkan identifikasi nilai tertinggi/terendah, dan membantu pemrosesan aplikasi.',
      '<strong>Ascending</strong> mengurutkan dari terkecil ke terbesar (A–Z), misalnya <code>[12, 25, 38, 49, 60]</code>.',
      '<strong>Descending</strong> mengurutkan dari terbesar ke terkecil (Z–A), misalnya <code>[60, 49, 38, 25, 12]</code>.'
    ];

    const quickCheck = {
      question: 'Sebuah aplikasi papan skor (leaderboard) gim ingin menampilkan pemain dengan skor tertinggi di posisi paling atas. Jenis pengurutan apa yang tepat digunakan?',
      options: [
        'Ascending (kecil ke besar)',
        'Descending (besar ke kecil)',
        'Pengurutan acak tanpa aturan',
        'Pengurutan berdasarkan huruf vokal'
      ],
      correctIndex: 1,
      explanation: 'Papan skor (leaderboard) menempatkan nilai skor terbesar di posisi #1 (paling atas), sehingga menggunakan urutan <strong>Descending</strong> (terbesar ke terkecil).'
    };

    container.innerHTML = renderModuleShell(
      'module-1',
      'Mengenal konsep dasar pengurutan data, manfaatnya dalam aplikasi nyata, serta perbedaan arah ascending dan descending.',
      objectives,
      bodyHtml,
      summary,
      quickCheck
    );

    bindCommonModuleEvents(container, 'module-1', quickCheck);

    // Interactive Spark Cards
    container.querySelectorAll('.spark-card').forEach(function (card) {
      card.addEventListener('click', function () {
        const ans = card.querySelector('.spark-answer');
        const hint = card.querySelector('.spark-hint');
        if (ans) ans.classList.toggle('hidden');
        if (hint) hint.textContent = ans.classList.contains('hidden') ? '👆 Klik untuk lihat pembahasan' : '✅ Terbuka (klik lagi untuk tutup)';
      });
    });

    // Interactive Unsorted vs Sorted mini demo
    const demoNumbers = [78, 64, 95, 71, 88, 59, 82, 91, 67, 74];
    let demoSorted = false;
    const findChipsEl = container.querySelector('#m1-find-chips');
    const findNoteEl = container.querySelector('#m1-find-note');
    const findBtn = container.querySelector('#m1-toggle-sorted-demo');

    function renderFindDemo() {
      const arr = demoSorted ? demoNumbers.slice().sort(function (a, b) { return a - b; }) : demoNumbers;
      findChipsEl.innerHTML = arr.map(function (v, idx) {
        let cls = 'array-chip';
        if (demoSorted && (idx === 0 || idx === arr.length - 1)) cls += ' sorted';
        return '<span class="' + cls + '">' + v + '</span>';
      }).join('');
      findBtn.textContent = demoSorted ? 'Kembalikan ke Data Acak' : 'Tampilkan Versi Terurut';
      findNoteEl.innerHTML = demoSorted
        ? '✅ <strong>Jauh lebih mudah!</strong> Nilai terendah (<strong>59</strong>) langsung di posisi paling kiri dan nilai tertinggi (<strong>95</strong>) langsung di posisi paling kanan.'
        : 'Pada data acak, kamu harus memeriksa seluruh 10 angka satu per satu untuk memastikan mana yang paling rendah dan paling tinggi.';
    }
    if (findBtn) {
      findBtn.addEventListener('click', function () {
        demoSorted = !demoSorted;
        renderFindDemo();
      });
      renderFindDemo();
    }

    // Interactive Ascending vs Descending Visualizer
    const datasets = {
      modul: [
        { val: 38, display: '38', sub: 'Elemen C' },
        { val: 12, display: '12', sub: 'Elemen A' },
        { val: 60, display: '60', sub: 'Elemen E' },
        { val: 25, display: '25', sub: 'Elemen B' },
        { val: 49, display: '49', sub: 'Elemen D' }
      ],
      harga: [
        { val: 22000, display: 'Rp22.000', sub: 'Buku Gambar' },
        { val: 8500, display: 'Rp8.500', sub: 'Pensil 2B' },
        { val: 15000, display: 'Rp15.000', sub: 'Penggaris Besi' },
        { val: 9500, display: 'Rp9.500', sub: 'Pulpen Gel' },
        { val: 12000, display: 'Rp12.000', sub: 'Penghapus Set' }
      ],
      nilai: [
        { val: 78, display: '78', sub: 'Budi' },
        { val: 92, display: '92', sub: 'Siti' },
        { val: 65, display: '65', sub: 'Raka' },
        { val: 84, display: '84', sub: 'Dina' },
        { val: 70, display: '70', sub: 'Fajar' }
      ],
      game: [
        { val: 1450, display: '1.450', sub: 'Arka_ID' },
        { val: 2890, display: '2.890', sub: 'NadiaPro' },
        { val: 980, display: '980', sub: 'BimaX' },
        { val: 3420, display: '3.420', sub: 'ZakiGG' },
        { val: 2150, display: '2.150', sub: 'Rina99' }
      ]
    };

    let activeDatasetKey = 'modul';
    let currentItems = datasets.modul.slice();
    let currentOrderMode = 'random';

    const selectEl = container.querySelector('#m1-dataset-select');
    const stageEl = container.querySelector('#m1-asc-desc-stage');
    const statusEl = container.querySelector('#m1-sort-status');

    function renderAscDescStage() {
      const modeMsg = {
        random: '<strong>Status: Data Acak.</strong> Klik tombol Ascending atau Descending untuk melihat perbedaannya!',
        asc: '<strong>↑ Mode Ascending (Terkecil → Terbesar):</strong> Nilai terkecil berada di urutan #1 (kiri) dan terus naik ke kanan.',
        desc: '<strong>↓ Mode Descending (Terbesar → Terkecil):</strong> Nilai terbesar berada di urutan #1 (kiri) dan terus turun ke kanan.'
      };
      statusEl.innerHTML = modeMsg[currentOrderMode];
      stageEl.innerHTML = currentItems.map(function (item, idx) {
        return (
          '<div class="sort-item-card ' + (currentOrderMode !== 'random' && idx === 0 ? 'rank-highlight' : '') + '">' +
            '<div class="sort-item-rank">Urutan #' + (idx + 1) + '</div>' +
            '<div class="sort-item-val">' + item.display + '</div>' +
            '<div class="sort-item-sub">' + item.sub + '</div>' +
          '</div>'
        );
      }).join('');
    }

    selectEl.addEventListener('change', function () {
      activeDatasetKey = selectEl.value;
      currentItems = datasets[activeDatasetKey].slice();
      currentOrderMode = 'random';
      renderAscDescStage();
    });

    container.querySelector('#m1-btn-shuffle').addEventListener('click', function () {
      currentItems = currentItems.slice().sort(function () { return Math.random() - 0.5; });
      currentOrderMode = 'random';
      renderAscDescStage();
    });

    container.querySelector('#m1-btn-asc').addEventListener('click', function () {
      currentItems = currentItems.slice().sort(function (a, b) { return a.val - b.val; });
      currentOrderMode = 'asc';
      renderAscDescStage();
    });

    container.querySelector('#m1-btn-desc').addEventListener('click', function () {
      currentItems = currentItems.slice().sort(function (a, b) { return b.val - a.val; });
      currentOrderMode = 'desc';
      renderAscDescStage();
    });

    renderAscDescStage();

    // Interactive LKPD 1 Cases
    const lkpdCases = [
      {
        text: '1. Menampilkan daftar 5 siswa peraih nilai tertinggi PPLG.',
        answer: 'desc',
        reason: 'Descending tepat karena nilai tertinggi harus ditampilkan di peringkat pertama (teratas).'
      },
      {
        text: '2. Menyusun daftar harga paket data dari yang paling murah.',
        answer: 'asc',
        reason: 'Ascending tepat karena harga termurah (angka terkecil) diletakkan di urutan awal.'
      },
      {
        text: '3. Menampilkan daftar lagu berdasarkan judul dari A sampai Z.',
        answer: 'asc',
        reason: 'Ascending tepat karena urutan abjad A ke Z merupakan urutan menaik.'
      },
      {
        text: '4. Menyusun waktu finis lomba lari 100 meter (juara 1 adalah pelari tercepat).',
        answer: 'asc',
        reason: 'Ascending tepat karena pelari tercepat memiliki catatan waktu detik paling kecil (misal 10,8 dtk sebelum 11,5 dtk).'
      }
    ];

    const lkpdEl = container.querySelector('#m1-lkpd-list');
    lkpdEl.innerHTML = lkpdCases.map(function (c, idx) {
      return (
        '<div class="glossary-item" data-lkpd-row="' + idx + '">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
            '<span style="font-weight:700;color:var(--text-primary);flex:1;min-width:220px;">' + c.text + '</span>' +
            '<div style="display:flex;gap:8px;">' +
              '<button type="button" class="btn btn-secondary btn-sm" data-lkpd-pick="' + idx + ':asc">↑ Ascending</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-lkpd-pick="' + idx + ':desc">↓ Descending</button>' +
            '</div>' +
          '</div>' +
          '<div class="lkpd-fb hidden" style="margin-top:10px;font-size:0.9rem;"></div>' +
        '</div>'
      );
    }).join('');

    lkpdEl.querySelectorAll('[data-lkpd-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const parts = btn.getAttribute('data-lkpd-pick').split(':');
        const idx = parseInt(parts[0], 10);
        const choice = parts[1];
        const row = lkpdEl.querySelector('[data-lkpd-row="' + idx + '"]');
        const fb = row.querySelector('.lkpd-fb');
        const isOk = choice === lkpdCases[idx].answer;

        row.querySelectorAll('button').forEach(function (b) {
          b.className = 'btn btn-secondary btn-sm';
        });
        btn.className = 'btn ' + (isOk ? 'btn-success' : 'btn-danger') + ' btn-sm';
        fb.className = 'feedback-box ' + (isOk ? 'correct' : 'wrong');
        fb.style.marginTop = '10px';
        fb.innerHTML = (isOk ? '✅ <strong>Benar!</strong> ' : '❌ <strong>Coba perhatikan lagi:</strong> ') + lkpdCases[idx].reason;
      });
    });
  }

  /* =========================================================
     MODUL 2 — PENGENALAN ALGORITMA BUBBLE SORT
     ========================================================= */
  function renderModule2(container) {
    const objectives = [
      'Menjelaskan pengertian dan prinsip dasar kerja Algoritma Bubble Sort.',
      'Menjelaskan mengapa algoritma ini dinamakan Bubble Sort melalui analogi gelembung udara.',
      'Mengidentifikasi tiga karakteristik utama Bubble Sort serta mengamati perpindahan elemen terbesar pada contoh <code>[7, 3, 5, 2]</code>.'
    ];

    const bodyHtml =
      '<!-- 1 & 2. Pengertian & Prinsip Dasar -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">1</span> Pengertian &amp; Prinsip Dasar Bubble Sort</h2>' +
        '<p><strong>Algoritma Bubble Sort</strong> (<em>pengurutan gelembung</em>) adalah salah satu algoritma pengurutan data paling sederhana yang bekerja dengan cara <strong>membandingkan dua elemen yang letaknya bersebelahan secara berulang-ulang</strong>, lalu <strong>menukar posisinya</strong> apabila urutannya belum sesuai dengan aturan pengurutan yang diinginkan.</p>' +
        '<div class="callout callout-info">' +
          '<strong>Prinsip Emas Bubble Sort (Ascending):</strong> Lihat dua tetangga sebelah-menyebelah. Jika <em>elemen kiri lebih besar dari elemen kanan</em>, tukar keduanya! Ulangi terus dari kiri ke kanan sampai seluruh data rapi.' +
        '</div>' +
      '</section>' +

      '<!-- 3 & 4. Mengapa Dinamakan Bubble Sort & Analogi Gelembung -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">2</span> Mengapa Dinamakan Bubble Sort? (Analogi Gelembung Udara)</h2>' +
        '<div class="bubble-tank-wrap">' +
          '<div>' +
            '<img src="assets/images/bubble-analogy.svg" alt="Ilustrasi gelembung udara angka 7 naik ke permukaan gelas" class="bubble-tank-svg" />' +
          '</div>' +
          '<div>' +
            '<p>Bayangkan <strong>gelembung udara di dasar gelas berisi air</strong> yang perlahan-lahan bergerak naik menuju permukaan.</p>' +
            '<p>Pada pengurutan <strong>ascending</strong>, angka yang nilainya paling besar akan terus berpindah selangkah demi selangkah menuju <strong>ujung paling kanan</strong> (posisi akhir), persis seperti gelembung besar yang mengapung ke permukaan hingga menetap di tempatnya!</p>' +
            '<p>Karena sifat "mengapung" secara bertahap inilah algoritma ini dinamakan <strong>Bubble Sort</strong>.</p>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<!-- 5. Karakteristik Bubble Sort -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">3</span> Tiga Karakteristik Utama Bubble Sort</h2>' +
        '<div class="example-grid">' +
          '<div class="example-tile">' +
            '<span class="example-tile-icon">🧩</span>' +
            '<h4>Sederhana &amp; Mudah Dipahami</h4>' +
            '<p>Aturannya hanya membandingkan dua elemen bertetangga (sebelahan) dan menukarnya jika salah urutan.</p>' +
          '</div>' +
          '<div class="example-tile">' +
            '<span class="example-tile-icon">⚖️</span>' +
            '<h4>Berbasis Perbandingan (Comparison-Based)</h4>' +
            '<p>Setiap keputusan pertukaran ditentukan sepenuhnya oleh hasil membandingkan dua nilai berdekatan.</p>' +
          '</div>' +
          '<div class="example-tile">' +
            '<span class="example-tile-icon">🔁</span>' +
            '<h4>Bertahap (Iterative)</h4>' +
            '<p>Proses pengecekan dilakukan berulang kali dari awal deretan hingga seluruh data benar-benar tersusun rapi.</p>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<!-- Interactive Pass 1 Walkthrough on [7, 3, 5, 2] -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">4</span> Contoh Konkret: Bagaimana Angka 7 Mengapung pada [7, 3, 5, 2]?</h2>' +
        '<p>Perhatikan contoh dari modul ajar: deretan 4 angka acak <code>[7, 3, 5, 2]</code> yang ingin diurutkan secara <em>ascending</em>. Klik tombol di bawah untuk mengamati bagaimana angka terbesar (<strong>7</strong>) berpindah selangkah demi selangkah ke ujung paling kanan pada penyisiran pertama!</p>' +

        '<div class="interactive-widget">' +
          '<div class="widget-toolbar">' +
            '<span class="widget-title" id="m2-step-heading">Langkah 0 / 4 — Data Awal</span>' +
            '<div class="widget-btn-row">' +
              '<button type="button" class="btn btn-secondary btn-sm" id="m2-prev-btn">◀ Sebelumnya</button>' +
              '<button type="button" class="btn btn-primary btn-sm" id="m2-next-btn">Langkah Berikutnya ▶</button>' +
              '<button type="button" class="btn btn-soft btn-sm" id="m2-reset-btn">↺ Ulangi</button>' +
            '</div>' +
          '</div>' +
          '<div class="array-chips" id="m2-demo-chips" style="justify-content:center;display:flex;margin:18px 0;"></div>' +
          '<div class="callout callout-info" id="m2-demo-explain" style="margin:0;"></div>' +
        '</div>' +

        '<div class="callout callout-warning" style="margin-top:16px;">' +
          '<strong>Perhatikan:</strong> Setelah penyisiran pertama selesai, susunan menjadi <code>[3, 5, 2, 7]</code>. Angka <strong>7</strong> sudah menempati posisi terakhirnya! Namun deretan belum sepenuhnya terurut karena <code>5</code> masih di sebelah kiri <code>2</code>, sehingga Bubble Sort akan mengulang penyisiran untuk sisa elemen di kiri.' +
        '</div>' +
      '</section>';

    const summary = [
      '<strong>Bubble Sort</strong> membandingkan dua elemen bersebelahan secara berulang dan menukarnya jika tidak sesuai urutan.',
      'Analogi <strong>gelembung udara</strong>: pada mode ascending, angka terbesar mengapung bertahap menuju ujung paling kanan.',
      'Ciri utamanya: sederhana, berbasis perbandingan (<em>comparison-based</em>), dan bertahap (<em>iterative</em>).',
      'Pada <code>[7, 3, 5, 2]</code>, satu kali penyisiran langsung menempatkan angka <code>7</code> di posisi paling kanan: <code>[3, 5, 2, 7]</code>.'
    ];

    const quickCheck = {
      question: 'Apa ciri utama cara kerja Algoritma Bubble Sort?',
      options: [
        'Membandingkan elemen pertama dengan elemen terakhir saja',
        'Membandingkan dua elemen yang letaknya bersebelahan secara berulang dan menukarnya jika salah urutan',
        'Memilih nilai tengah lalu menghapus angka yang lebih kecil',
        'Mengurutkan seluruh data hanya dalam satu kali perbandingan'
      ],
      correctIndex: 1,
      explanation: 'Bubble Sort selalu bekerja pada pasangan elemen yang <strong>bersebelahan</strong> (indeks j dan j+1) secara berulang-ulang.'
    };

    container.innerHTML = renderModuleShell(
      'module-2',
      'Memahami cara kerja dasar Bubble Sort, filosofi analogi gelembung udara, dan melihat langsung bagaimana elemen terbesar bergeser ke kanan.',
      objectives,
      bodyHtml,
      summary,
      quickCheck
    );

    bindCommonModuleEvents(container, 'module-2', quickCheck);

    // Interactive Step Walkthrough for [7, 3, 5, 2]
    const frames = [
      {
        title: 'Langkah 0 / 4 — Data Awal',
        arr: [7, 3, 5, 2],
        states: ['', '', '', ''],
        text: 'Data awal adalah <strong>[7, 3, 5, 2]</strong>. Kita mulai penyisiran pertama dari pasangan paling kiri.'
      },
      {
        title: 'Langkah 1 / 4 — Cek Pasangan ke-1: (7 dan 3)',
        arr: [3, 7, 5, 2],
        states: ['swap', 'swap', '', ''],
        text: 'Bandingkan <strong>7</strong> dan <strong>3</strong> → karena <code>7 &gt; 3</code>, posisi ditukar! Angka 7 maju satu langkah ke kanan: <strong>[3, 7, 5, 2]</strong>.'
      },
      {
        title: 'Langkah 2 / 4 — Cek Pasangan ke-2: (7 dan 5)',
        arr: [3, 5, 7, 2],
        states: ['', 'swap', 'swap', ''],
        text: 'Bandingkan <strong>7</strong> dan <strong>5</strong> → karena <code>7 &gt; 5</code>, posisi ditukar! Angka 7 maju lagi ke kanan: <strong>[3, 5, 7, 2]</strong>.'
      },
      {
        title: 'Langkah 3 / 4 — Cek Pasangan ke-3: (7 dan 2)',
        arr: [3, 5, 2, 7],
        states: ['', '', 'swap', 'swap'],
        text: 'Bandingkan <strong>7</strong> dan <strong>2</strong> → karena <code>7 &gt; 2</code>, posisi ditukar! Susunan menjadi: <strong>[3, 5, 2, 7]</strong>.'
      },
      {
        title: 'Langkah 4 / 4 — Hasil Penyisiran Pertama',
        arr: [3, 5, 2, 7],
        states: ['', '', '', 'sorted'],
        text: '🫧 <strong>Selesai Penyisiran ke-1!</strong> Angka terbesar (<strong>7</strong>) telah "mengapung" hingga ujung paling kanan dan terkunci di posisi akhirnya (hijau)!'
      }
    ];

    let curFrame = 0;
    const headEl = container.querySelector('#m2-step-heading');
    const chipsEl = container.querySelector('#m2-demo-chips');
    const expEl = container.querySelector('#m2-demo-explain');
    const prevBtn = container.querySelector('#m2-prev-btn');
    const nextBtn = container.querySelector('#m2-next-btn');

    function renderFrame() {
      const f = frames[curFrame];
      headEl.textContent = f.title;
      chipsEl.innerHTML = f.arr.map(function (v, i) {
        return '<span class="array-chip ' + f.states[i] + '" style="min-width:60px;height:60px;font-size:1.3rem;">' + v + '</span>';
      }).join('');
      expEl.innerHTML = f.text;
      prevBtn.disabled = curFrame === 0;
      nextBtn.disabled = curFrame === frames.length - 1;
    }

    prevBtn.addEventListener('click', function () {
      if (curFrame > 0) { curFrame--; renderFrame(); }
    });
    nextBtn.addEventListener('click', function () {
      if (curFrame < frames.length - 1) { curFrame++; renderFrame(); }
    });
    container.querySelector('#m2-reset-btn').addEventListener('click', function () {
      curFrame = 0;
      renderFrame();
    });
    renderFrame();
  }

  /* =========================================================
     MODUL 3 — MEMAHAMI MEKANISME BUBBLE SORT
     ========================================================= */
  function renderModule3(container) {
    const objectives = [
      'Memahami 6 istilah inti mekanisme Bubble Sort: <em>Elemen</em>, <em>Comparison</em>, <em>Swap</em>, <em>Pass</em>, <em>Sorted Portion</em>, dan <em>Unsorted Portion</em>.',
      'Mengenali seluruh pasangan elemen bersebelahan dalam sebuah deretan data.',
      'Menentukan bagian data yang sudah terurut dan yang masih perlu diproses pada setiap putaran.'
    ];

    const bodyHtml =
      '<!-- Interactive 6-Term Anatomy Explorer -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">1</span> Eksplorasi 6 Istilah Kunci Mekanisme Bubble Sort</h2>' +
        '<p>Klik setiap tombol istilah di bawah untuk melihat definisi, contoh, dan sorotan visual langsung pada deretan angka!</p>' +

        '<div class="term-tabs" id="m3-term-tabs">' +
          '<button type="button" class="term-tab active" data-term="element">1. Elemen (Element)</button>' +
          '<button type="button" class="term-tab" data-term="comparison">2. Comparison</button>' +
          '<button type="button" class="term-tab" data-term="swap">3. Swap</button>' +
          '<button type="button" class="term-tab" data-term="pass">4. Pass</button>' +
          '<button type="button" class="term-tab" data-term="sorted">5. Sorted Portion</button>' +
          '<button type="button" class="term-tab" data-term="unsorted">6. Unsorted Portion</button>' +
        '</div>' +

        '<div class="interactive-widget" id="m3-term-stage"></div>' +
      '</section>' +

      '<!-- Ringkasan Visual 6 Istilah dalam Tabel -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">2</span> Ringkasan Cepat 6 Istilah Mekanisme</h2>' +
        '<div class="data-table-wrap">' +
          '<table class="data-table">' +
            '<thead><tr><th>Istilah</th><th>Pengertian Singkat</th><th>Contoh pada [7, 3, 5, 2]</th></tr></thead>' +
            '<tbody>' +
              '<tr><td><strong>Elemen (Element)</strong></td><td>Nilai atau data individual di dalam kumpulan data.</td><td>Angka <code>7</code> di indeks 0, <code>3</code> di indeks 1, dst.</td></tr>' +
              '<tr><td><strong>Comparison</strong></td><td>Membandingkan dua elemen yang bersebelahan.</td><td>Membandingkan <code>7</code> dan <code>3</code> (apakah 7 &gt; 3?).</td></tr>' +
              '<tr><td><strong>Swap</strong></td><td>Menukar posisi dua elemen jika urutannya salah.</td><td><code>[7, 3]</code> ditukar menjadi <code>[3, 7]</code>.</td></tr>' +
              '<tr><td><strong>Pass</strong></td><td>Satu kali penyisiran penuh dari kiri ke kanan pada bagian belum terurut.</td><td>Pass 1 menghasilkan <code>[3, 5, 2, 7]</code>.</td></tr>' +
              '<tr><td><strong>Sorted Portion</strong></td><td>Bagian data (hijau) yang sudah menempati posisi akhir permanen.</td><td>Setelah Pass 1: <code>[7]</code> di indeks paling kanan.</td></tr>' +
              '<tr><td><strong>Unsorted Portion</strong></td><td>Bagian data (biru) yang masih perlu diproses pada pass selanjutnya.</td><td>Setelah Pass 1: <code>[3, 5, 2]</code> di sisi kiri.</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>' +

      '<!-- Mini Aktivitas LKPD 2: Identifikasi Pasangan Bersebelahan pada [14, 9, 21, 6, 18] -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">3</span> Latihan LKPD: Mengenali Pasangan Bersebelahan pada [14, 9, 21, 6, 18]</h2>' +
        '<p>Pada data 5 elemen <code>[14, 9, 21, 6, 18]</code>, terdapat <strong>4 pasangan bersebelahan</strong> (rumus: <code>n - 1 = 5 - 1 = 4</code>). Klik tiap pasangan di bawah untuk mengecek apakah perlu ditukar untuk urutan <em>ascending</em>!</p>' +
        '<div class="array-chips" style="margin:12px 0;" id="m3-lkpd-array"></div>' +
        '<div class="widget-btn-row" id="m3-pair-btns" style="margin-top:10px;"></div>' +
        '<div id="m3-pair-explain" class="callout callout-info" style="margin-top:14px;">Pilih salah satu pasangan di atas untuk melihat analisis comparison-nya!</div>' +
      '</section>';

    const summary = [
      'Setiap deretan dengan <code>n</code> elemen memiliki <code>n - 1</code> pasangan bersebelahan pada pass pertama.',
      '<strong>Comparison</strong> mengecek dua elemen berdampingan; <strong>Swap</strong> menukarnya hanya jika urutannya salah.',
      'Setiap selesai satu <strong>Pass</strong>, <strong>Sorted Portion</strong> bertambah 1 elemen dan <strong>Unsorted Portion</strong> berkurang 1 elemen.'
    ];

    const quickCheck = {
      question: 'Setelah Pass ke-1 selesai pada deretan [14, 9, 21, 6, 18] secara ascending, bagian manakah yang sudah masuk Sorted Portion?',
      options: [
        'Angka 6 di posisi paling kiri',
        'Angka 14 karena berada di indeks 0',
        'Angka 21 di posisi paling kanan',
        'Seluruh elemen langsung masuk Sorted Portion'
      ],
      correctIndex: 2,
      explanation: 'Nilai terbesar yaitu <strong>21</strong> pasti mengapung sampai ujung paling kanan setelah Pass 1, sehingga indeks terakhir (21) masuk ke <strong>Sorted Portion</strong>.'
    };

    container.innerHTML = renderModuleShell(
      'module-3',
      'Mengenal anatomi lengkap cara kerja Bubble Sort mulai dari elemen individu hingga batas area yang sudah terurut.',
      objectives,
      bodyHtml,
      summary,
      quickCheck
    );

    bindCommonModuleEvents(container, 'module-3', quickCheck);

    // Interactive 6-Term Stage
    const termData = {
      element: {
        title: '1. Elemen (Element)',
        desc: '<strong>Elemen</strong> adalah setiap nilai atau item data individual di dalam array. Masing-masing elemen memiliki <em>indeks</em> (nomor posisi yang dimulai dari 0).',
        arr: [7, 3, 5, 2],
        classes: ['', '', '', ''],
        labels: ['Indeks 0', 'Indeks 1', 'Indeks 2', 'Indeks 3'],
        note: 'Pada array [7, 3, 5, 2], terdapat 4 elemen: elemen indeks 0 bernilai 7, indeks 1 bernilai 3, indeks 2 bernilai 5, dan indeks 3 bernilai 2.'
      },
      comparison: {
        title: '2. Comparison (Perbandingan)',
        desc: '<strong>Comparison</strong> adalah proses membandingkan nilai dua elemen yang saling bersebelahan (warna <strong>kuning</strong>). Bubble Sort tidak pernah membandingkan elemen yang berjauhan sekaligus.',
        arr: [7, 3, 5, 2],
        classes: ['compare', 'compare', '', ''],
        labels: ['j = 0', 'j+1 = 1', 'Menunggu', 'Menunggu'],
        note: 'Contoh: Bandingkan data[0] (7) dengan data[1] (3). Karena 7 > 3, perbandingan memutuskan pasangan ini perlu ditukar.'
      },
      swap: {
        title: '3. Swap (Pertukaran)',
        desc: '<strong>Swap</strong> adalah proses menukar posisi dua elemen bersebelahan (warna <strong>merah</strong>) apabila hasil comparison tidak sesuai aturan pengurutan.',
        arr: [3, 7, 5, 2],
        classes: ['swap', 'swap', '', ''],
        labels: ['Baru: 3', 'Baru: 7', 'Tetap', 'Tetap'],
        note: 'Setelah swap, nilai 3 berpindah ke indeks 0 dan nilai 7 berpindah ke indeks 1 → [3, 7, 5, 2].'
      },
      pass: {
        title: '4. Pass (Satu Kali Penyisiran)',
        desc: '<strong>Pass</strong> adalah satu putaran penuh pengecekan pasangan bersebelahan dari indeks 0 sampai akhir Unsorted Portion. Untuk n elemen, maksimal butuh <code>n - 1</code> pass.',
        arr: [3, 5, 2, 7],
        classes: ['', '', '', 'sorted'],
        labels: ['Sisa', 'Sisa', 'Sisa', 'Terkunci!'],
        note: 'Satu pass pada [7, 3, 5, 2] melakukan 3 kali comparison dan berakhir dengan angka 7 terkunci di ujung paling kanan.'
      },
      sorted: {
        title: '5. Sorted Portion (Bagian Terurut)',
        desc: '<strong>Sorted Portion</strong> adalah bagian data (warna <strong>hijau</strong>) yang sudah pasti berada di posisi akhirnya dan tidak perlu dibandingkan ulang pada pass berikutnya.',
        arr: [3, 2, 5, 7],
        classes: ['', '', 'sorted', 'sorted'],
        labels: ['Belum', 'Belum', 'Sorted ✓', 'Sorted ✓'],
        note: 'Setelah Pass 2, angka 5 dan 7 di sisi kanan sudah masuk Sorted Portion. Pass 3 cukup mengecek indeks 0 dan 1 saja!'
      },
      unsorted: {
        title: '6. Unsorted Portion (Bagian Belum Terurut)',
        desc: '<strong>Unsorted Portion</strong> adalah bagian data di sisi kiri (warna <strong>biru</strong>) yang urutannya masih mungkin salah sehingga tetap harus diperiksa oleh algoritma.',
        arr: [3, 2, 5, 7],
        classes: ['compare', 'compare', 'sorted', 'sorted'],
        labels: ['Unsorted', 'Unsorted', 'Sorted', 'Sorted'],
        note: 'Setiap kali satu pass selesai, ukuran Unsorted Portion selalu menyusut sebanyak 1 elemen dari kanan.'
      }
    };

    const termStage = container.querySelector('#m3-term-stage');
    const termTabs = container.querySelectorAll('#m3-term-tabs .term-tab');

    function renderTerm(key) {
      const t = termData[key];
      termStage.innerHTML =
        '<h3 style="font-size:1.1rem;margin-bottom:8px;color:var(--primary);">' + t.title + '</h3>' +
        '<p style="margin-bottom:14px;">' + t.desc + '</p>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin:16px 0;">' +
          t.arr.map(function (val, i) {
            return (
              '<div style="display:flex;flex-direction:column;align-items:center;gap:6px;">' +
                '<span class="array-chip ' + t.classes[i] + '" style="min-width:60px;height:60px;font-size:1.25rem;">' + val + '</span>' +
                '<small style="font-weight:700;color:var(--text-muted);">' + t.labels[i] + '</small>' +
              '</div>'
            );
          }).join('') +
        '</div>' +
        '<div class="callout callout-info" style="margin:0;">💡 ' + t.note + '</div>';
    }

    termTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        termTabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        renderTerm(tab.getAttribute('data-term'));
      });
    });
    renderTerm('element');

    // Interactive LKPD 2 Pair Explorer on [14, 9, 21, 6, 18]
    const lkpdArr = [14, 9, 21, 6, 18];
    const pairs = [
      { idx: [0, 1], a: 14, b: 9, swap: true, reason: 'Karena 14 > 9, untuk urutan ascending pasangan (14, 9) <strong>PERLU DITUKAR</strong> menjadi (9, 14).' },
      { idx: [1, 2], a: 9, b: 21, swap: false, reason: 'Pada susunan awal, 9 < 21 sehingga pasangan (9, 21) sudah urut menaik (<strong>TIDAK DITUKAR</strong>). (Catatan: saat simulasi berjalan, setelah 14 & 9 ditukar, pasangan ke-2 yang sebenarnya dibandingkan adalah 14 & 21!).' },
      { idx: [2, 3], a: 21, b: 6, swap: true, reason: 'Karena 21 > 6, pasangan (21, 6) <strong>PERLU DITUKAR</strong> agar 21 terus bergeser ke kanan.' },
      { idx: [3, 4], a: 6, b: 18, swap: false, reason: 'Pada susunan awal, 6 < 18 sehingga pasangan (6, 18) sudah menaik. Saat penyisiran berjalan penuh, 21 akan bertemu 18 lalu ditukar hingga 21 berada di paling kanan!' }
    ];

    const lkpdArrEl = container.querySelector('#m3-lkpd-array');
    const pairBtnsEl = container.querySelector('#m3-pair-btns');
    const pairExpEl = container.querySelector('#m3-pair-explain');

    function renderLkpdArr(activePairIdx) {
      const p = activePairIdx !== null ? pairs[activePairIdx] : null;
      lkpdArrEl.innerHTML = lkpdArr.map(function (v, i) {
        let cls = 'array-chip';
        if (p && (i === p.idx[0] || i === p.idx[1])) {
          cls += p.swap ? ' swap' : ' compare';
        }
        return '<span class="' + cls + '">' + v + '</span>';
      }).join('');
    }

    pairBtnsEl.innerHTML = pairs.map(function (p, i) {
      return '<button type="button" class="btn btn-secondary btn-sm" data-m3-pair="' + i + '">Pasangan ke-' + (i + 1) + ': (' + p.a + ', ' + p.b + ')</button>';
    }).join('');

    pairBtnsEl.querySelectorAll('[data-m3-pair]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = parseInt(btn.getAttribute('data-m3-pair'), 10);
        renderLkpdArr(idx);
        const p = pairs[idx];
        pairExpEl.className = 'callout ' + (p.swap ? 'callout-warning' : 'callout-success');
        pairExpEl.innerHTML = '<strong>Pasangan (' + p.a + ', ' + p.b + '):</strong> ' + p.reason;
      });
    });
    renderLkpdArr(null);
  }

  /* =========================================================
     MODUL 4 — VISUALISASI BUBBLE SORT INTERAKTIF (CORE)
     ========================================================= */
  function renderModule4(container) {
    const objectives = [
      'Mengamati proses perbandingan (<em>comparison</em>) dan pertukaran (<em>swap</em>) secara langsung melalui visualisasi balok vertikal.',
      'Menggunakan kontrol simulasi (Play, Pause, Step, Next Pass, Reset, Speed, Shuffle, dan Input Data Kustom).',
      'Membaca informasi jumlah comparison, jumlah swap, pass aktif, dan bagian data yang sudah terurut.'
    ];

    const bodyHtml =
      '<section class="lesson-card" style="padding:20px;">' +
        '<div id="module4-simulator-mount"></div>' +
      '</section>' +

      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">🧭</span> Misi Eksplorasi Simulator</h2>' +
        '<p>Agar belajarmu maksimal, coba lakukan 3 eksperimen berikut menggunakan simulator di atas:</p>' +
        '<ol style="margin:0;padding-left:22px;color:var(--text-secondary);line-height:1.8;">' +
          '<li><strong>Misi 1 (Default Modul):</strong> Klik <strong>Step ⏭</strong> berulang kali pada data <code>[7, 3, 5, 2]</code>. Amati kapan balok berubah Kuning, Merah, lalu Hijau. Berapa total Comparison dan Swap sampai selesai?</li>' +
          '<li><strong>Misi 2 (Next Pass):</strong> Klik <strong>Reset</strong>, lalu klik <strong>Next Pass ⏩</strong> satu kali. Perhatikan bahwa angka terbesar <code>7</code> langsung terkunci di paling kanan!</li>' +
          '<li><strong>Misi 3 (Data Kustom LKPD):</strong> Ketik <code>14, 9, 21, 6, 18</code> pada kotak Input Data Kustom lalu klik <strong>Terapkan</strong> dan tekan <strong>Play</strong>.</li>' +
        '</ol>' +
      '</section>';

    const summary = [
      'Balok <strong>Kuning</strong> menandakan dua elemen yang sedang dibandingkan, <strong>Merah</strong> menandakan pertukaran posisi, dan <strong>Hijau</strong> menandakan elemen sudah terkunci di posisi akhirnya.',
      'Pada data awal <code>[7, 3, 5, 2]</code> secara ascending, Bubble Sort melakukan total <strong>6 comparison</strong> dan <strong>5 swap</strong> dalam <strong>3 pass</strong>.',
      'Elemen di <em>Sorted Portion</em> (hijau) tidak pernah dibandingkan ulang pada pass berikutnya.'
    ];

    const quickCheck = {
      question: 'Berdasarkan simulasi data [7, 3, 5, 2] secara ascending di atas, berapakah jumlah total comparison dan total swap hingga seluruh data terurut [2, 3, 5, 7]?',
      options: [
        '4 comparison dan 3 swap',
        '6 comparison dan 5 swap',
        '6 comparison dan 6 swap',
        '3 comparison dan 2 swap'
      ],
      correctIndex: 1,
      explanation: 'Pass 1: 3 comparison & 3 swap; Pass 2: 2 comparison & 1 swap (3 dan 5 tidak ditukar!); Pass 3: 1 comparison & 1 swap. Total = <strong>6 comparison dan 5 swap</strong>!'
    };

    container.innerHTML = renderModuleShell(
      'module-4',
      'Jalankan simulator Bubble Sort secara interaktif untuk mengamati setiap perbandingan, animasi pertukaran, dan pertumbuhan area terurut secara nyata.',
      objectives,
      bodyHtml,
      summary,
      quickCheck
    );

    bindCommonModuleEvents(container, 'module-4', quickCheck);

    // Mount Full-Featured Simulator
    const mountEl = container.querySelector('#module4-simulator-mount');
    new BubbleLearn.BubbleSortSimulator(mountEl, {
      initialData: [7, 3, 5, 2],
      direction: 'asc',
      allowModeSwitch: true,
      allowCustomInput: true,
      showHistoryLog: true
    });
  }

  /* =========================================================
     MODUL 5 — PROSES BUBBLE SORT SECARA BERTAHAP
     ========================================================= */
  function renderModule5(container) {
    const objectives = [
      'Menelusuri seluruh proses Bubble Sort pada contoh <code>[7, 3, 5, 2]</code> dari Pass 1 hingga Pass 3 secara sistematis.',
      'Menjelaskan alasan mengapa suatu pasangan ditukar atau dipertahankan pada setiap langkah.',
      'Menemukan pola berkurangnya jumlah perbandingan pada setiap pass berikutnya.'
    ];

    const bodyHtml =
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">1</span> Penelusuran Interaktif Setiap Pass pada [7, 3, 5, 2]</h2>' +
        '<p>Pilih tab di bawah untuk mempelajari setiap pass secara fokus, atau klik <strong>Putar Langkah Pass Ini</strong> agar kamu bisa melihat perubahan susunan angka dan alasannya satu per satu.</p>' +

        '<div class="pass-tabs" id="m5-pass-tabs">' +
          '<button type="button" class="pass-tab active" data-pass-key="awal">Data Awal</button>' +
          '<button type="button" class="pass-tab" data-pass-key="pass1">Pass 1</button>' +
          '<button type="button" class="pass-tab" data-pass-key="pass2">Pass 2</button>' +
          '<button type="button" class="pass-tab" data-pass-key="pass3">Pass 3</button>' +
          '<button type="button" class="pass-tab" data-pass-key="akhir">Hasil Akhir</button>' +
        '</div>' +

        '<div class="interactive-widget" id="m5-pass-stage"></div>' +
      '</section>' +

      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">2</span> Tabel Ringkasan Seluruh Pass [7, 3, 5, 2]</h2>' +
        '<p>Perhatikan pola jumlah perbandingan yang selalu berkurang 1 di setiap pass baru:</p>' +
        '<div class="data-table-wrap">' +
          '<table class="data-table">' +
            '<thead><tr><th>Tahap</th><th>Perbandingan yang Dilakukan</th><th>Comparison</th><th>Swap</th><th>Elemen Terkunci</th><th>Hasil Array</th></tr></thead>' +
            '<tbody>' +
              '<tr><td><strong>Data Awal</strong></td><td>Belum ada perbandingan</td><td>0</td><td>0</td><td>-</td><td><code>[7, 3, 5, 2]</code></td></tr>' +
              '<tr><td><strong>Pass 1</strong></td><td>(7,3) tukar → (7,5) tukar → (7,2) tukar</td><td>3</td><td>3</td><td><code>7</code> (indeks 3)</td><td><code>[3, 5, 2, 7]</code></td></tr>' +
              '<tr><td><strong>Pass 2</strong></td><td>(3,5) tetap → (5,2) tukar</td><td>2</td><td>1</td><td><code>5, 7</code> (indeks 2–3)</td><td><code>[3, 2, 5, 7]</code></td></tr>' +
              '<tr><td><strong>Pass 3</strong></td><td>(3,2) tukar</td><td>1</td><td>1</td><td><code>2, 3, 5, 7</code> (semua)</td><td><code>[2, 3, 5, 7]</code></td></tr>' +
              '<tr style="background:#ecfdf5;"><td><strong>Total Akhir</strong></td><td>Seluruh elemen sudah terurut ascending!</td><td><strong>6</strong></td><td><strong>5</strong></td><td><strong>Semua (4)</strong></td><td><strong><code>[2, 3, 5, 7]</code></strong></td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>';

    const summary = [
      'Data awal <code>[7, 3, 5, 2]</code> membutuhkan <strong>3 pass</strong> (<code>n - 1</code>) hingga terurut menjadi <code>[2, 3, 5, 7]</code>.',
      'Pass 1 menghasilkan <code>[3, 5, 2, 7]</code> (7 terkunci), Pass 2 menghasilkan <code>[3, 2, 5, 7]</code> (5 terkunci), dan Pass 3 menghasilkan <code>[2, 3, 5, 7]</code>.',
      'Jumlah perbandingan selalu menurun: Pass 1 = 3 kali, Pass 2 = 2 kali, Pass 3 = 1 kali.'
    ];

    const quickCheck = {
      question: 'Pada Pass ke-2 terhadap susunan [3, 5, 2, 7] (ascending), mengapa pasangan pertama (3 dan 5) tidak ditukar?',
      options: [
        'Karena angka 3 dan 5 sudah berada di Sorted Portion',
        'Karena 3 lebih kecil dari 5, sehingga posisinya sudah sesuai urutan ascending',
        'Karena Bubble Sort melewati indeks 0 pada Pass ke-2',
        'Karena angka 5 lebih kecil dari 2'
      ],
      correctIndex: 1,
      explanation: 'Pada mode ascending, pertukaran hanya dilakukan jika elemen kiri &gt; elemen kanan. Karena <code>3 &lt; 5</code>, urutan sudah benar sehingga posisi dipertahankan.'
    };

    container.innerHTML = renderModuleShell(
      'module-5',
      'Pelajari jejak perubahan data [7, 3, 5, 2] langkah demi langkah pada setiap pass hingga mencapai hasil akhir [2, 3, 5, 7].',
      objectives,
      bodyHtml,
      summary,
      quickCheck
    );

    bindCommonModuleEvents(container, 'module-5', quickCheck);

    // Interactive Pass-by-Pass Stepper Data
    const passDefs = {
      awal: {
        heading: 'Data Awal: [7, 3, 5, 2]',
        intro: 'Kita memiliki 4 elemen acak (n = 4). Karena n = 4, Bubble Sort akan melakukan paling banyak n - 1 = 3 pass.',
        steps: [
          {
            label: 'Kondisi Awal',
            arr: [7, 3, 5, 2],
            states: ['', '', '', ''],
            badge: 'Belum Diproses',
            badgeCls: 'badge-blue',
            reason: 'Seluruh 4 elemen masih berada di Unsorted Portion.'
          }
        ]
      },
      pass1: {
        heading: 'Pass 1 — Mencari Elemen Terbesar Pertama (3 Perbandingan)',
        intro: 'Kita menyisir dari indeks 0 sampai indeks 2 untuk mendorong nilai terbesar (7) ke posisi paling kanan.',
        steps: [
          {
            label: 'Bandingkan 7 dan 3 → Tukar',
            arr: [3, 7, 5, 2],
            states: ['swap', 'swap', '', ''],
            badge: 'Tukar (7 > 3)',
            badgeCls: 'badge-red',
            reason: 'Karena 7 > 3, posisi ditukar sehingga menjadi [3, 7, 5, 2].'
          },
          {
            label: 'Bandingkan 7 dan 5 → Tukar',
            arr: [3, 5, 7, 2],
            states: ['', 'swap', 'swap', ''],
            badge: 'Tukar (7 > 5)',
            badgeCls: 'badge-red',
            reason: 'Karena 7 > 5, posisi ditukar sehingga menjadi [3, 5, 7, 2].'
          },
          {
            label: 'Bandingkan 7 dan 2 → Tukar',
            arr: [3, 5, 2, 7],
            states: ['', '', 'swap', 'swap'],
            badge: 'Tukar (7 > 2)',
            badgeCls: 'badge-red',
            reason: 'Karena 7 > 2, posisi ditukar sehingga menjadi [3, 5, 2, 7].'
          },
          {
            label: 'Hasil Pass 1: [3, 5, 2, 7]',
            arr: [3, 5, 2, 7],
            states: ['', '', '', 'sorted'],
            badge: '7 Terkunci ✓',
            badgeCls: 'badge-green',
            reason: 'Angka 7 kini di posisi akhir (Sorted Portion). Pass 2 hanya perlu mengecek 3 angka di kiri!'
          }
        ]
      },
      pass2: {
        heading: 'Pass 2 — Memproses Sisa Unsorted [3, 5, 2] (2 Perbandingan)',
        intro: 'Angka 7 di indeks 3 sudah hijau (terkunci), jadi kita cukup membandingkan pasangan (0,1) dan (1,2).',
        steps: [
          {
            label: 'Bandingkan 3 dan 5 → Tidak Ditukar',
            arr: [3, 5, 2, 7],
            states: ['compare', 'compare', '', 'sorted'],
            badge: 'Tetap (3 < 5)',
            badgeCls: 'badge-yellow',
            reason: 'Karena 3 lebih kecil dari 5, urutan sudah benar sehingga posisi dipertahankan.'
          },
          {
            label: 'Bandingkan 5 dan 2 → Tukar',
            arr: [3, 2, 5, 7],
            states: ['', 'swap', 'swap', 'sorted'],
            badge: 'Tukar (5 > 2)',
            badgeCls: 'badge-red',
            reason: 'Karena 5 > 2, posisi ditukar sehingga menjadi [3, 2, 5, 7].'
          },
          {
            label: 'Hasil Pass 2: [3, 2, 5, 7]',
            arr: [3, 2, 5, 7],
            states: ['', '', 'sorted', 'sorted'],
            badge: '5 & 7 Terkunci ✓',
            badgeCls: 'badge-green',
            reason: 'Angka 5 menyusul masuk Sorted Portion bersama 7! Sisa Unsorted tinggal [3, 2].'
          }
        ]
      },
      pass3: {
        heading: 'Pass 3 — Memproses Sisa Terakhir [3, 2] (1 Perbandingan)',
        intro: 'Angka 5 dan 7 sudah terkunci di kanan. Kita tinggal membandingkan satu pasangan terakhir: indeks 0 dan 1.',
        steps: [
          {
            label: 'Bandingkan 3 dan 2 → Tukar',
            arr: [2, 3, 5, 7],
            states: ['swap', 'swap', 'sorted', 'sorted'],
            badge: 'Tukar (3 > 2)',
            badgeCls: 'badge-red',
            reason: 'Karena 3 > 2, posisi ditukar sehingga menjadi [2, 3, 5, 7].'
          },
          {
            label: 'Hasil Pass 3: [2, 3, 5, 7]',
            arr: [2, 3, 5, 7],
            states: ['sorted', 'sorted', 'sorted', 'sorted'],
            badge: 'Semua Terurut ✓',
            badgeCls: 'badge-green',
            reason: 'Sisa satu elemen di kiri otomatis berada di posisi paling tepat. Proses selesai!'
          }
        ]
      },
      akhir: {
        heading: 'Hasil Akhir: [2, 3, 5, 7]',
        intro: 'Seluruh data kini terurut sempurna secara ascending dari nilai terkecil hingga terbesar.',
        steps: [
          {
            label: 'Susunan Final Ascending',
            arr: [2, 3, 5, 7],
            states: ['sorted', 'sorted', 'sorted', 'sorted'],
            badge: 'Selesai 100%',
            badgeCls: 'badge-green',
            reason: 'Total: 3 Pass, 6 Comparison, dan 5 Swap. Semua elemen berurutan 2 < 3 < 5 < 7.'
          }
        ]
      }
    };

    const stageEl = container.querySelector('#m5-pass-stage');
    const tabBtns = container.querySelectorAll('#m5-pass-tabs .pass-tab');
    let currentPassKey = 'awal';
    let activeStepIdx = 0;
    let m5Timer = null;

    function stopM5Anim() {
      if (m5Timer) { clearInterval(m5Timer); m5Timer = null; }
    }

    function renderPassStage() {
      const def = passDefs[currentPassKey];
      const curStep = def.steps[activeStepIdx] || def.steps[0];

      stageEl.innerHTML =
        '<div class="widget-toolbar">' +
          '<span class="widget-title">' + def.heading + '</span>' +
          (def.steps.length > 1
            ? '<div class="widget-btn-row">' +
                '<button type="button" class="btn btn-primary btn-sm" id="m5-play-pass">▶ Putar Animasi Pass Ini</button>' +
                '<button type="button" class="btn btn-secondary btn-sm" id="m5-next-step">Langkah Berikutnya ⏭</button>' +
              '</div>'
            : '') +
        '</div>' +
        '<p style="font-size:0.94rem;margin-bottom:14px;">' + def.intro + '</p>' +
        '<div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:18px 0;">' +
          curStep.arr.map(function (v, i) {
            return '<span class="array-chip ' + curStep.states[i] + '" style="min-width:64px;height:64px;font-size:1.35rem;">' + v + '</span>';
          }).join('') +
        '</div>' +
        '<div class="callout callout-info" style="margin:0 0 14px;"><strong>' + curStep.label + ':</strong> ' + curStep.reason + '</div>' +
        '<div class="step-trace-list">' +
          def.steps.map(function (st, idx) {
            return (
              '<div class="step-trace-row ' + (idx === activeStepIdx ? 'active-step' : '') + '" data-m5-row="' + idx + '" style="cursor:pointer;">' +
                '<div><strong>' + (idx + 1) + '. ' + st.label + '</strong><div style="font-size:0.86rem;color:var(--text-muted);">Array: <code>[' + st.arr.join(', ') + ']</code></div></div>' +
                '<span class="badge ' + st.badgeCls + '">' + st.badge + '</span>' +
              '</div>'
            );
          }).join('') +
        '</div>';

      stageEl.querySelectorAll('[data-m5-row]').forEach(function (row) {
        row.addEventListener('click', function () {
          stopM5Anim();
          activeStepIdx = parseInt(row.getAttribute('data-m5-row'), 10);
          renderPassStage();
        });
      });

      const nextBtn = stageEl.querySelector('#m5-next-step');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          stopM5Anim();
          activeStepIdx = (activeStepIdx + 1) % def.steps.length;
          renderPassStage();
        });
      }

      const playBtn = stageEl.querySelector('#m5-play-pass');
      if (playBtn) {
        playBtn.addEventListener('click', function () {
          stopM5Anim();
          activeStepIdx = 0;
          renderPassStage();
          m5Timer = setInterval(function () {
            if (activeStepIdx < def.steps.length - 1) {
              activeStepIdx++;
              renderPassStage();
            } else {
              stopM5Anim();
            }
          }, 1100);
        });
      }
    }

    tabBtns.forEach(function (tab) {
      tab.addEventListener('click', function () {
        stopM5Anim();
        tabBtns.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        currentPassKey = tab.getAttribute('data-pass-key');
        activeStepIdx = 0;
        renderPassStage();
      });
    });

    // Register stop hook so changing routes cleans up interval
    BubbleLearn.SimulatorRegistry.register({ pause: stopM5Anim });
    renderPassStage();
  }

  /* =========================================================
     MODUL 6 — BUBBLE SORT ASCENDING DAN DESCENDING
     ========================================================= */
  function renderModule6(container) {
    const objectives = [
      'Membandingkan aturan kondisi pertukaran Bubble Sort pada mode <em>ascending</em> dan <em>descending</em>.',
      'Menjalankan simulasi kedua arah pengurutan pada data yang sama untuk melihat perbedaan proses dan hasilnya.'
    ];

    const bodyHtml =
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">1</span> Satu Algoritma, Dua Arah Pengurutan</h2>' +
        '<p>Keindahan Bubble Sort adalah kamu hanya perlu mengubah <strong>satu tanda operator perbandingan</strong> (<code>&gt;</code> menjadi <code>&lt;</code>) untuk beralih dari pengurutan ascending ke descending!</p>' +
        '<div class="compare-engine-grid">' +
          '<div class="engine-compare-box" style="border-top:4px solid var(--primary);">' +
            '<span class="badge badge-blue" style="margin-bottom:8px;">↑ Mode Ascending (Kecil → Besar)</span>' +
            '<p style="font-size:0.93rem;">Bandingkan elemen kiri <code>data[j]</code> dengan elemen kanan <code>data[j + 1]</code>.</p>' +
            '<div class="callout callout-info" style="margin:10px 0;padding:10px 12px;"><strong>Aturan Tukar:</strong> Tukar jika <code>data[j] &gt; data[j + 1]</code> (kiri lebih besar dari kanan).</div>' +
            '<p style="font-size:0.89rem;margin:0;">Hasil pada <code>[7, 3, 5, 2]</code> → <strong><code>[2, 3, 5, 7]</code></strong> (angka terbesar mengapung ke kanan).</p>' +
          '</div>' +
          '<div class="engine-compare-box" style="border-top:4px solid var(--accent-purple);">' +
            '<span class="badge badge-purple" style="margin-bottom:8px;">↓ Mode Descending (Besar → Kecil)</span>' +
            '<p style="font-size:0.93rem;">Bandingkan elemen kiri <code>data[j]</code> dengan elemen kanan <code>data[j + 1]</code>.</p>' +
            '<div class="callout callout-warning" style="margin:10px 0;padding:10px 12px;"><strong>Aturan Tukar:</strong> Tukar jika <code>data[j] &lt; data[j + 1]</code> (kiri lebih kecil dari kanan).</div>' +
            '<p style="font-size:0.89rem;margin:0;">Hasil pada <code>[7, 3, 5, 2]</code> → <strong><code>[7, 5, 3, 2]</code></strong> (angka terkecil terdorong ke kanan).</p>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="lesson-card" style="padding:20px;">' +
        '<h2 class="lesson-card-title" style="margin-bottom:8px;"><span class="lesson-card-num">2</span> Simulator Perbandingan Mode Ascending vs Descending</h2>' +
        '<p style="margin-bottom:12px;">Gunakan tombol pemilih mode <strong>↑ Ascending</strong> / <strong>↓ Descending</strong> di pojok kiri atas simulator di bawah menggunakan data yang sama, lalu amati perubahan kondisi tukar dan hasil akhirnya!</p>' +
        '<div id="m6-active-rule" class="callout callout-info" style="margin-bottom:14px;">' +
          '<strong>Aturan Aktif Saat Ini (Ascending):</strong> Tukar jika <code>elemen kiri &gt; elemen kanan</code>. Angka <strong>terbesar</strong> akan menempati ujung kanan setelah Pass 1.' +
        '</div>' +
        '<div id="module6-simulator-mount"></div>' +
      '</section>';

    const summary = [
      '<strong>Ascending:</strong> Tukar jika elemen kiri <strong>lebih besar (&gt;)</strong> dari elemen kanan.',
      '<strong>Descending:</strong> Tukar jika elemen kiri <strong>lebih kecil (&lt;)</strong> dari elemen kanan.',
      'Pada mode descending, setelah Pass 1 selesai, elemen <strong>terkecil</strong> yang menempati posisi paling kanan.'
    ];

    const quickCheck = {
      question: 'Jika deretan [7, 3, 5, 2] diurutkan secara DESCENDING menggunakan Bubble Sort, apa yang terjadi pada perbandingan pertama (7 dan 3)?',
      options: [
        'Ditukar karena 7 lebih besar dari 3',
        'Tidak ditukar karena 7 sudah lebih besar dari 3 (sesuai urutan besar ke kecil)',
        'Angka 7 langsung dipindah ke paling kanan',
        'Algoritma langsung berhenti'
      ],
      correctIndex: 1,
      explanation: 'Pada mode descending, angka yang lebih besar memang seharusnya berada di kiri. Karena <code>7 &gt; 3</code>, pasangan (7, 3) <strong>tidak perlu ditukar</strong>!'
    };

    container.innerHTML = renderModuleShell(
      'module-6',
      'Memahami bagaimana perubahan satu operator perbandingan mengubah Bubble Sort dari urutan menaik (ascending) menjadi menurun (descending).',
      objectives,
      bodyHtml,
      summary,
      quickCheck
    );

    bindCommonModuleEvents(container, 'module-6', quickCheck);

    const ruleEl = container.querySelector('#m6-active-rule');
    const mountEl = container.querySelector('#module6-simulator-mount');

    new BubbleLearn.BubbleSortSimulator(mountEl, {
      initialData: [7, 3, 5, 2],
      direction: 'asc',
      allowModeSwitch: true,
      allowCustomInput: true,
      showHistoryLog: true,
      presets: [
        { label: 'Modul [7, 3, 5, 2]', data: [7, 3, 5, 2] },
        { label: 'Tantangan [12, 45, 23, 67, 10]', data: [12, 45, 23, 67, 10] },
        { label: 'Nilai [78, 92, 65, 84, 70]', data: [78, 92, 65, 84, 70] }
      ],
      onDirectionChange: function (dir) {
        if (!ruleEl) return;
        if (dir === 'desc') {
          ruleEl.className = 'callout callout-warning';
          ruleEl.innerHTML = '<strong>Aturan Aktif Saat Ini (Descending):</strong> Tukar jika <code>elemen kiri &lt; elemen kanan</code>. Angka <strong>terkecil</strong> akan terdorong ke ujung kanan setelah Pass 1.';
        } else {
          ruleEl.className = 'callout callout-info';
          ruleEl.innerHTML = '<strong>Aturan Aktif Saat Ini (Ascending):</strong> Tukar jika <code>elemen kiri &gt; elemen kanan</code>. Angka <strong>terbesar</strong> akan mengapung ke ujung kanan setelah Pass 1.';
        }
      }
    });
  }

  /* =========================================================
     MODUL 7 — PSEUDOCODE DAN IMPLEMENTASI PROGRAM
     ========================================================= */
  function renderModule7(container) {
    const objectives = [
      'Membaca dan memahami struktur pseudocode Bubble Sort beserta peran perulangan luar (<code>i</code>) dan perulangan dalam (<code>j</code>).',
      'Menjelaskan mengapa batas perulangan dalam <code>n - i - 2</code> selalu berkurang setiap pass.',
      'Menerjemahkan pseudocode ke implementasi JavaScript dan mengujinya pada Code Playground.'
    ];

    const bodyHtml =
      '<!-- 1. Interactive Pseudocode Explorer -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">1</span> Bedah Pseudocode Bubble Sort (Klik Setiap Baris!)</h2>' +
        '<p>Pseudocode menuliskan langkah algoritma dalam format terstruktur sebelum diubah ke bahasa pemrograman. Klik baris mana saja di sebelah kiri untuk membaca penjelasannya!</p>' +

        '<div class="code-explorer-grid">' +
          '<div class="code-block-interactive" id="m7-pseudo-lines" role="listbox" aria-label="Pseudocode Bubble Sort">' +
            '<div class="code-line active-line" data-pline="0"><span class="code-line-num">1</span><span><span class="code-kw">FOR</span> i = <span class="code-num">0</span> <span class="code-kw">TO</span> n - <span class="code-num">2</span></span></div>' +
            '<div class="code-line" data-pline="1"><span class="code-line-num">2</span><span>    <span class="code-kw">FOR</span> j = <span class="code-num">0</span> <span class="code-kw">TO</span> n - i - <span class="code-num">2</span></span></div>' +
            '<div class="code-line" data-pline="2"><span class="code-line-num">3</span><span>        <span class="code-kw">IF</span> data[j] &gt; data[j + <span class="code-num">1</span>] <span class="code-kw">THEN</span></span></div>' +
            '<div class="code-line" data-pline="3"><span class="code-line-num">4</span><span>            <span class="code-fn">SWAP</span> data[j] <span class="code-kw">WITH</span> data[j + <span class="code-num">1</span>]</span></div>' +
            '<div class="code-line" data-pline="4"><span class="code-line-num">5</span><span>        <span class="code-kw">END IF</span></span></div>' +
            '<div class="code-line" data-pline="5"><span class="code-line-num">6</span><span>    <span class="code-kw">END FOR</span></span></div>' +
            '<div class="code-line" data-pline="6"><span class="code-line-num">7</span><span><span class="code-kw">END FOR</span></span></div>' +
          '</div>' +
          '<div class="code-explain-panel" id="m7-pseudo-explain"></div>' +
        '</div>' +

        '<!-- Tabel Mengapa Batas n - i - 2 Berkurang -->' +
        '<h3 style="font-size:1.05rem;margin:20px 0 8px;">🔍 Mengapa Batas Perulangan Dalam adalah <code>n - i - 2</code>?</h3>' +
        '<p>Misalkan kita punya <code>n = 4</code> elemen (<code>[7, 3, 5, 2]</code>). Setiap kali <code>i</code> bertambah 1 (artinya 1 pass telah selesai), ada 1 elemen tambahan di ujung kanan yang sudah terurut, sehingga <code>j</code> tidak perlu memeriksa sampai ujung lagi:</p>' +
        '<div class="data-table-wrap">' +
          '<table class="data-table">' +
            '<thead><tr><th>Nilai <code>i</code></th><th>Pass ke-</th><th>Batas <code>n - i - 2</code> (untuk n=4)</th><th>Nilai <code>j</code> yang Diperiksa</th><th>Pasangan <code>(j, j+1)</code></th></tr></thead>' +
            '<tbody>' +
              '<tr><td><code>i = 0</code></td><td>Pass 1</td><td><code>4 - 0 - 2 = 2</code></td><td><code>j = 0, 1, 2</code></td><td>(0,1), (1,2), (2,3) — 3 perbandingan</td></tr>' +
              '<tr><td><code>i = 1</code></td><td>Pass 2</td><td><code>4 - 1 - 2 = 1</code></td><td><code>j = 0, 1</code></td><td>(0,1), (1,2) — indeks 3 dilewati!</td></tr>' +
              '<tr><td><code>i = 2</code></td><td>Pass 3</td><td><code>4 - 2 - 2 = 0</code></td><td><code>j = 0</code></td><td>(0,1) — indeks 2 &amp; 3 dilewati!</td></tr>' +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>' +

      '<!-- 2. Implementasi JavaScript -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">2</span> Implementasi Program dalam JavaScript</h2>' +
        '<p>Sekarang lihat bagaimana setiap baris pseudocode diterjemahkan langsung ke bahasa pemrograman <strong>JavaScript</strong>. Klik setiap bagian untuk melihat hubungannya!</p>' +

        '<div class="code-explorer-grid">' +
          '<div class="code-block-interactive" id="m7-js-lines">' +
            '<div class="code-line active-line" data-jline="0"><span class="code-line-num">1</span><span><span class="code-kw">function</span> <span class="code-fn">bubbleSort</span>(arr) {</span></div>' +
            '<div class="code-line" data-jline="1"><span class="code-line-num">2</span><span>  <span class="code-kw">let</span> data = [...arr]; <span class="code-cm">// salin array agar data asli aman</span></span></div>' +
            '<div class="code-line" data-jline="2"><span class="code-line-num">3</span><span>  <span class="code-kw">let</span> n = data.length;</span></div>' +
            '<div class="code-line" data-jline="3"><span class="code-line-num">4</span><span>  <span class="code-kw">for</span> (<span class="code-kw">let</span> i = <span class="code-num">0</span>; i &lt; n - <span class="code-num">1</span>; i++) {</span></div>' +
            '<div class="code-line" data-jline="4"><span class="code-line-num">5</span><span>    <span class="code-kw">for</span> (<span class="code-kw">let</span> j = <span class="code-num">0</span>; j &lt; n - i - <span class="code-num">1</span>; j++) {</span></div>' +
            '<div class="code-line" data-jline="5"><span class="code-line-num">6</span><span>      <span class="code-kw">if</span> (data[j] &gt; data[j + <span class="code-num">1</span>]) {</span></div>' +
            '<div class="code-line" data-jline="6"><span class="code-line-num">7</span><span>        <span class="code-kw">let</span> temp = data[j];</span></div>' +
            '<div class="code-line" data-jline="7"><span class="code-line-num">8</span><span>        data[j] = data[j + <span class="code-num">1</span>];</span></div>' +
            '<div class="code-line" data-jline="8"><span class="code-line-num">9</span><span>        data[j + <span class="code-num">1</span>] = temp;</span></div>' +
            '<div class="code-line" data-jline="9"><span class="code-line-num">10</span><span>      }</span></div>' +
            '<div class="code-line" data-jline="10"><span class="code-line-num">11</span><span>    }</span></div>' +
            '<div class="code-line" data-jline="11"><span class="code-line-num">12</span><span>  }</span></div>' +
            '<div class="code-line" data-jline="12"><span class="code-line-num">13</span><span>  <span class="code-kw">return</span> data;</span></div>' +
            '<div class="code-line" data-jline="13"><span class="code-line-num">14</span><span>}</span></div>' +
          '</div>' +
          '<div class="code-explain-panel" id="m7-js-explain"></div>' +
        '</div>' +
      '</section>' +

      '<!-- 3. Interactive JavaScript Code Playground -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">3</span> Code Playground Interaktif</h2>' +
        '<p>Ubah data awal, pilih arah pengurutan atau optimasi <code>swapped</code>, lalu jalankan fungsi <code>bubbleSort()</code> untuk melihat hasil eksekusi program secara langsung!</p>' +

        '<div class="interactive-widget">' +
          '<div class="playground-controls-grid">' +
            '<div class="control-field">' +
              '<label for="m7-pg-input">Data Awal Array (pisahkan koma)</label>' +
              '<input type="text" id="m7-pg-input" class="text-input" value="7, 3, 5, 2" />' +
            '</div>' +
            '<div class="control-field">' +
              '<label for="m7-pg-dir">Arah Pengurutan</label>' +
              '<select id="m7-pg-dir" class="select-input">' +
                '<option value="asc">Ascending (data[j] &gt; data[j+1])</option>' +
                '<option value="desc">Descending (data[j] &lt; data[j+1])</option>' +
              '</select>' +
            '</div>' +
            '<div class="control-field">' +
              '<label for="m7-pg-opt">Versi Kode</label>' +
              '<select id="m7-pg-opt" class="select-input">' +
                '<option value="standard">Standar (FOR penuh)</option>' +
                '<option value="early">Optimasi Flag swapped</option>' +
              '</select>' +
            '</div>' +
          '</div>' +
          '<div id="m7-pg-error" class="custom-input-error hidden"></div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;align-items:center;">' +
            '<button type="button" class="btn btn-primary" id="m7-pg-run">▶ Jalankan Kode Bubble Sort</button>' +
            '<button type="button" class="btn btn-soft btn-sm" data-pg-preset="7, 3, 5, 2">Default [7, 3, 5, 2]</button>' +
            '<button type="button" class="btn btn-soft btn-sm" data-pg-preset="14, 9, 21, 6, 18">LKPD [14, 9, 21, 6, 18]</button>' +
            '<button type="button" class="btn btn-soft btn-sm" data-pg-preset="2, 4, 6, 8, 10">Sudah Urut [2, 4, 6, 8, 10]</button>' +
          '</div>' +

          '<div class="playground-console" id="m7-pg-console">Klik "▶ Jalankan Kode Bubble Sort" untuk melihat jejak eksekusi program di sini...</div>' +
        '</div>' +
      '</section>';

    const summary = [
      '<strong>Perulangan luar (<code>i</code>)</strong> mengontrol jumlah pass dari <code>0</code> sampai <code>n - 2</code> (atau <code>i &lt; n - 1</code>).',
      '<strong>Perulangan dalam (<code>j</code>)</strong> membandingkan pasangan <code>data[j]</code> dan <code>data[j + 1]</code> dengan batas yang mengecil <code>n - i - 2</code> agar bagian terurut tidak dicek ulang.',
      'Menukar dua nilai dalam pemrograman membutuhkan variabel sementara <code>temp</code> agar nilai lama tidak hilang tertimpa.'
    ];

    const quickCheck = {
      question: 'Dalam pseudocode Bubble Sort, mengapa batas perulangan dalam ditulis `FOR j = 0 TO n - i - 2` (terus berkurang seiring bertambahnya i)?',
      options: [
        'Agar program melewati elemen pertama setiap pass',
        'Karena setiap satu pass selesai, 1 elemen tambahan di sisi kanan sudah terurut dan tidak perlu dibandingkan kembali',
        'Untuk menghapus elemen terakhir dari array',
        'Karena indeks array JavaScript dimulai dari 1'
      ],
      correctIndex: 1,
      explanation: 'Tepat! Variabel <code>i</code> menghitung berapa pass yang telah selesai sekaligus jumlah elemen di ujung kanan yang sudah masuk <em>Sorted Portion</em>, sehingga batas perulangan dalam dapat dikurangi sebesar <code>i</code>.'
    };

    container.innerHTML = renderModuleShell(
      'module-7',
      'Mengubah pemahaman visual Bubble Sort menjadi pseudocode terstruktur dan kode program JavaScript yang dapat langsung diuji.',
      objectives,
      bodyHtml,
      summary,
      quickCheck
    );

    bindCommonModuleEvents(container, 'module-7', quickCheck);

    // Interactive Pseudocode Line Explanations
    const pseudoExplains = [
      { title: 'Baris 1: Perulangan Luar (Variabel i)', text: '<code>FOR i = 0 TO n - 2</code> mengatur berapa kali <strong>Pass</strong> dijalankan. Jika ada 4 data (n = 4), maka <code>i</code> bernilai 0, 1, dan 2 (total 3 pass).' },
      { title: 'Baris 2: Perulangan Dalam (Variabel j)', text: '<code>FOR j = 0 TO n - i - 2</code> menggerakkan penunjuk indeks <code>j</code> untuk mengecek pasangan bersebelahan <code>data[j]</code> dan <code>data[j + 1]</code> pada bagian yang belum terurut.' },
      { title: 'Baris 3: Kondisi Perbandingan (IF)', text: '<code>IF data[j] &gt; data[j + 1] THEN</code> memeriksa apakah elemen kiri lebih besar dari elemen kanan (untuk mode ascending). Untuk descending, ubah <code>&gt;</code> menjadi <code>&lt;</code>.' },
      { title: 'Baris 4: Proses Pertukaran (SWAP)', text: '<code>SWAP data[j] WITH data[j + 1]</code> menukar posisi kedua elemen jika kondisi IF bernilai benar.' },
      { title: 'Baris 5: Akhir Kondisi (END IF)', text: 'Menandai penutup blok percabangan <code>IF</code>. Jika kondisi salah, baris SWAP dilewati dan posisi dipertahankan.' },
      { title: 'Baris 6: Akhir Perulangan Dalam (END FOR)', text: 'Setelah selesai, satu elemen terbesar dari bagian belum terurut telah menempati posisi akhirnya di kanan (1 Pass selesai!).' },
      { title: 'Baris 7: Akhir Perulangan Luar (END FOR)', text: 'Seluruh pass telah selesai dijalankan dan seluruh array kini sudah tersusun terurut!' }
    ];

    const pExplainEl = container.querySelector('#m7-pseudo-explain');
    const pLines = container.querySelectorAll('#m7-pseudo-lines .code-line');

    function showPseudoExplain(idx) {
      const item = pseudoExplains[idx];
      pExplainEl.innerHTML =
        '<span class="badge badge-blue" style="align-self:flex-start;margin-bottom:10px;">Penjelasan Pseudocode</span>' +
        '<h4 style="font-size:1.02rem;margin-bottom:8px;">' + item.title + '</h4>' +
        '<p style="margin:0;font-size:0.95rem;">' + item.text + '</p>';
    }

    pLines.forEach(function (line) {
      line.addEventListener('click', function () {
        pLines.forEach(function (l) { l.classList.remove('active-line'); });
        line.classList.add('active-line');
        showPseudoExplain(parseInt(line.getAttribute('data-pline'), 10));
      });
    });
    showPseudoExplain(0);

    // Interactive JS Line Explanations
    const jsExplains = [
      { title: 'Deklarasi Fungsi', text: 'Membuat fungsi bernama <code>bubbleSort</code> yang menerima parameter array <code>arr</code>.' },
      { title: 'Menyalin Array Asli', text: '<code>[...arr]</code> membuat salinan array baru agar array asli milik pemanggil tidak ikut berubah secara tidak sengaja.' },
      { title: 'Menyimpan Panjang Array (n)', text: '<code>data.length</code> menghitung jumlah elemen. Untuk <code>[7, 3, 5, 2]</code>, nilai <code>n</code> adalah 4.' },
      { title: 'Perulangan Luar (i < n - 1)', text: 'Sama persis dengan <code>FOR i = 0 TO n - 2</code> di pseudocode! Berjalan sebanyak <code>n - 1</code> pass.' },
      { title: 'Perulangan Dalam (j < n - i - 1)', text: 'Sama persis dengan <code>FOR j = 0 TO n - i - 2</code>. Mengurangi pengecekan pada elemen kanan yang sudah terurut.' },
      { title: 'Perbandingan Pasangan Bersebelahan', text: 'Membandingkan elemen di indeks <code>j</code> dengan tetangga kanannya <code>j + 1</code>.' },
      { title: 'Variabel Sementara (temp)', text: 'Menyimpan nilai <code>data[j]</code> sementara agar tidak hilang saat kita menimpanya di baris berikutnya.' },
      { title: 'Memindahkan Nilai Kanan ke Kiri', text: 'Menempatkan nilai <code>data[j + 1]</code> ke posisi <code>data[j]</code>.' },
      { title: 'Menempatkan Nilai Lama ke Kanan', text: 'Mengambil nilai yang disimpan di <code>temp</code> lalu menaruhnya ke <code>data[j + 1]</code>. Pertukaran selesai!' },
      { title: 'Penutup Blok IF', text: 'Akhir dari pengecekan kondisi tukar.' },
      { title: 'Penutup Loop Dalam', text: 'Satu pass selesai. Nilai <code>i</code> akan bertambah 1 pada putaran berikutnya.' },
      { title: 'Penutup Loop Luar', text: 'Semua pass selesai.' },
      { title: 'Mengembalikan Hasil', text: 'Mengembalikan array <code>data</code> yang kini sudah terurut rapi.' },
      { title: 'Penutup Fungsi', text: 'Akhir definisi fungsi <code>bubbleSort</code>.' }
    ];

    const jExplainEl = container.querySelector('#m7-js-explain');
    const jLines = container.querySelectorAll('#m7-js-lines .code-line');

    function showJsExplain(idx) {
      const item = jsExplains[idx];
      jExplainEl.innerHTML =
        '<span class="badge badge-green" style="align-self:flex-start;margin-bottom:10px;">Penjelasan Kode JavaScript</span>' +
        '<h4 style="font-size:1.02rem;margin-bottom:8px;">' + item.title + '</h4>' +
        '<p style="margin:0;font-size:0.95rem;">' + item.text + '</p>';
    }

    jLines.forEach(function (line) {
      line.addEventListener('click', function () {
        jLines.forEach(function (l) { l.classList.remove('active-line'); });
        line.classList.add('active-line');
        showJsExplain(parseInt(line.getAttribute('data-jline'), 10));
      });
    });
    showJsExplain(0);

    // Interactive Safe Code Playground
    const pgInput = container.querySelector('#m7-pg-input');
    const pgDir = container.querySelector('#m7-pg-dir');
    const pgOpt = container.querySelector('#m7-pg-opt');
    const pgErr = container.querySelector('#m7-pg-error');
    const pgConsole = container.querySelector('#m7-pg-console');
    const pgRun = container.querySelector('#m7-pg-run');

    function runPlayground() {
      const parsed = BubbleLearn.BubbleSortEngine.parseAndValidateInput(pgInput.value);
      if (!parsed.ok) {
        pgErr.textContent = parsed.error;
        pgErr.classList.remove('hidden');
        return;
      }
      pgErr.classList.add('hidden');

      const direction = pgDir.value;
      const useEarly = pgOpt.value === 'early';
      const data = parsed.data.slice();
      const n = data.length;
      const lines = [];
      let comp = 0;
      let swaps = 0;

      lines.push('<div class="console-line-done">&gt; Menjalankan bubbleSort([' + data.join(', ') + ']) | Mode: ' +
        (direction === 'asc' ? 'Ascending' : 'Descending') + ' | ' + (useEarly ? 'Flag swapped AKTIF' : 'Standar') + '</div>');

      for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        lines.push('<div class="console-line-pass">--- Pass ' + (i + 1) + ' (i = ' + i + ', batas j &lt;= ' + (n - i - 2) + ') ---</div>');
        for (let j = 0; j < n - i - 1; j++) {
          comp++;
          const a = data[j];
          const b = data[j + 1];
          const cond = direction === 'asc' ? a > b : a < b;
          const op = direction === 'asc' ? '&gt;' : '&lt;';
          if (cond) {
            const temp = data[j];
            data[j] = data[j + 1];
            data[j + 1] = temp;
            swaps++;
            swapped = true;
            lines.push('<div class="console-line-swap">  j=' + j + ': data[' + j + ']=' + a + ' ' + op + ' data[' + (j + 1) + ']=' + b + ' (TRUE) → SWAP → [' + data.join(', ') + ']</div>');
          } else {
            lines.push('<div class="console-line-keep">  j=' + j + ': data[' + j + ']=' + a + ' vs data[' + (j + 1) + ']=' + b + ' (FALSE) → Tetap</div>');
          }
        }
        if (useEarly && !swapped) {
          lines.push('<div class="console-line-pass">  ⚡ swapped === false! Tidak ada pertukaran di Pass ' + (i + 1) + ', loop berhenti lebih awal!</div>');
          break;
        }
      }

      lines.push('<div class="console-line-done">&gt; Return: [' + data.join(', ') + '] | Total Comparison: ' + comp + ' | Total Swap: ' + swaps + '</div>');
      pgConsole.innerHTML = lines.join('');
    }

    pgRun.addEventListener('click', runPlayground);
    container.querySelectorAll('[data-pg-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        pgInput.value = btn.getAttribute('data-pg-preset');
        runPlayground();
      });
    });
    runPlayground();
  }

  /* =========================================================
     MODUL 8 — ANALISIS EFISIENSI ALGORITMA (PENGAYAAN)
     ========================================================= */
  function renderModule8(container) {
    const objectives = [
      'Menghitung pengaruh jumlah elemen (<code>n</code>) terhadap banyaknya comparison dan swap.',
      'Membedakan Best Case, Average Case, dan Worst Case beserta notasi Big O dan Space Complexity.',
      'Menjelaskan fungsi variabel <code>flag / swapped</code> untuk optimasi penghentian dini.'
    ];

    const bodyHtml =
      '<!-- 1. Pengaruh Jumlah Elemen (Interactive Scaling Slider + SVG Chart) -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">1</span> Pengaruh Jumlah Elemen (n) terhadap Jumlah Comparison</h2>' +
        '<p>Pada Bubble Sort standar, jumlah perbandingan (<em>comparison</em>) untuk <code>n</code> data mengikuti rumus sederhana: <code>(n - 1) + (n - 2) + ... + 1 = n × (n - 1) / 2</code>. Geser slider di bawah untuk melihat seberapa cepat beban kerja meningkat saat jumlah data membesar!</p>' +

        '<div class="interactive-widget">' +
          '<div class="control-field" style="margin-bottom:14px;">' +
            '<label for="m8-n-slider"><span>Jumlah Elemen Data (<code>n</code>)</span><strong id="m8-n-label" style="color:var(--primary);font-size:1.05rem;">n = 10 elemen</strong></label>' +
            '<input type="range" id="m8-n-slider" class="speed-slider" min="4" max="50" step="1" value="10" />' +
          '</div>' +

          '<div class="sim-telemetry-grid" style="margin-bottom:16px;">' +
            '<div class="telemetry-box"><div class="telemetry-label">Jumlah Pass Maksimal</div><div class="telemetry-value" id="m8-pass-val">9</div></div>' +
            '<div class="telemetry-box"><div class="telemetry-label">Comparison (Standar)</div><div class="telemetry-value" id="m8-comp-val" style="color:var(--primary);">45</div></div>' +
            '<div class="telemetry-box"><div class="telemetry-label">Comparison Best Case (Flag)</div><div class="telemetry-value" id="m8-best-val" style="color:var(--sim-sorted-dark);">9</div></div>' +
          '</div>' +

          '<div id="m8-chart-wrap" style="background:#ffffff;border:1px solid var(--border-color);border-radius:12px;padding:14px;"></div>' +
        '</div>' +
      '</section>' +

      '<!-- 2. Best, Average, Worst Case & Space Complexity -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">2</span> Kompleksitas Waktu (Big O) dan Ruang</h2>' +
        '<p>Dalam ilmu komputer, <strong>Notasi Big O</strong> digunakan untuk menggambarkan laju pertumbuhan jumlah langkah algoritma ketika jumlah data (<code>n</code>) semakin besar.</p>' +

        '<div class="complexity-grid">' +
          '<div class="complexity-card" style="border-top:4px solid var(--sim-sorted);">' +
            '<span class="badge badge-green">Best Case (Kasus Terbaik)</span>' +
            '<div class="big-o-value" style="color:#059669;">O(n)</div>' +
            '<p style="font-size:0.89rem;margin:0;">Terjadi saat data <strong>sudah terurut</strong> (mis. <code>[2, 3, 5, 7]</code>) <strong>dengan optimasi penghentian dini (flag swapped)</strong>. Cukup 1 pass saja!</p>' +
          '</div>' +
          '<div class="complexity-card" style="border-top:4px solid var(--sim-compare);">' +
            '<span class="badge badge-yellow">Average Case (Rata-Rata)</span>' +
            '<div class="big-o-value" style="color:#b45309;">O(n²)</div>' +
            '<p style="font-size:0.89rem;margin:0;">Terjadi pada data <strong>acak</strong> (mis. <code>[7, 3, 5, 2]</code>). Karena ada perulangan bersarang, jumlah langkah tumbuh kuadratis.</p>' +
          '</div>' +
          '<div class="complexity-card" style="border-top:4px solid var(--sim-swap);">' +
            '<span class="badge badge-red">Worst Case (Kasus Terburuk)</span>' +
            '<div class="big-o-value" style="color:#dc2626;">O(n²)</div>' +
            '<p style="font-size:0.89rem;margin:0;">Terjadi saat data <strong>terurut terbalik</strong> (mis. <code>[7, 5, 3, 2]</code>). Setiap perbandingan berakhir dengan swap!</p>' +
          '</div>' +
          '<div class="complexity-card" style="border-top:4px solid var(--primary);">' +
            '<span class="badge badge-blue">Space Complexity (Memori)</span>' +
            '<div class="big-o-value" style="color:#1d4ed8;">O(1)</div>' +
            '<p style="font-size:0.89rem;margin:0;">Sangat hemat memori! Bubble Sort menukar langsung di dalam array asal (<em>in-place</em>), hanya butuh variabel kecil seperti <code>temp</code> &amp; <code>swapped</code>.</p>' +
          '</div>' +
        '</div>' +

        '<div class="callout callout-warning">' +
          '<strong>Penting Diingat!</strong> Tanpa optimasi penghentian dini (<code>flag swapped</code>), Bubble Sort <strong>tetap membutuhkan O(n²) perbandingan</strong> bahkan ketika data sejak awal sudah terurut rapi, karena kedua perulangan <code>FOR</code> tetap berjalan penuh sampai selesai!' +
        '</div>' +
      '</section>' +

      '<!-- 3. Optimasi Flag Swapped + Live Side-by-Side Comparison -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">3</span> Optimasi Flag <code>swapped</code> &amp; Eksperimen Perbandingan</h2>' +
        '<p>Kita bisa menambahkan sebuah variabel penanda <code>swapped = false</code> di awal tiap pass. Jika terjadi pertukaran, ubah menjadi <code>swapped = true</code>. Apabila di akhir pass nilainya tetap <code>false</code>, berarti seluruh elemen sudah urut dan perulangan langsung dihentikan (<code>break</code>)!</p>' +

        '<div class="interactive-widget">' +
          '<div class="widget-toolbar">' +
            '<span class="widget-title">⚡ Bandingkan: Bubble Sort Standar vs Optimasi Flag <code>swapped</code></span>' +
            '<div class="widget-btn-row" id="m8-case-btns">' +
              '<button type="button" class="btn btn-primary btn-sm" data-m8-case="sorted">Sudah Urut [1, 2, 3, 4, 5]</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-m8-case="nearly">Hampir Urut [1, 2, 3, 5, 4]</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-m8-case="random">Acak [4, 2, 5, 1, 3]</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-m8-case="reverse">Terbalik [5, 4, 3, 2, 1]</button>' +
            '</div>' +
          '</div>' +
          '<div class="compare-engine-grid" id="m8-compare-output"></div>' +
          '<div id="m8-compare-verdict" class="callout callout-success" style="margin-top:14px;margin-bottom:0;"></div>' +
        '</div>' +
      '</section>';

    const summary = [
      'Jumlah perbandingan Bubble Sort standar adalah <code>n × (n - 1) / 2</code> (kompleksitas waktu <strong>O(n²)</strong>).',
      '<strong>Best Case O(n)</strong> hanya tercapai jika menggunakan optimasi penghentian dini (<strong>flag swapped</strong>); tanpa optimasi tetap <strong>O(n²)</strong>.',
      '<strong>Average Case</strong> dan <strong>Worst Case</strong> sama-sama <strong>O(n²)</strong>, sedangkan <strong>Space Complexity</strong> sangat efisien yaitu <strong>O(1)</strong>.',
      'Bubble Sort sangat baik untuk belajar konsep algoritma dan data berukuran kecil, tetapi lambat untuk data berukuran sangat besar.'
    ];

    const quickCheck = {
      question: 'Mengapa Bubble Sort tanpa optimasi flag `swapped` tetap memiliki kompleksitas waktu O(n²) meskipun data yang diberikan sudah terurut?',
      options: [
        'Karena variabel temp rusak jika data sudah urut',
        'Karena perulangan luar dan perulangan dalam tetap menjalankan seluruh perbandingan tanpa mengecek apakah terjadi swap',
        'Karena Space Complexity-nya berubah menjadi O(n²)',
        'Karena array harus diacak terlebih dahulu'
      ],
      correctIndex: 1,
      explanation: 'Tanpa flag <code>swapped</code>, algoritma tidak memiliki cara mendeteksi bahwa data sudah rapi sehingga tetap mengecek semua <code>n(n-1)/2</code> pasangan.'
    };

    container.innerHTML = renderModuleShell(
      'module-8',
      'Materi pengayaan untuk menganalisis kinerja Bubble Sort pada berbagai ukuran dan kondisi data secara konkret dan visual.',
      objectives,
      bodyHtml,
      summary,
      quickCheck
    );

    bindCommonModuleEvents(container, 'module-8', quickCheck);

    // Interactive Scaling Slider + SVG Bar Comparison Chart
    const slider = container.querySelector('#m8-n-slider');
    const nLabel = container.querySelector('#m8-n-label');
    const passVal = container.querySelector('#m8-pass-val');
    const compVal = container.querySelector('#m8-comp-val');
    const bestVal = container.querySelector('#m8-best-val');
    const chartWrap = container.querySelector('#m8-chart-wrap');

    function updateScalingChart() {
      const n = parseInt(slider.value, 10);
      const maxComp = (n * (n - 1)) / 2;
      const bestComp = n - 1;

      nLabel.textContent = 'n = ' + n + ' elemen';
      passVal.textContent = String(n - 1);
      compVal.textContent = maxComp.toLocaleString('id-ID');
      bestVal.textContent = bestComp.toLocaleString('id-ID');

      // Render crisp SVG bar growth comparison for sample points including current n
      const sampleNs = [4, 10, 20, 35, 50];
      const maxScale = (50 * 49) / 2; // 1225
      const barsSvg = sampleNs.map(function (sn, idx) {
        const c = (sn * (sn - 1)) / 2;
        const h = Math.max(8, (c / maxScale) * 115);
        const x = 35 + idx * 95;
        const y = 135 - h;
        const isNear = Math.abs(sn - n) <= 3;
        const fill = isNear ? '#2563eb' : '#93c5fd';
        return (
          '<rect x="' + x + '" y="' + y.toFixed(1) + '" width="48" height="' + h.toFixed(1) + '" rx="6" fill="' + fill + '"/>' +
          '<text x="' + (x + 24) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">' + c + '</text>' +
          '<text x="' + (x + 24) + '" y="154" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">n=' + sn + '</text>'
        );
      }).join('');

      chartWrap.innerHTML =
        '<div style="font-size:0.86rem;font-weight:700;color:var(--text-secondary);margin-bottom:6px;">Pertumbuhan Jumlah Comparison O(n²) Seiring Bertambahnya n:</div>' +
        '<svg viewBox="0 0 510 165" style="width:100%;max-height:175px;display:block;">' +
          '<line x1="20" y1="135" x2="495" y2="135" stroke="#cbd5e1" stroke-width="1.5"/>' +
          barsSvg +
        '</svg>';
    }

    slider.addEventListener('input', updateScalingChart);
    updateScalingChart();

    // Live Standard vs Flag Swapped Comparison
    const cases = {
      sorted: { label: 'Data Sudah Terurut (Best Case)', data: [1, 2, 3, 4, 5] },
      nearly: { label: 'Data Hampir Terurut', data: [1, 2, 3, 5, 4] },
      random: { label: 'Data Acak (Average Case)', data: [4, 2, 5, 1, 3] },
      reverse: { label: 'Data Terbalik (Worst Case)', data: [5, 4, 3, 2, 1] }
    };

    const outEl = container.querySelector('#m8-compare-output');
    const verdictEl = container.querySelector('#m8-compare-verdict');
    const caseBtns = container.querySelectorAll('#m8-case-btns button');

    function runCompareCase(key) {
      const c = cases[key];
      const stdSteps = BubbleLearn.BubbleSortEngine.generateSteps(c.data, { direction: 'asc', useEarlyStop: false });
      const optSteps = BubbleLearn.BubbleSortEngine.generateSteps(c.data, { direction: 'asc', useEarlyStop: true });

      const stdLast = stdSteps[stdSteps.length - 1];
      const optLast = optSteps[optSteps.length - 1];
      const savedComp = stdLast.comparisons - optLast.comparisons;

      outEl.innerHTML =
        '<div class="engine-compare-box" style="border-top:4px solid #64748b;">' +
          '<span class="badge badge-neutral" style="margin-bottom:8px;">Bubble Sort Standar (Tanpa Flag)</span>' +
          '<p style="font-size:0.9rem;margin-bottom:10px;">Data: <code>[' + c.data.join(', ') + ']</code></p>' +
          '<ul style="margin:0;padding-left:18px;font-size:0.92rem;color:var(--text-secondary);">' +
            '<li>Pass Dijalankan: <strong>' + stdLast.pass + ' pass</strong></li>' +
            '<li>Total Comparison: <strong>' + stdLast.comparisons + ' kali</strong></li>' +
            '<li>Total Swap: <strong>' + stdLast.swaps + ' kali</strong></li>' +
          '</ul>' +
        '</div>' +
        '<div class="engine-compare-box" style="border-top:4px solid var(--sim-sorted);">' +
          '<span class="badge badge-green" style="margin-bottom:8px;">Bubble Sort + Optimasi Flag <code>swapped</code></span>' +
          '<p style="font-size:0.9rem;margin-bottom:10px;">Data: <code>[' + c.data.join(', ') + ']</code></p>' +
          '<ul style="margin:0;padding-left:18px;font-size:0.92rem;color:var(--text-secondary);">' +
            '<li>Pass Dijalankan: <strong>' + optLast.pass + ' pass</strong></li>' +
            '<li>Total Comparison: <strong>' + optLast.comparisons + ' kali</strong></li>' +
            '<li>Total Swap: <strong>' + optLast.swaps + ' kali</strong></li>' +
          '</ul>' +
        '</div>';

      if (savedComp > 0) {
        verdictEl.className = 'callout callout-success';
        verdictEl.innerHTML = '⚡ <strong>' + c.label + ':</strong> Optimasi flag <code>swapped</code> menghemat <strong>' + savedComp + ' comparison</strong> dan berhenti di Pass ' + optLast.pass + ' (sehingga Best Case hanya O(n))!';
      } else {
        verdictEl.className = 'callout callout-warning';
        verdictEl.innerHTML = 'ℹ️ <strong>' + c.label + ':</strong> Karena setiap pass masih memerlukan swap, kedua versi melakukan <strong>' + stdLast.comparisons + ' comparison</strong> (Worst/Average Case tetap O(n²)).';
      }
    }

    caseBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        caseBtns.forEach(function (b) { b.className = 'btn btn-secondary btn-sm'; });
        btn.className = 'btn btn-primary btn-sm';
        runCompareCase(btn.getAttribute('data-m8-case'));
      });
    });
    runCompareCase('sorted');
  }

  /* =========================================================
     PUBLIC DISPATCHER FOR MODULES 1–8
     ========================================================= */
  const renderers = {
    'module-1': renderModule1,
    'module-2': renderModule2,
    'module-3': renderModule3,
    'module-4': renderModule4,
    'module-5': renderModule5,
    'module-6': renderModule6,
    'module-7': renderModule7,
    'module-8': renderModule8
  };

  BubbleLearn.Lessons = {
    renderModuleShell: renderModuleShell,
    bindCommonModuleEvents: bindCommonModuleEvents,
    render: function (moduleId, container) {
      const fn = renderers[moduleId];
      if (typeof fn === 'function') {
        fn(container);
        return true;
      }
      return false;
    }
  };
})(window);
