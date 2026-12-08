/* =========================================================
   quiz.js — Modul 9: Interactive Evaluation Engine (18 Questions)
   Multiple question types, instant pedagogical feedback,
   KKTP 75 mastery report, topic analysis, & review breakdown
   ========================================================= */

(function (global) {
  'use strict';

  const BubbleLearn = (global.BubbleLearn = global.BubbleLearn || {});

  const KKTP_THRESHOLD = 75;

  const QUIZ_QUESTIONS = [
    // 1. Pemahaman Dasar Sorting
    {
      id: 'q1',
      topic: 'Pemahaman Dasar Sorting',
      moduleId: 'module-1',
      difficulty: 'Dasar',
      type: 'mcq',
      question: 'Proses menyusun sekumpulan data yang masih acak menjadi susunan tertentu sesuai aturan nilai atau abjad disebut ....',
      options: ['Searching', 'Sorting', 'Looping', 'Debugging'],
      correctIndex: 1,
      explanation: '<strong>Sorting</strong> (pengurutan data) adalah proses menata sekumpulan elemen data menurut aturan atau kriteria tertentu agar tersusun rapi.'
    },
    {
      id: 'q2',
      topic: 'Pemahaman Dasar Sorting',
      moduleId: 'module-1',
      difficulty: 'Dasar',
      type: 'mcq',
      question: 'Manfaat utama dari data yang telah diurutkan (sorted data) dalam sebuah aplikasi perangkat lunak adalah ....',
      options: [
        'Membuat ukuran penyimpanan data menjadi nol',
        'Menghapus seluruh data duplikat secara otomatis',
        'Mempercepat pencarian data serta memudahkan identifikasi nilai tertinggi dan terendah',
        'Mengubah seluruh tipe data teks menjadi bilangan bulat'
      ],
      correctIndex: 2,
      explanation: 'Data terurut mempercepat pencarian (seperti daftar absen urut abjad), langsung memperlihatkan nilai ekstrem di ujung data, dan membuat informasi lebih terstruktur.'
    },

    // 2. Perbedaan Ascending dan Descending
    {
      id: 'q3',
      topic: 'Ascending & Descending',
      moduleId: 'module-1',
      difficulty: 'Dasar',
      type: 'mcq',
      question: 'Susunan data bilangan berikut yang terurut secara ascending (menaik) dengan benar adalah ....',
      options: [
        '90, 85, 78, 70, 62',
        '15, 22, 19, 30, 41',
        '12, 18, 25, 31, 44',
        '50, 40, 30, 20, 10'
      ],
      correctIndex: 2,
      explanation: '<strong>12, 18, 25, 31, 44</strong> tersusun konsisten dari nilai terkecil hingga terbesar (<em>ascending</em>). Pada pilihan lain ada yang menurun atau belum urut.'
    },
    {
      id: 'q4',
      topic: 'Ascending & Descending',
      moduleId: 'module-1',
      difficulty: 'Dasar',
      type: 'tf',
      question: 'Benar atau Salah: Untuk menampilkan papan skor (leaderboard) gim agar pemain dengan skor tertinggi tampil di posisi juara 1 paling atas, kita harus menggunakan pengurutan DESCENDING.',
      correctBool: true,
      explanation: '<strong>Benar!</strong> Pengurutan <em>descending</em> menyusun data dari nilai terbesar ke terkecil, sehingga skor tertinggi berada di peringkat pertama.'
    },

    // 3. Pengertian Bubble Sort & Analogi Gelembung
    {
      id: 'q5',
      topic: 'Pengenalan Bubble Sort',
      moduleId: 'module-2',
      difficulty: 'Dasar',
      type: 'mcq',
      question: 'Ciri utama cara kerja Algoritma Bubble Sort adalah membandingkan ....',
      options: [
        'Elemen pertama dengan elemen terakhir saja',
        'Dua elemen yang letaknya bersebelahan secara berulang',
        'Elemen tengah dengan seluruh elemen secara bersamaan',
        'Hanya bilangan genap dan bilangan ganjil secara terpisah'
      ],
      correctIndex: 1,
      explanation: 'Bubble Sort selalu bekerja dengan membandingkan <strong>dua elemen yang saling bersebelahan</strong> (bertetangga) dan menukarnya jika urutannya belum sesuai.'
    },
    {
      id: 'q6',
      topic: 'Pengenalan Bubble Sort',
      moduleId: 'module-2',
      difficulty: 'Dasar',
      type: 'tf',
      question: 'Benar atau Salah: Pada pengurutan Bubble Sort secara ascending, analogi gelembung menggambarkan bahwa angka terbesar akan berpindah bertahap hingga menempati posisi paling kanan di akhir pass pertama.',
      correctBool: true,
      explanation: '<strong>Benar!</strong> Seperti gelembung udara terbesar yang mengapung ke permukaan, elemen terbesar bergerak selangkah demi selangkah hingga ujung kanan.'
    },

    // 4. Prinsip Comparison dan Swap
    {
      id: 'q7',
      topic: 'Mekanisme Comparison & Swap',
      moduleId: 'module-3',
      difficulty: 'Menengah',
      type: 'mcq',
      question: 'Dalam mekanisme Bubble Sort, istilah untuk bagian data di sisi kanan yang sudah menempati posisi final dan tidak perlu dibandingkan kembali adalah ....',
      options: ['Unsorted Portion', 'Sorted Portion', 'Comparison Zone', 'Swap Buffer'],
      correctIndex: 1,
      explanation: '<strong>Sorted Portion</strong> adalah bagian data (biasanya ditandai hijau) yang sudah terurut secara permanen di ujung kanan.'
    },
    {
      id: 'q8',
      topic: 'Mekanisme Comparison & Swap',
      moduleId: 'module-6',
      difficulty: 'Menengah',
      type: 'swap_decision',
      direction: 'desc',
      arrayPreview: [12, 45, 23, 67, 10],
      pairIndices: [0, 1],
      question: 'Perhatikan deretan [12, 45, 23, 67, 10] yang akan diurutkan secara DESCENDING (besar ke kecil). Pada pasangan bersebelahan (12, 45), tindakan apa yang benar?',
      correctDecision: 'swap',
      explanation: 'Pada mode <strong>descending</strong>, nilai lebih besar harus berada di kiri. Karena <code>12 &lt; 45</code>, maka posisi 12 dan 45 harus <strong>DITUKAR (Swap)</strong> menjadi <code>[45, 12, 23, 67, 10]</code>.'
    },

    // 5. Identifikasi Pasangan Elemen
    {
      id: 'q9',
      topic: 'Identifikasi Pasangan Elemen',
      moduleId: 'module-3',
      difficulty: 'Menengah',
      type: 'swap_decision',
      direction: 'asc',
      arrayPreview: [42, 55, 30, 60],
      pairIndices: [0, 1],
      question: 'Deretan [42, 55, 30, 60] akan diurutkan secara ASCENDING. Pada pengecekan pasangan pertama (42 dan 55), apakah keduanya perlu ditukar?',
      correctDecision: 'keep',
      explanation: 'Karena <code>42 &lt; 55</code>, urutan keduanya sudah menaik (ascending), sehingga posisi <strong>DIPERTAHANKAN (Tidak Ditukar)</strong>.'
    },
    {
      id: 'q10',
      topic: 'Identifikasi Pasangan Elemen',
      moduleId: 'module-4',
      difficulty: 'Menengah',
      type: 'swap_decision',
      direction: 'asc',
      arrayPreview: [80, 65, 90, 75],
      pairIndices: [0, 1],
      question: 'Diberikan deretan angka awal [80, 65, 90, 75] untuk diurutkan secara ASCENDING. Pada pasangan pertama (80 dan 65), tindakan yang tepat adalah ....',
      correctDecision: 'swap',
      explanation: 'Karena <code>80 &gt; 65</code>, pada urutan ascending posisi keduanya harus <strong>DITUKAR (Swap)</strong> sehingga susunan menjadi <code>[65, 80, 90, 75]</code>.'
    },

    // 6. Simulasi Satu Pass
    {
      id: 'q11',
      topic: 'Simulasi Satu Pass',
      moduleId: 'module-4',
      difficulty: 'Menengah',
      type: 'mcq',
      question: 'Pada pengurutan Bubble Sort ascending terhadap deretan [35, 19, 64, 28, 50], setelah Pass ke-1 selesai, elemen manakah yang pasti menempati posisi paling kanan?',
      options: ['19', '28', '35', '50', '64'],
      correctIndex: 4,
      explanation: 'Elemen terbesar yaitu <strong>64</strong> pasti terdorong hingga menempati indeks paling akhir setelah Pass ke-1 selesai.'
    },
    {
      id: 'q12',
      topic: 'Simulasi Satu Pass',
      moduleId: 'module-5',
      difficulty: 'Menengah',
      type: 'mcq',
      question: 'Diberikan data awal [7, 3, 5, 2] yang diurutkan secara ascending. Bagaimanakah susunan data tepat setelah Pass ke-1 selesai?',
      options: [
        '[2, 3, 5, 7]',
        '[3, 5, 2, 7]',
        '[3, 7, 5, 2]',
        '[3, 2, 5, 7]'
      ],
      correctIndex: 1,
      explanation: 'Pass 1: (7,3)→[3,7,5,2], lalu (7,5)→[3,5,7,2], lalu (7,2)→<strong>[3, 5, 2, 7]</strong>. Angka 7 terkunci di kanan.'
    },

    // 7. Simulasi Beberapa Pass & Urutan Langkah
    {
      id: 'q13',
      topic: 'Simulasi Beberapa Pass',
      moduleId: 'module-5',
      difficulty: 'Menengah',
      type: 'mcq',
      question: 'Melanjutkan contoh [7, 3, 5, 2] secara ascending, setelah Pass ke-1 menghasilkan [3, 5, 2, 7], bagaimanakah susunan data setelah Pass ke-2 selesai?',
      options: [
        '[2, 3, 5, 7]',
        '[3, 5, 2, 7]',
        '[3, 2, 5, 7]',
        '[5, 3, 2, 7]'
      ],
      correctIndex: 2,
      explanation: 'Pada Pass 2: (3,5) tidak ditukar, kemudian (5,2) ditukar sehingga hasilnya adalah <strong>[3, 2, 5, 7]</strong> (angka 5 dan 7 terkunci di kanan).'
    },
    {
      id: 'q14',
      topic: 'Simulasi Beberapa Pass',
      moduleId: 'module-5',
      difficulty: 'Menengah',
      type: 'order',
      question: 'Susunlah urutan langkah kerja Algoritma Bubble Sort (mode ascending) di bawah ini dari langkah pertama hingga terakhir dengan tombol ▲ / ▼!',
      items: [
        { id: 's3', text: 'Tukar posisi keduanya (swap) jika elemen kiri lebih besar dari elemen kanan.' },
        { id: 's1', text: 'Mulai dari indeks paling kiri dan ambil pasangan dua elemen yang bersebelahan.' },
        { id: 's4', text: 'Geser ke pasangan berikutnya hingga akhir Unsorted Portion, lalu ulangi untuk pass selanjutnya sampai terurut.' },
        { id: 's2', text: 'Bandingkan nilai elemen kiri dengan elemen kanan (comparison).' }
      ],
      correctOrder: ['s1', 's2', 's3', 's4'],
      explanation: 'Urutan yang logis: (1) Ambil pasangan bersebelahan dari kiri → (2) Bandingkan nilainya → (3) Tukar jika kiri &gt; kanan → (4) Geser ke pasangan berikutnya &amp; ulangi pass hingga selesai.'
    },

    // 8. Pseudocode dan Implementasi
    {
      id: 'q15',
      topic: 'Pseudocode & Implementasi',
      moduleId: 'module-7',
      difficulty: 'Lanjutan',
      type: 'mcq',
      question: 'Perhatikan pseudocode: `FOR j = 0 TO n - i - 2`. Jika panjang data n = 5 dan kita sedang berada pada Pass ke-2 (i = 1), berapakah nilai akhir j (batas atas perulangan dalam)?',
      options: ['0', '1', '2', '3'],
      correctIndex: 2,
      explanation: 'Substitusikan nilai ke rumus: <code>n - i - 2 = 5 - 1 - 2 = 2</code>. Artinya <code>j</code> berjalan pada 0, 1, dan 2 (3 perbandingan, melewati indeks 4 yang sudah terurut).'
    },
    {
      id: 'q16',
      topic: 'Pseudocode & Implementasi',
      moduleId: 'module-7',
      difficulty: 'Lanjutan',
      type: 'mcq',
      question: 'Dalam implementasi JavaScript Bubble Sort ascending tertulis `if (data[j] > data[j + 1])`. Apa yang perlu diubah agar fungsi tersebut mengurutkan secara DESCENDING?',
      options: [
        'Mengubah tanda `>` menjadi `<` sehingga menjadi `if (data[j] < data[j + 1])`',
        'Menghapus perulangan luar `for (let i = ...)`',
        'Mengganti variabel `temp` menjadi angka 0',
        'Mengubah `j++` menjadi `j + 2`'
      ],
      correctIndex: 0,
      explanation: 'Cukup ubah operator <code>&gt;</code> menjadi <code>&lt;</code>! Dengan <code>data[j] &lt; data[j + 1]</code>, elemen lebih kecil akan digeser ke kanan sehingga hasil akhirnya descending.'
    },

    // 9. Analisis Efisiensi
    {
      id: 'q17',
      topic: 'Analisis Efisiensi',
      moduleId: 'module-8',
      difficulty: 'Lanjutan',
      type: 'mcq',
      question: 'Manakah pasangan kompleksitas yang TEPAT untuk Bubble Sort yang menggunakan optimasi penghentian dini (flag swapped)?',
      options: [
        'Best Case O(n²), Worst Case O(n), Space Complexity O(n)',
        'Best Case O(n), Worst Case O(n²), Space Complexity O(1)',
        'Best Case O(1), Worst Case O(n), Space Complexity O(n²)',
        'Best Case O(n log n), Worst Case O(n log n), Space Complexity O(n)'
      ],
      correctIndex: 1,
      explanation: 'Dengan optimasi flag <code>swapped</code>: <strong>Best Case = O(n)</strong> (cukup 1 pass saat data sudah urut), <strong>Worst/Average Case = O(n²)</strong>, dan <strong>Space Complexity = O(1)</strong> (in-place).'
    },
    {
      id: 'q18',
      topic: 'Analisis Efisiensi',
      moduleId: 'module-8',
      difficulty: 'Lanjutan',
      type: 'tf',
      question: 'Benar atau Salah: Tanpa optimasi flag swapped (penghentian dini), Bubble Sort tetap membutuhkan O(n²) perbandingan meskipun data awal yang diberikan sudah dalam keadaan terurut.',
      correctBool: true,
      explanation: '<strong>Benar!</strong> Tanpa pengecekan flag <code>swapped</code>, kedua loop bersarang tetap berjalan penuh menyelesaikan seluruh <code>n(n-1)/2</code> perbandingan.'
    }
  ];

  function getPredicateAndAction(score) {
    if (score >= 90) {
      return {
        predicate: 'Sangat Baik',
        passed: true,
        action: 'Selamat! Kamu melampaui KKTP 75 dengan sangat baik. Lanjutkan ke Tantangan Praktik & Pengayaan di Modul 10!'
      };
    }
    if (score >= KKTP_THRESHOLD) {
      return {
        predicate: 'Baik (Tuntas)',
        passed: true,
        action: 'Selamat, kamu telah mencapai ketuntasan (KKTP ≥ 75)! Kamu bisa mengasah kemampuan lebih lanjut di Modul 10 (Tantangan Praktik).'
      };
    }
    if (score >= 60) {
      return {
        predicate: 'Cukup (Belum Tuntas)',
        passed: false,
        action: 'Belum mencapai KKTP 75. Pelajari kembali modul pada topik yang masih kurang di bawah ini, lalu coba kerjakan evaluasi ulang.'
      };
    }
    return {
      predicate: 'Perlu Bimbingan',
      passed: false,
      action: 'Disarankan mengulang simulasi visual di Modul 1–5 secara bertahap bersama catatan pribadimu, kemudian coba kembali evaluasi ini.'
    };
  }

  function renderModule9(container) {
    const store = BubbleLearn.ProgressStore;
    const prevSaved = store.getQuizResult();

    // Session state for active quiz
    let currentIdx = 0;
    let userAnswers = {}; // { [qid]: { value, isCorrect, submitted } }
    let showingReport = false;
    let orderDrafts = {}; // { [qid]: [id1, id2, ...] }

    // Initialize ordering question drafts
    QUIZ_QUESTIONS.forEach(function (q) {
      if (q.type === 'order') {
        orderDrafts[q.id] = q.items.map(function (it) { return it.id; });
      }
    });

    const objectives = [
      'Mengukur ketercapaian pemahaman dari konsep sorting, mekanisme Bubble Sort, simulasi pass, pseudocode, hingga efisiensi.',
      'Mencapai batas ketuntasan belajar sesuai Modul Ajar yaitu <strong>KKTP ≥ 75</strong>.',
      'Mengidentifikasi topik yang masih perlu dipelajari kembali melalui pembahasan soal dan rapor analisis.'
    ];

    const shellHtml = BubbleLearn.Lessons.renderModuleShell(
      'module-9',
      '18 soal evaluasi bertahap mencakup pilihan ganda, benar/salah, keputusan tukar, simulasi pass, menyusun langkah, dan analisis efisiensi.',
      objectives,
      '<div id="quiz-root-area"></div>',
      null,
      null
    );

    container.innerHTML = shellHtml;
    BubbleLearn.Lessons.bindCommonModuleEvents(container, 'module-9', null);

    const quizRoot = container.querySelector('#quiz-root-area');

    function countSubmitted() {
      return Object.keys(userAnswers).filter(function (k) { return userAnswers[k] && userAnswers[k].submitted; }).length;
    }

    function evaluateAnswer(q, val) {
      if (q.type === 'mcq') return val === q.correctIndex;
      if (q.type === 'tf') return val === q.correctBool;
      if (q.type === 'swap_decision') return val === q.correctDecision;
      if (q.type === 'order') {
        return Array.isArray(val) &&
          val.length === q.correctOrder.length &&
          val.every(function (id, idx) { return id === q.correctOrder[idx]; });
      }
      return false;
    }

    function formatUserChoiceText(q, ansObj) {
      if (!ansObj) return 'Belum dijawab';
      if (q.type === 'mcq') return q.options[ansObj.value] || '-';
      if (q.type === 'tf') return ansObj.value ? 'Benar' : 'Salah';
      if (q.type === 'swap_decision') return ansObj.value === 'swap' ? 'Tukar (Swap)' : 'Pertahankan (Tidak Tukar)';
      if (q.type === 'order') {
        return ansObj.value.map(function (id, idx) {
          const item = q.items.find(function (x) { return x.id === id; });
          return (idx + 1) + ') ' + (item ? item.text : id);
        }).join(' → ');
      }
      return String(ansObj.value);
    }

    function formatCorrectText(q) {
      if (q.type === 'mcq') return q.options[q.correctIndex];
      if (q.type === 'tf') return q.correctBool ? 'Benar' : 'Salah';
      if (q.type === 'swap_decision') return q.correctDecision === 'swap' ? 'Tukar (Swap)' : 'Pertahankan (Tidak Tukar)';
      if (q.type === 'order') {
        return q.correctOrder.map(function (id, idx) {
          const item = q.items.find(function (x) { return x.id === id; });
          return (idx + 1) + ') ' + (item ? item.text : id);
        }).join(' → ');
      }
      return '';
    }

    function finalizeQuiz() {
      let correctCount = 0;
      const topicMap = {};

      QUIZ_QUESTIONS.forEach(function (q) {
        if (!topicMap[q.topic]) {
          topicMap[q.topic] = { topic: q.topic, moduleId: q.moduleId, correct: 0, total: 0 };
        }
        topicMap[q.topic].total += 1;
        const ans = userAnswers[q.id];
        if (ans && ans.isCorrect) {
          correctCount += 1;
          topicMap[q.topic].correct += 1;
        }
      });

      const total = QUIZ_QUESTIONS.length;
      const wrongCount = total - correctCount;
      const score = Math.round((correctCount / total) * 100);
      const evalMeta = getPredicateAndAction(score);

      store.saveQuizResult({
        score: score,
        correctCount: correctCount,
        wrongCount: wrongCount,
        total: total,
        passed: evalMeta.passed,
        predicate: evalMeta.predicate,
        topicStats: Object.keys(topicMap).map(function (k) { return topicMap[k]; })
      });

      showingReport = true;
      renderQuizView();
      BubbleLearn.showToast(
        evalMeta.passed
          ? 'Selamat! Nilai Evaluasi: ' + score + ' (Tuntas KKTP 75) 🎉'
          : 'Evaluasi selesai dengan nilai ' + score + '. Yuk cek pembahasannya!',
        evalMeta.passed ? 'success' : 'warning'
      );
    }

    function renderQuestionBody(q, submittedAns) {
      if (q.type === 'mcq') {
        return (
          '<div class="quick-check-options">' +
            q.options.map(function (opt, idx) {
              const letter = String.fromCharCode(65 + idx);
              let cls = 'option-btn';
              if (submittedAns) {
                if (idx === q.correctIndex) cls += ' correct';
                else if (idx === submittedAns.value && !submittedAns.isCorrect) cls += ' wrong';
              }
              return (
                '<button type="button" class="' + cls + '" data-ans-val="' + idx + '" ' + (submittedAns ? 'disabled' : '') + '>' +
                  '<span class="option-letter">' + letter + '</span>' +
                  '<span>' + BubbleLearn.escapeHtml(opt) + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>'
        );
      }

      if (q.type === 'tf') {
        const choices = [
          { label: 'Benar', val: 'true', boolVal: true },
          { label: 'Salah', val: 'false', boolVal: false }
        ];
        return (
          '<div class="decision-btn-group" style="justify-content:flex-start;">' +
            choices.map(function (ch) {
              let cls = 'btn btn-secondary btn-lg';
              if (submittedAns) {
                if (ch.boolVal === q.correctBool) cls = 'btn btn-success btn-lg';
                else if (ch.boolVal === submittedAns.value && !submittedAns.isCorrect) cls = 'btn btn-danger btn-lg';
              }
              return '<button type="button" class="' + cls + '" data-tf-val="' + ch.val + '" ' + (submittedAns ? 'disabled' : '') + '>' + (ch.boolVal ? '✓ ' : '✕ ') + ch.label + '</button>';
            }).join('') +
          '</div>'
        );
      }

      if (q.type === 'swap_decision') {
        const chipsHtml = q.arrayPreview.map(function (v, idx) {
          const isPair = q.pairIndices.indexOf(idx) !== -1;
          return '<span class="array-chip ' + (isPair ? 'compare' : '') + '" style="min-width:56px;height:56px;font-size:1.2rem;">' + v + '</span>';
        }).join('');

        const btnSwapCls = submittedAns
          ? (q.correctDecision === 'swap' ? 'btn btn-success btn-lg' : (submittedAns.value === 'swap' ? 'btn btn-danger btn-lg' : 'btn btn-secondary btn-lg'))
          : 'btn btn-danger btn-lg';
        const btnKeepCls = submittedAns
          ? (q.correctDecision === 'keep' ? 'btn btn-success btn-lg' : (submittedAns.value === 'keep' ? 'btn btn-danger btn-lg' : 'btn btn-secondary btn-lg'))
          : 'btn btn-primary btn-lg';

        return (
          '<div class="interactive-widget" style="text-align:center;margin:14px 0;">' +
            '<span class="badge ' + (q.direction === 'desc' ? 'badge-purple' : 'badge-blue') + '" style="margin-bottom:10px;">' +
              (q.direction === 'desc' ? '↓ Mode Descending (Besar → Kecil)' : '↑ Mode Ascending (Kecil → Besar)') +
            '</span>' +
            '<div class="array-chips" style="display:flex;justify-content:center;margin:12px 0;">' + chipsHtml + '</div>' +
            '<p style="font-size:0.88rem;color:var(--text-muted);margin:0;">Elemen berwarna <strong>kuning</strong> adalah pasangan yang sedang dibandingkan.</p>' +
          '</div>' +
          '<div class="decision-btn-group">' +
            '<button type="button" class="' + btnSwapCls + '" data-swap-val="swap" ' + (submittedAns ? 'disabled' : '') + '>⇄ Tukar Posisi (Swap)</button>' +
            '<button type="button" class="' + btnKeepCls + '" data-swap-val="keep" ' + (submittedAns ? 'disabled' : '') + '>✋ Pertahankan (Tidak Tukar)</button>' +
          '</div>'
        );
      }

      if (q.type === 'order') {
        const currentIds = submittedAns ? submittedAns.value : orderDrafts[q.id];
        return (
          '<div class="order-list">' +
            currentIds.map(function (id, idx) {
              const item = q.items.find(function (x) { return x.id === id; });
              let borderStyle = '';
              if (submittedAns) {
                borderStyle = id === q.correctOrder[idx] ? 'border-color:var(--sim-sorted);background:#ecfdf5;' : 'border-color:var(--sim-swap);background:#fef2f2;';
              }
              return (
                '<div class="order-item" style="' + borderStyle + '">' +
                  '<span class="order-item-num">' + (idx + 1) + '</span>' +
                  '<span class="order-item-text">' + BubbleLearn.escapeHtml(item.text) + '</span>' +
                  (!submittedAns
                    ? '<div class="order-controls">' +
                        '<button type="button" class="btn btn-secondary btn-sm" data-move-up="' + idx + '" ' + (idx === 0 ? 'disabled' : '') + ' title="Naikkan">▲</button>' +
                        '<button type="button" class="btn btn-secondary btn-sm" data-move-down="' + idx + '" ' + (idx === currentIds.length - 1 ? 'disabled' : '') + ' title="Turunkan">▼</button>' +
                      '</div>'
                    : '') +
                '</div>'
              );
            }).join('') +
          '</div>' +
          (!submittedAns
            ? '<button type="button" class="btn btn-primary" id="quiz-submit-order-btn">✓ Cek Urutan Langkah</button>'
            : '')
        );
      }
      return '';
    }

    function renderReportView() {
      const total = QUIZ_QUESTIONS.length;
      let correctCount = 0;
      const topicMap = {};

      QUIZ_QUESTIONS.forEach(function (q) {
        if (!topicMap[q.topic]) {
          topicMap[q.topic] = { topic: q.topic, moduleId: q.moduleId, correct: 0, total: 0 };
        }
        topicMap[q.topic].total += 1;
        if (userAnswers[q.id] && userAnswers[q.id].isCorrect) {
          correctCount += 1;
          topicMap[q.topic].correct += 1;
        }
      });

      const wrongCount = total - correctCount;
      const score = Math.round((correctCount / total) * 100);
      const meta = getPredicateAndAction(score);
      const topicsToReview = Object.keys(topicMap)
        .map(function (k) { return topicMap[k]; })
        .filter(function (t) { return t.correct < t.total; });

      quizRoot.innerHTML =
        '<section class="report-hero ' + (meta.passed ? 'passed' : 'remedial') + '">' +
          '<span class="badge ' + (meta.passed ? 'badge-green' : 'badge-yellow') + '" style="font-size:0.9rem;">' +
            (meta.passed ? '🎉 TUNTAS (KKTP ≥ 75)' : '📚 BELUM TUNTAS (KKTP 75)') +
          '</span>' +
          '<div class="report-score-big" style="color:' + (meta.passed ? '#065f46' : '#92400e') + ';">' + score + ' <span style="font-size:1.3rem;font-weight:700;">/ 100</span></div>' +
          '<h2 style="margin-bottom:8px;">Predikat: ' + meta.predicate + '</h2>' +
          '<p style="max-width:640px;margin:0 auto 18px;">' + meta.action + '</p>' +
          '<div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin-bottom:18px;">' +
            '<span class="badge badge-green" style="font-size:0.92rem;padding:6px 14px;">✓ Benar: ' + correctCount + ' soal</span>' +
            '<span class="badge badge-red" style="font-size:0.92rem;padding:6px 14px;">✕ Salah: ' + wrongCount + ' soal</span>' +
            '<span class="badge badge-blue" style="font-size:0.92rem;padding:6px 14px;">Total: ' + total + ' soal</span>' +
          '</div>' +
          '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-primary" id="quiz-retry-btn">↺ Kerjakan Ulang Evaluasi</button>' +
            '<button type="button" class="btn btn-success" data-jump-mod="module-10">🏆 Lanjut ke Tantangan Praktik</button>' +
          '</div>' +
        '</section>' +

        '<!-- Rekomendasi Materi yang Perlu Dipelajari Kembali -->' +
        '<section class="lesson-card" style="margin-bottom:20px;">' +
          '<h3 style="font-size:1.12rem;margin-bottom:12px;">🎯 Analisis Penguasaan &amp; Materi yang Perlu Dipelajari Kembali</h3>' +
          (topicsToReview.length === 0
            ? '<div class="callout callout-success" style="margin:0;">🌟 <strong>Sempurna!</strong> Kamu menjawab benar di seluruh topik kompetensi! Tidak ada materi remedial; kamu siap menghadapi tantangan pengayaan di Modul 10.</div>'
            : '<p>Berikut topik yang masih memiliki jawaban keliru. Klik tombol di kanan untuk mengulang modul terkait:</p>' +
              '<div style="display:flex;flex-direction:column;gap:10px;">' +
                topicsToReview.map(function (t) {
                  const mod = store.getModuleMeta(t.moduleId);
                  return (
                    '<div class="bookmark-row">' +
                      '<div>' +
                        '<strong>' + BubbleLearn.escapeHtml(t.topic) + '</strong>' +
                        '<div style="font-size:0.86rem;color:var(--text-muted);">Benar ' + t.correct + ' dari ' + t.total + ' soal • Disarankan ulas: <strong>' + BubbleLearn.escapeHtml(mod.title) + '</strong></div>' +
                      '</div>' +
                      '<button type="button" class="btn btn-soft btn-sm" data-jump-mod="' + t.moduleId + '">Pelajari Lagi →</button>' +
                    '</div>'
                  );
                }).join('') +
              '</div>') +
        '</section>' +

        '<!-- Pembahasan Lengkap Setiap Soal -->' +
        '<section class="lesson-card">' +
          '<h3 style="font-size:1.12rem;margin-bottom:14px;">📖 Pembahasan Lengkap 18 Soal Evaluasi</h3>' +
          QUIZ_QUESTIONS.map(function (q, idx) {
            const ans = userAnswers[q.id];
            const ok = ans && ans.isCorrect;
            return (
              '<div class="report-review-item ' + (ok ? 'ok' : 'no') + '">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">' +
                  '<span class="badge ' + (ok ? 'badge-green' : 'badge-red') + '">Soal #' + (idx + 1) + ' • ' + (ok ? 'Benar ✓' : 'Salah ✕') + '</span>' +
                  '<span class="badge badge-neutral">' + BubbleLearn.escapeHtml(q.topic) + '</span>' +
                '</div>' +
                '<p style="font-weight:700;color:var(--text-primary);margin-bottom:8px;">' + BubbleLearn.escapeHtml(q.question) + '</p>' +
                '<div style="font-size:0.9rem;margin-bottom:4px;"><strong>Jawaban Kamu:</strong> ' + BubbleLearn.escapeHtml(formatUserChoiceText(q, ans)) + '</div>' +
                (!ok ? '<div style="font-size:0.9rem;margin-bottom:6px;color:#065f46;"><strong>Jawaban Benar:</strong> ' + BubbleLearn.escapeHtml(formatCorrectText(q)) + '</div>' : '') +
                '<div style="font-size:0.9rem;color:var(--text-secondary);background:#f8fafc;padding:10px 12px;border-radius:8px;margin-top:6px;"><strong>Pembahasan:</strong> ' + q.explanation + '</div>' +
              '</div>'
            );
          }).join('') +
        '</section>';

      quizRoot.querySelector('#quiz-retry-btn').addEventListener('click', function () {
        userAnswers = {};
        currentIdx = 0;
        showingReport = false;
        QUIZ_QUESTIONS.forEach(function (q) {
          if (q.type === 'order') {
            orderDrafts[q.id] = q.items.map(function (it) { return it.id; });
          }
        });
        renderQuizView();
      });

      quizRoot.querySelectorAll('[data-jump-mod]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          BubbleLearn.Navigation.navigateTo(btn.getAttribute('data-jump-mod'));
        });
      });
    }

    function renderQuizView() {
      if (showingReport) {
        renderReportView();
        return;
      }

      const q = QUIZ_QUESTIONS[currentIdx];
      const submittedAns = userAnswers[q.id] && userAnswers[q.id].submitted ? userAnswers[q.id] : null;
      const doneCount = countSubmitted();
      const allDone = doneCount === QUIZ_QUESTIONS.length;

      const prevBanner = prevSaved
        ? '<div class="callout callout-info" style="margin-top:0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
            '<span>📊 <strong>Riwayat Evaluasi Terbaikmu:</strong> Nilai <strong>' + prevSaved.bestScore + '</strong> (' + prevSaved.predicate + ' • ' + prevSaved.attemptCount + ' kali percobaan).</span>' +
            '<span class="badge ' + (prevSaved.bestScore >= KKTP_THRESHOLD ? 'badge-green' : 'badge-yellow') + '">KKTP 75</span>' +
          '</div>'
        : '';

      const typeLabelMap = {
        mcq: 'Pilihan Ganda',
        tf: 'Benar / Salah',
        swap_decision: 'Keputusan Swap',
        order: 'Susun Urutan Langkah'
      };

      quizRoot.innerHTML =
        prevBanner +
        '<section class="lesson-card">' +
          '<div class="quiz-header-bar">' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
              '<span class="badge badge-blue">Soal ' + (currentIdx + 1) + ' / ' + QUIZ_QUESTIONS.length + '</span>' +
              '<span class="badge badge-purple">' + BubbleLearn.escapeHtml(typeLabelMap[q.type] || 'Evaluasi') + '</span>' +
              '<span class="badge badge-neutral">' + BubbleLearn.escapeHtml(q.topic) + ' • ' + q.difficulty + '</span>' +
            '</div>' +
            '<span style="font-size:0.88rem;font-weight:700;color:var(--text-muted);">Terjawab: ' + doneCount + ' / ' + QUIZ_QUESTIONS.length + '</span>' +
          '</div>' +

          '<!-- Number Navigation Dots -->' +
          '<div class="quiz-nav-dots">' +
            QUIZ_QUESTIONS.map(function (item, idx) {
              const a = userAnswers[item.id];
              let cls = 'quiz-dot';
              if (idx === currentIdx) cls += ' current';
              else if (a && a.submitted) cls += a.isCorrect ? ' answered-correct' : ' answered-wrong';
              return '<button type="button" class="' + cls + '" data-dot-idx="' + idx + '">' + (idx + 1) + '</button>';
            }).join('') +
          '</div>' +

          '<h3 style="font-size:1.14rem;line-height:1.5;margin-bottom:14px;">' + BubbleLearn.escapeHtml(q.question) + '</h3>' +

          renderQuestionBody(q, submittedAns) +

          (submittedAns
            ? '<div class="feedback-box ' + (submittedAns.isCorrect ? 'correct' : 'wrong') + '">' +
                '<strong>' + (submittedAns.isCorrect ? '✅ Jawaban Benar! ' : '❌ Jawaban Belum Tepat. ') + '</strong>' +
                q.explanation +
              '</div>'
            : '') +

          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:22px;padding-top:16px;border-top:1px solid var(--border-color);">' +
            '<button type="button" class="btn btn-secondary" id="quiz-prev-btn" ' + (currentIdx === 0 ? 'disabled' : '') + '>← Soal Sebelumnya</button>' +
            '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
              (allDone
                ? '<button type="button" class="btn btn-success" id="quiz-finish-btn">📊 Lihat Rapor &amp; Nilai Akhir</button>'
                : '') +
              (currentIdx < QUIZ_QUESTIONS.length - 1
                ? '<button type="button" class="btn btn-primary" id="quiz-next-btn">Soal Berikutnya →</button>'
                : (!allDone
                    ? '<button type="button" class="btn btn-soft" id="quiz-jump-unanswered">Cari Soal Belum Dijawab</button>'
                    : '')) +
            '</div>' +
          '</div>' +
        '</section>';

      // Bind dot navigation
      quizRoot.querySelectorAll('[data-dot-idx]').forEach(function (dot) {
        dot.addEventListener('click', function () {
          currentIdx = parseInt(dot.getAttribute('data-dot-idx'), 10);
          renderQuizView();
        });
      });

      function submitCurrentAnswer(val) {
        const isCorrect = evaluateAnswer(q, val);
        userAnswers[q.id] = { value: val, isCorrect: isCorrect, submitted: true };
        renderQuizView();
      }

      // Bind MCQ
      quizRoot.querySelectorAll('[data-ans-val]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          submitCurrentAnswer(parseInt(btn.getAttribute('data-ans-val'), 10));
        });
      });

      // Bind True/False
      quizRoot.querySelectorAll('[data-tf-val]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          submitCurrentAnswer(btn.getAttribute('data-tf-val') === 'true');
        });
      });

      // Bind Swap Decision
      quizRoot.querySelectorAll('[data-swap-val]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          submitCurrentAnswer(btn.getAttribute('data-swap-val'));
        });
      });

      // Bind Ordering controls
      quizRoot.querySelectorAll('[data-move-up]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const i = parseInt(btn.getAttribute('data-move-up'), 10);
          const list = orderDrafts[q.id];
          if (i > 0) {
            const tmp = list[i - 1];
            list[i - 1] = list[i];
            list[i] = tmp;
            renderQuizView();
          }
        });
      });

      quizRoot.querySelectorAll('[data-move-down]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const i = parseInt(btn.getAttribute('data-move-down'), 10);
          const list = orderDrafts[q.id];
          if (i < list.length - 1) {
            const tmp = list[i + 1];
            list[i + 1] = list[i];
            list[i] = tmp;
            renderQuizView();
          }
        });
      });

      const orderSubmitBtn = quizRoot.querySelector('#quiz-submit-order-btn');
      if (orderSubmitBtn) {
        orderSubmitBtn.addEventListener('click', function () {
          submitCurrentAnswer(orderDrafts[q.id].slice());
        });
      }

      // Nav buttons
      const prevBtn = quizRoot.querySelector('#quiz-prev-btn');
      if (prevBtn) prevBtn.addEventListener('click', function () { if (currentIdx > 0) { currentIdx--; renderQuizView(); } });

      const nextBtn = quizRoot.querySelector('#quiz-next-btn');
      if (nextBtn) nextBtn.addEventListener('click', function () { if (currentIdx < QUIZ_QUESTIONS.length - 1) { currentIdx++; renderQuizView(); } });

      const finishBtn = quizRoot.querySelector('#quiz-finish-btn');
      if (finishBtn) finishBtn.addEventListener('click', finalizeQuiz);

      const jumpBtn = quizRoot.querySelector('#quiz-jump-unanswered');
      if (jumpBtn) {
        jumpBtn.addEventListener('click', function () {
          const idx = QUIZ_QUESTIONS.findIndex(function (item) {
            return !userAnswers[item.id] || !userAnswers[item.id].submitted;
          });
          if (idx !== -1) {
            currentIdx = idx;
            renderQuizView();
          }
        });
      }
    }

    renderQuizView();
  }

  BubbleLearn.Quiz = {
    QUESTIONS: QUIZ_QUESTIONS,
    KKTP_THRESHOLD: KKTP_THRESHOLD,
    getPredicateAndAction: getPredicateAndAction,
    render: renderModule9
  };
})(window);
