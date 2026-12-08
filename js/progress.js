/* =========================================================
   progress.js — Module Catalog, Glossary Data, & LocalStorage
   State Manager (Progress, Bookmarks, Notes, Quiz, Challenges)
   ========================================================= */

(function (global) {
  'use strict';

  const BubbleLearn = (global.BubbleLearn = global.BubbleLearn || {});
  const STORAGE_KEY = 'bubbleSortLearning_v1';

  const MODULES = [
    {
      id: 'module-1',
      number: 1,
      shortTitle: 'Pengenalan Sorting',
      title: 'Modul 1 – Pengenalan Sorting',
      phase: 'Tahap 1 • Fondasi',
      duration: '15 menit',
      icon: '📊',
      summary: 'Memahami pengertian sorting, manfaat data terurut, serta perbedaan ascending dan descending.'
    },
    {
      id: 'module-2',
      number: 2,
      shortTitle: 'Pengenalan Bubble Sort',
      title: 'Modul 2 – Pengenalan Algoritma Bubble Sort',
      phase: 'Tahap 1 • Fondasi',
      duration: '15 menit',
      icon: '🫧',
      summary: 'Mengenal prinsip kerja, analogi gelembung udara, karakteristik, dan contoh awal [7, 3, 5, 2].'
    },
    {
      id: 'module-3',
      number: 3,
      shortTitle: 'Mekanisme Bubble Sort',
      title: 'Modul 3 – Memahami Mekanisme Bubble Sort',
      phase: 'Tahap 2 • Mekanisme',
      duration: '15 menit',
      icon: '⚙️',
      summary: 'Mendalami istilah Elemen, Comparison, Swap, Pass, Sorted Portion, dan Unsorted Portion.'
    },
    {
      id: 'module-4',
      number: 4,
      shortTitle: 'Simulator Interaktif',
      title: 'Modul 4 – Visualisasi Bubble Sort Interaktif',
      phase: 'Tahap 3 • Visualisasi',
      duration: '20 menit',
      icon: '🎮',
      summary: 'Menjalankan simulasi langkah demi langkah dengan balok animasi, kontrol penuh, dan data kustom.'
    },
    {
      id: 'module-5',
      number: 5,
      shortTitle: 'Proses Bertahap',
      title: 'Modul 5 – Proses Bubble Sort Secara Bertahap',
      phase: 'Tahap 3 • Visualisasi',
      duration: '15 menit',
      icon: '🪜',
      summary: 'Menelusuri setiap pass secara sistematis pada [7, 3, 5, 2] hingga terurut menjadi [2, 3, 5, 7].'
    },
    {
      id: 'module-6',
      number: 6,
      shortTitle: 'Ascending & Descending',
      title: 'Modul 6 – Bubble Sort Ascending dan Descending',
      phase: 'Tahap 3 • Visualisasi',
      duration: '15 menit',
      icon: '⇅',
      summary: 'Membandingkan aturan pertukaran dan melihat simulasi kedua arah pengurutan pada data yang sama.'
    },
    {
      id: 'module-7',
      number: 7,
      shortTitle: 'Pseudocode & Program',
      title: 'Modul 7 – Pseudocode dan Implementasi Program',
      phase: 'Tahap 4 • Pemrograman',
      duration: '20 menit',
      icon: '💻',
      summary: 'Menerjemahkan logika Bubble Sort ke pseudocode dan JavaScript serta mencoba code playground.'
    },
    {
      id: 'module-8',
      number: 8,
      shortTitle: 'Analisis Efisiensi',
      title: 'Modul 8 – Analisis Efisiensi Algoritma',
      phase: 'Tahap 5 • Pengayaan',
      duration: '15 menit',
      icon: '📈',
      summary: 'Memahami Best/Average/Worst Case, Big O, Space Complexity, dan optimasi flag swapped.'
    },
    {
      id: 'module-9',
      number: 9,
      shortTitle: 'Latihan & Evaluasi',
      title: 'Modul 9 – Latihan dan Evaluasi (KKTP 75)',
      phase: 'Tahap 6 • Evaluasi',
      duration: '25 menit',
      icon: '📝',
      summary: '18 soal evaluasi bertahap berbagai tipe lengkap dengan pembahasan, analisis topik, dan KKTP 75.'
    },
    {
      id: 'module-10',
      number: 10,
      shortTitle: 'Tantangan Praktik',
      title: 'Modul 10 – Tantangan Praktik Interaktif',
      phase: 'Tahap 6 • Penerapan',
      duration: '20 menit',
      icon: '🏆',
      summary: 'Uji ketangkasan langsung menjadi algoritma: tentukan keputusan swap, prediksi pass 1, dan hitung swap.'
    }
  ];

  const GLOSSARY = [
    {
      term: 'Algoritma',
      category: 'Dasar',
      definition: 'Urutan langkah-langkah logis, sistematis, dan terbatas yang disusun untuk menyelesaikan suatu permasalahan.'
    },
    {
      term: 'Sorting (Pengurutan)',
      category: 'Dasar',
      definition: 'Proses menata atau menyusun sekumpulan elemen data yang masih acak menjadi susunan yang teratur berdasarkan aturan atau kriteria tertentu.'
    },
    {
      term: 'Ascending (Menaik)',
      category: 'Arah Urutan',
      definition: 'Urutan penyusunan data dari nilai terkecil ke nilai terbesar (atau abjad A menuju Z). Contoh: [12, 25, 38, 49, 60].'
    },
    {
      term: 'Descending (Menurun)',
      category: 'Arah Urutan',
      definition: 'Urutan penyusunan data dari nilai terbesar ke nilai terkecil (atau abjad Z menuju A). Contoh: [60, 49, 38, 25, 12].'
    },
    {
      term: 'Bubble Sort',
      category: 'Algoritma',
      definition: 'Algoritma pengurutan sederhana yang bekerja dengan membandingkan dua elemen bersebelahan secara berulang lalu menukarnya jika tidak sesuai aturan, hingga seluruh data terurut.'
    },
    {
      term: 'Elemen Data (Element)',
      category: 'Mekanisme',
      definition: 'Satu nilai atau item individu yang berada di dalam sekumpulan data (daftar/array), masing-masing menempati posisi indeks tertentu.'
    },
    {
      term: 'Comparison (Perbandingan)',
      category: 'Mekanisme',
      definition: 'Proses membandingkan nilai dua elemen yang saling bersebelahan (indeks j dan j+1) untuk menentukan apakah posisinya sudah sesuai aturan pengurutan.'
    },
    {
      term: 'Swap (Pertukaran)',
      category: 'Mekanisme',
      definition: 'Proses menukar posisi dua elemen bersebelahan apabila hasil comparison menunjukkan urutan keduanya belum sesuai.'
    },
    {
      term: 'Pass (Penyisiran / Putaran)',
      category: 'Mekanisme',
      definition: 'Satu kali penyisiran lengkap dari awal hingga akhir bagian data yang belum terurut. Setiap selesai satu pass, satu elemen ekstrem pasti menempati posisi akhirnya.'
    },
    {
      term: 'Sorted Portion',
      category: 'Mekanisme',
      definition: 'Bagian data (ditandai warna hijau di sisi kanan) yang sudah berada di posisi final dan tidak perlu dibandingkan lagi pada pass berikutnya.'
    },
    {
      term: 'Unsorted Portion',
      category: 'Mekanisme',
      definition: 'Bagian data (di sisi kiri) yang susunannya belum pasti terurut dan masih harus terus diproses oleh algoritma.'
    },
    {
      term: 'Pseudocode',
      category: 'Pemrograman',
      definition: 'Penulisan langkah-langkah algoritma menyerupai struktur bahasa pemrograman menggunakan bahasa yang sederhana agar mudah dibaca manusia sebelum ditulis ke kode nyata.'
    },
    {
      term: 'Flag Swapped (Early Termination)',
      category: 'Efisiensi',
      definition: 'Variabel penanda bernilai benar/salah untuk mendeteksi apakah terjadi pertukaran selama satu pass. Jika tidak ada satu pun swap dalam satu pass, data sudah terurut dan proses bisa dihentikan lebih awal.'
    },
    {
      term: 'Kompleksitas Waktu (Big O)',
      category: 'Efisiensi',
      definition: 'Ukuran untuk menggambarkan seberapa cepat jumlah langkah algoritma bertambah ketika jumlah data (n) semakin besar. Bubble Sort memiliki rata-rata & kasus terburuk O(n²), dan kasus terbaik O(n) dengan optimasi flag.'
    },
    {
      term: 'Kompleksitas Ruang (Space Complexity)',
      category: 'Efisiensi',
      definition: 'Ukuran banyaknya memori tambahan yang dibutuhkan algoritma saat berjalan. Bubble Sort memiliki kompleksitas ruang O(1) karena mengurutkan langsung di dalam array asal (in-place).'
    },
    {
      term: 'KKTP (Kriteria Ketercapaian Tujuan Pembelajaran)',
      category: 'Evaluasi',
      definition: 'Batas nilai minimal ketuntasan belajar sesuai Modul Ajar PPLG, yaitu nilai ≥ 75. Nilai < 75 disarankan remedial, sedangkan nilai ≥ 85 berhak pengayaan.'
    }
  ];

  function createDefaultState() {
    return {
      completedModules: [],
      bookmarks: [],
      notes: {}, // { [moduleId | 'general']: { text, updatedAt } }
      lastRoute: 'dashboard',
      quickChecks: {}, // { [moduleId]: true }
      quizResult: null, // { score, correctCount, wrongCount, total, passed, predicate, attemptCount, bestScore, topicStats, answers, date }
      completedChallenges: {}, // { [challengeId]: { completed: true, accuracy, attempts } }
      reflections: ['', '', '']
    };
  }

  let memoryState = null;

  function loadState() {
    if (memoryState) return memoryState;
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        memoryState = Object.assign(createDefaultState(), parsed);
        // Ensure nested structures exist safely
        if (!Array.isArray(memoryState.completedModules)) memoryState.completedModules = [];
        if (!Array.isArray(memoryState.bookmarks)) memoryState.bookmarks = [];
        if (!memoryState.notes || typeof memoryState.notes !== 'object') memoryState.notes = {};
        if (!memoryState.quickChecks || typeof memoryState.quickChecks !== 'object') memoryState.quickChecks = {};
        if (!memoryState.completedChallenges || typeof memoryState.completedChallenges !== 'object') memoryState.completedChallenges = {};
        if (!Array.isArray(memoryState.reflections)) memoryState.reflections = ['', '', ''];
        return memoryState;
      }
    } catch (e) {
      // LocalStorage unavailable; fall back to in-memory state
    }
    memoryState = createDefaultState();
    return memoryState;
  }

  function persistState() {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryState));
    } catch (e) {
      // Ignore quota / privacy mode write errors safely
    }
    notifyListeners();
  }

  const listeners = [];

  function subscribe(fn) {
    if (typeof fn === 'function') listeners.push(fn);
  }

  function notifyListeners() {
    const snap = loadState();
    listeners.forEach(function (fn) {
      try { fn(snap); } catch (err) { console.error(err); }
    });
  }

  const ProgressStore = {
    subscribe: subscribe,

    getState: function () {
      return loadState();
    },

    getModuleMeta: function (moduleId) {
      return MODULES.find(function (m) { return m.id === moduleId; }) || null;
    },

    isModuleCompleted: function (moduleId) {
      return loadState().completedModules.indexOf(moduleId) !== -1;
    },

    markModuleComplete: function (moduleId) {
      const state = loadState();
      if (state.completedModules.indexOf(moduleId) === -1) {
        state.completedModules.push(moduleId);
        persistState();
        return true;
      }
      return false;
    },

    toggleModuleComplete: function (moduleId) {
      const state = loadState();
      const idx = state.completedModules.indexOf(moduleId);
      if (idx === -1) {
        state.completedModules.push(moduleId);
        persistState();
        return true;
      } else {
        state.completedModules.splice(idx, 1);
        persistState();
        return false;
      }
    },

    getProgressStats: function () {
      const state = loadState();
      const total = MODULES.length;
      const completed = state.completedModules.filter(function (id) {
        return MODULES.some(function (m) { return m.id === id; });
      }).length;
      const percentage = Math.round((completed / total) * 100);
      const nextModule = MODULES.find(function (m) {
        return state.completedModules.indexOf(m.id) === -1;
      }) || MODULES[MODULES.length - 1];

      return {
        completed: completed,
        total: total,
        percentage: percentage,
        nextModule: nextModule
      };
    },

    setLastRoute: function (route) {
      const state = loadState();
      if (state.lastRoute !== route) {
        state.lastRoute = route;
        persistState();
      }
    },

    getLastRoute: function () {
      return loadState().lastRoute || 'dashboard';
    },

    isBookmarked: function (moduleId) {
      return loadState().bookmarks.indexOf(moduleId) !== -1;
    },

    toggleBookmark: function (moduleId) {
      const state = loadState();
      const idx = state.bookmarks.indexOf(moduleId);
      let added = false;
      if (idx === -1) {
        state.bookmarks.push(moduleId);
        added = true;
      } else {
        state.bookmarks.splice(idx, 1);
      }
      persistState();
      return added;
    },

    getBookmarks: function () {
      return loadState().bookmarks.slice();
    },

    saveNote: function (key, text) {
      const state = loadState();
      const trimmed = (text || '').trim();
      if (!trimmed) {
        delete state.notes[key];
      } else {
        state.notes[key] = {
          text: trimmed,
          updatedAt: new Date().toLocaleString('id-ID', {
            day: '2-digit', month: 'short', year: 'numeric',
            hour: '2-digit', minute: '2-digit'
          })
        };
      }
      persistState();
    },

    deleteNote: function (key) {
      const state = loadState();
      if (state.notes[key]) {
        delete state.notes[key];
        persistState();
      }
    },

    getNotes: function () {
      return Object.assign({}, loadState().notes);
    },

    getNoteCount: function () {
      return Object.keys(loadState().notes).length;
    },

    saveQuickCheck: function (moduleId, isCorrect) {
      const state = loadState();
      state.quickChecks[moduleId] = Boolean(isCorrect);
      if (isCorrect && state.completedModules.indexOf(moduleId) === -1) {
        state.completedModules.push(moduleId);
      }
      persistState();
    },

    saveQuizResult: function (result) {
      const state = loadState();
      const prev = state.quizResult;
      const attemptCount = prev ? (prev.attemptCount || 1) + 1 : 1;
      const bestScore = prev ? Math.max(prev.bestScore || 0, result.score) : result.score;

      state.quizResult = Object.assign({}, result, {
        attemptCount: attemptCount,
        bestScore: bestScore,
        date: new Date().toLocaleString('id-ID', {
          day: '2-digit', month: 'short', year: 'numeric',
          hour: '2-digit', minute: '2-digit'
        })
      });

      if (result.passed && state.completedModules.indexOf('module-9') === -1) {
        state.completedModules.push('module-9');
      }
      persistState();
    },

    getQuizResult: function () {
      return loadState().quizResult;
    },

    markChallengeComplete: function (challengeId, meta) {
      const state = loadState();
      state.completedChallenges[challengeId] = Object.assign({
        completed: true,
        accuracy: 100
      }, meta || {});

      // Mark Module 10 completed once at least 3 challenges are done (or all 5 core)
      const doneCount = Object.keys(state.completedChallenges).length;
      if (doneCount >= 3 && state.completedModules.indexOf('module-10') === -1) {
        state.completedModules.push('module-10');
      }
      persistState();
    },

    getCompletedChallenges: function () {
      return Object.assign({}, loadState().completedChallenges);
    },

    saveReflection: function (index, text) {
      const state = loadState();
      state.reflections[index] = text || '';
      persistState();
    },

    getReflections: function () {
      return loadState().reflections.slice();
    },

    resetProgress: function (includePersonalData) {
      const prev = loadState();
      const fresh = createDefaultState();
      if (!includePersonalData) {
        fresh.bookmarks = prev.bookmarks.slice();
        fresh.notes = Object.assign({}, prev.notes);
      }
      memoryState = fresh;
      persistState();
    }
  };

  // Utility Toast Helper
  function showToast(message, type) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast' + (type ? ' toast-' + type : '');
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'opacity 0.25s, transform 0.25s';
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 260);
    }, 3000);
  }

  // Safe HTML Escaper
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  BubbleLearn.MODULES = MODULES;
  BubbleLearn.GLOSSARY = GLOSSARY;
  BubbleLearn.ProgressStore = ProgressStore;
  BubbleLearn.showToast = showToast;
  BubbleLearn.escapeHtml = escapeHtml;
})(window);
