/* =========================================================
   simulator.js — Pure Step-Based Bubble Sort Algorithm Engine
   & Interactive Animated Bar Visualizer Component
   ========================================================= */

(function (global) {
  'use strict';

  const BubbleLearn = (global.BubbleLearn = global.BubbleLearn || {});

  /* =========================================================
     1. PURE ALGORITHM ENGINE (Separated completely from DOM)
     ========================================================= */
  const BubbleSortEngine = {
    /**
     * Membentuk array objek elemen awal dengan UID unik agar animasi DOM
     * dapat melacak perpindahan fisik tiap balok secara halus.
     */
    createInitialElements: function (numbers) {
      return numbers.map(function (val, idx) {
        return { uid: 'el-' + idx + '-' + val, value: Number(val) };
      });
    },

    /**
     * Memvalidasi input data kustom dari pengguna.
     * Menerima angka dipisahkan koma atau spasi (3 sampai 10 bilangan, rentang 1–999).
     */
    parseAndValidateInput: function (rawString) {
      if (typeof rawString !== 'string' || !rawString.trim()) {
        return { ok: false, error: 'Masukkan minimal 3 angka yang dipisahkan dengan koma, contoh: 7, 3, 5, 2' };
      }

      const tokens = rawString
        .trim()
        .split(/[\s,;]+/)
        .filter(function (t) { return t.length > 0; });

      if (tokens.length < 3) {
        return { ok: false, error: 'Minimal masukkan 3 angka agar proses pengurutan dapat diamati.' };
      }
      if (tokens.length > 10) {
        return { ok: false, error: 'Maksimal 10 angka agar visualisasi balok tetap rapi dan mudah dibaca.' };
      }

      const numbers = [];
      for (let i = 0; i < tokens.length; i++) {
        if (!/^-?\d+$/.test(tokens[i])) {
          return { ok: false, error: 'Nilai "' + tokens[i] + '" bukan bilangan bulat yang valid.' };
        }
        const num = parseInt(tokens[i], 10);
        if (num < 1 || num > 999) {
          return { ok: false, error: 'Gunakan bilangan antara 1 hingga 999 (ditemukan: ' + num + ').' };
        }
        numbers.push(num);
      }

      return { ok: true, data: numbers, error: null };
    },

    /**
     * Menghasilkan urutan angka acak untuk tombol Shuffle.
     */
    generateRandomArray: function (length) {
      const count = Math.max(4, Math.min(8, length || 6));
      const pool = [];
      while (pool.length < count) {
        const candidate = Math.floor(Math.random() * 88) + 8; // 8..95
        if (pool.indexOf(candidate) === -1) {
          pool.push(candidate);
        }
      }
      return pool;
    },

    /**
     * Menentukan apakah pasangan elemen bersebelahan harus ditukar.
     */
    shouldSwap: function (leftVal, rightVal, direction) {
      if (direction === 'desc') {
        return leftVal < rightVal;
      }
      return leftVal > rightVal;
    },

    /**
     * Menukar dua elemen pada salinan array baru (immutable).
     */
    performSwap: function (arr, idxA, idxB) {
      const copy = arr.slice();
      const temp = copy[idxA];
      copy[idxA] = copy[idxB];
      copy[idxB] = temp;
      return copy;
    },

    /**
     * Membentuk daftar indeks yang sudah berada di posisi akhir (Sorted Portion).
     */
    buildSortedIndices: function (n, completedPasses) {
      const indices = [];
      if (completedPasses >= n - 1) {
        for (let k = 0; k < n; k++) indices.push(k);
        return indices;
      }
      for (let k = n - completedPasses; k < n; k++) {
        indices.push(k);
      }
      return indices;
    },

    /**
     * Memformat nilai array untuk ditampilkan di narasi.
     */
    formatValues: function (elements) {
      return '[' + elements.map(function (e) { return e.value; }).join(', ') + ']';
    },

    /**
     * Menghasilkan seluruh urutan snapshot langkah Bubble Sort secara deterministik.
     * options: { direction: 'asc' | 'desc', useEarlyStop: boolean }
     */
    generateSteps: function (initialNumbers, options) {
      const opts = options || {};
      const direction = opts.direction === 'desc' ? 'desc' : 'asc';
      const useEarlyStop = Boolean(opts.useEarlyStop);
      const dirLabel = direction === 'desc' ? 'descending (besar ke kecil)' : 'ascending (kecil ke besar)';
      const extremeWord = direction === 'desc' ? 'terkecil' : 'terbesar';

      let working = this.createInitialElements(initialNumbers);
      const n = working.length;
      const totalPasses = Math.max(0, n - 1);
      const steps = [];

      let totalComparisons = 0;
      let totalSwaps = 0;
      let sortedIndices = [];

      // Step 0: Initial state
      steps.push({
        stepIndex: 0,
        type: 'init',
        array: working.slice(),
        pass: 0,
        totalPasses: totalPasses,
        compareIndices: [],
        swapIndices: [],
        sortedIndices: [],
        comparisons: 0,
        swaps: 0,
        passComparisonNum: 0,
        passComparisonMax: totalPasses,
        currentPairText: 'Belum dimulai',
        statusText: 'Siap Dimulai',
        explanation:
          'Data awal ' + this.formatValues(working) + ' siap diurutkan secara ' + dirLabel +
          '. Tekan tombol Play atau Step untuk mulai mengamati perbandingan dua elemen bersebelahan.'
      });

      let stoppedEarly = false;

      // Outer loop: passes
      for (let i = 0; i < n - 1; i++) {
        const passNum = i + 1;
        const maxJ = n - i - 1; // number of comparisons in this pass
        let swappedInPass = false;

        // Inner loop: adjacent pair comparisons within Unsorted Portion
        for (let j = 0; j < maxJ; j++) {
          const leftEl = working[j];
          const rightEl = working[j + 1];
          const needSwap = this.shouldSwap(leftEl.value, rightEl.value, direction);
          totalComparisons += 1;

          const pairLabel = 'Indeks [' + j + '] & [' + (j + 1) + ']: ' + leftEl.value + ' vs ' + rightEl.value;

          if (needSwap) {
            const cmpReason = direction === 'desc'
              ? leftEl.value + ' lebih kecil dari ' + rightEl.value
              : leftEl.value + ' lebih besar dari ' + rightEl.value;

            // Step A: Highlight comparison (Yellow) before swap
            steps.push({
              stepIndex: steps.length,
              type: 'compare',
              willSwap: true,
              array: working.slice(),
              pass: passNum,
              totalPasses: totalPasses,
              compareIndices: [j, j + 1],
              swapIndices: [],
              sortedIndices: sortedIndices.slice(),
              comparisons: totalComparisons,
              swaps: totalSwaps,
              passComparisonNum: j + 1,
              passComparisonMax: maxJ,
              currentPairText: pairLabel,
              statusText: 'Membandingkan (Akan Ditukar)',
              explanation:
                'Angka ' + leftEl.value + ' dibandingkan dengan angka ' + rightEl.value +
                '. Karena ' + cmpReason + ', maka kedua angka perlu ditukar agar urutan tetap ' +
                (direction === 'desc' ? 'descending.' : 'ascending.')
            });

            // Step B: Perform swap (Red + animated bar movement)
            working = this.performSwap(working, j, j + 1);
            totalSwaps += 1;
            swappedInPass = true;

            steps.push({
              stepIndex: steps.length,
              type: 'swap',
              array: working.slice(),
              pass: passNum,
              totalPasses: totalPasses,
              compareIndices: [],
              swapIndices: [j, j + 1],
              sortedIndices: sortedIndices.slice(),
              comparisons: totalComparisons,
              swaps: totalSwaps,
              passComparisonNum: j + 1,
              passComparisonMax: maxJ,
              currentPairText: 'Tukar ' + leftEl.value + ' ⇄ ' + rightEl.value,
              statusText: 'Menukar Posisi (Swap)',
              explanation:
                'Pertukaran (Swap) dilakukan antara ' + leftEl.value + ' dan ' + rightEl.value +
                '. Susunan data sekarang menjadi ' + this.formatValues(working) + '.'
            });
          } else {
            const keepReason = direction === 'desc'
              ? leftEl.value + ' lebih besar atau sama dengan ' + rightEl.value
              : leftEl.value + ' lebih kecil atau sama dengan ' + rightEl.value;

            // Single clean step for comparison that keeps positions
            steps.push({
              stepIndex: steps.length,
              type: 'keep',
              willSwap: false,
              array: working.slice(),
              pass: passNum,
              totalPasses: totalPasses,
              compareIndices: [j, j + 1],
              swapIndices: [],
              sortedIndices: sortedIndices.slice(),
              comparisons: totalComparisons,
              swaps: totalSwaps,
              passComparisonNum: j + 1,
              passComparisonMax: maxJ,
              currentPairText: pairLabel + ' (Tetap)',
              statusText: 'Posisi Dipertahankan',
              explanation:
                'Angka ' + leftEl.value + ' dibandingkan dengan angka ' + rightEl.value +
                '. Karena ' + keepReason + ', urutan sudah sesuai sehingga posisi dipertahankan (tidak ditukar).'
            });
          }
        }

        // Check early termination optimization if enabled
        if (useEarlyStop && !swappedInPass) {
          sortedIndices = this.buildSortedIndices(n, n - 1);
          stoppedEarly = true;
          steps.push({
            stepIndex: steps.length,
            type: 'early_stop',
            array: working.slice(),
            pass: passNum,
            totalPasses: totalPasses,
            compareIndices: [],
            swapIndices: [],
            sortedIndices: sortedIndices.slice(),
            comparisons: totalComparisons,
            swaps: totalSwaps,
            passComparisonNum: maxJ,
            passComparisonMax: maxJ,
            currentPairText: 'Tidak ada swap di Pass ' + passNum,
            statusText: 'Penghentian Dini (Optimal)',
            explanation:
              'Pass ke-' + passNum + ' selesai tanpa satu pun pertukaran (swapped = false)! ' +
              'Artinya seluruh data sudah terurut sempurna, sehingga algoritma langsung berhenti lebih cepat.'
          });
          break;
        }

        // Mark newly locked element in Sorted Portion
        const lockedIdx = n - passNum;
        const lockedVal = working[lockedIdx].value;
        sortedIndices = this.buildSortedIndices(n, passNum);

        const passOrdinal = passNum === 1 ? 'pertama' : 'ke-' + passNum;
        const extraMsg = passNum < n - 1
          ? ' Bagian tersebut (hijau) tidak perlu dibandingkan kembali pada pass berikutnya.'
          : ' Seluruh elemen kini telah menempati posisi akhirnya.';

        steps.push({
          stepIndex: steps.length,
          type: 'pass_complete',
          array: working.slice(),
          pass: passNum,
          totalPasses: totalPasses,
          compareIndices: [],
          swapIndices: [],
          sortedIndices: sortedIndices.slice(),
          comparisons: totalComparisons,
          swaps: totalSwaps,
          passComparisonNum: maxJ,
          passComparisonMax: maxJ,
          currentPairText: 'Pass ' + passNum + ' selesai',
          statusText: 'Pass ' + passNum + ' Selesai',
          explanation:
            'Pass ' + passOrdinal + ' selesai. Angka ' + extremeWord + ' pada bagian belum terurut, yaitu ' +
            lockedVal + ', sudah berada di posisi tetapnya (indeks ' + lockedIdx + ').' + extraMsg
        });
      }

      // Final completed state
      sortedIndices = this.buildSortedIndices(n, n - 1);
      steps.push({
        stepIndex: steps.length,
        type: 'done',
        array: working.slice(),
        pass: stoppedEarly ? steps[steps.length - 1].pass : totalPasses,
        totalPasses: totalPasses,
        compareIndices: [],
        swapIndices: [],
        sortedIndices: sortedIndices,
        comparisons: totalComparisons,
        swaps: totalSwaps,
        passComparisonNum: 0,
        passComparisonMax: 0,
        currentPairText: 'Semua elemen terurut',
        statusText: 'Selesai Terurut!',
        explanation:
          'Algoritma Bubble Sort selesai! Susunan akhir data secara ' + dirLabel + ': ' +
          this.formatValues(working) + '. Total perbandingan (comparison): ' + totalComparisons +
          ', total pertukaran (swap): ' + totalSwaps + '.'
      });

      return steps;
    }
  };

  /* =========================================================
     2. REGISTRY TO CLEAN UP TIMERS ON ROUTE CHANGE
     ========================================================= */
  const activeSimulators = new Set();

  const SimulatorRegistry = {
    register: function (instance) {
      activeSimulators.add(instance);
    },
    unregister: function (instance) {
      activeSimulators.delete(instance);
    },
    stopAll: function () {
      activeSimulators.forEach(function (sim) {
        if (sim && typeof sim.pause === 'function') {
          sim.pause();
        }
      });
      activeSimulators.clear();
    }
  };

  /* =========================================================
     3. REUSABLE INTERACTIVE SIMULATOR UI COMPONENT
     ========================================================= */
  function BubbleSortSimulator(containerEl, config) {
    this.container = containerEl;
    this.config = Object.assign({
      initialData: [7, 3, 5, 2],
      direction: 'asc',
      allowModeSwitch: true,
      allowCustomInput: true,
      allowEarlyStopToggle: false,
      useEarlyStop: false,
      showHistoryLog: true,
      presets: [
        { label: 'Default Modul [7, 3, 5, 2]', data: [7, 3, 5, 2] },
        { label: 'LKPD [14, 9, 21, 6, 18]', data: [14, 9, 21, 6, 18] },
        { label: 'Terbalik [9, 7, 5, 3, 1]', data: [9, 7, 5, 3, 1] },
        { label: 'Hampir Urut [2, 3, 5, 4, 7]', data: [2, 3, 5, 4, 7] }
      ],
      onDirectionChange: null
    }, config || {});

    this.data = this.config.initialData.slice();
    this.direction = this.config.direction;
    this.useEarlyStop = this.config.useEarlyStop;
    this.steps = [];
    this.currentStep = 0;
    this.isPlaying = false;
    this.stopAtNextPass = false;
    this.timerId = null;
    this.speedLevel = 2; // 1: lambat (1350ms), 2: normal (850ms), 3: cepat (460ms), 4: sangat cepat (220ms)
    this.barElementsByUid = {};

    SimulatorRegistry.register(this);
    this.buildShell();
    this.loadData(this.data, true);
  }

  BubbleSortSimulator.prototype.getDelayMs = function () {
    const map = { 1: 1400, 2: 850, 3: 480, 4: 220 };
    return map[this.speedLevel] || 850;
  };

  BubbleSortSimulator.prototype.getSpeedLabel = function () {
    const map = { 1: 'Lambat (0.5×)', 2: 'Normal (1×)', 3: 'Cepat (2×)', 4: 'Sangat Cepat (3×)' };
    return map[this.speedLevel] || 'Normal (1×)';
  };

  BubbleSortSimulator.prototype.buildShell = function () {
    const cfg = this.config;
    const modeSwitchHtml = cfg.allowModeSwitch
      ? '<div class="sim-mode-toggle" role="group" aria-label="Pilih arah pengurutan">' +
          '<button type="button" class="sim-mode-btn ' + (this.direction === 'asc' ? 'active' : '') + '" data-sim-dir="asc">↑ Ascending (Kecil → Besar)</button>' +
          '<button type="button" class="sim-mode-btn ' + (this.direction === 'desc' ? 'active' : '') + '" data-sim-dir="desc">↓ Descending (Besar → Kecil)</button>' +
        '</div>'
      : '<span class="badge badge-blue">' + (this.direction === 'desc' ? '↓ Mode Descending' : '↑ Mode Ascending') + '</span>';

    const presetsHtml = cfg.presets && cfg.presets.length
      ? '<div class="preset-row">' +
          '<span class="preset-label">Contoh Cepat:</span>' +
          cfg.presets.map(function (p, idx) {
            return '<button type="button" class="btn btn-soft btn-sm" data-sim-preset="' + idx + '">' + BubbleLearn.escapeHtml(p.label) + '</button>';
          }).join('') +
        '</div>'
      : '';

    const customInputId = 'sim-custom-input-' + Math.random().toString(36).slice(2, 8);
    const customInputHtml = cfg.allowCustomInput
      ? '<div class="control-field">' +
          '<label for="' + customInputId + '">Input Data Kustom (3–10 angka, pisahkan koma)</label>' +
          '<div class="custom-input-row">' +
            '<input type="text" id="' + customInputId + '" class="text-input sim-custom-input" placeholder="Contoh: 14, 9, 21, 6, 18" value="' + this.data.join(', ') + '" />' +
            '<button type="button" class="btn btn-secondary sim-apply-btn">Terapkan</button>' +
          '</div>' +
          '<div class="custom-input-error hidden"></div>' +
        '</div>'
      : '';

    const earlyStopHtml = cfg.allowEarlyStopToggle
      ? '<label style="display:inline-flex;align-items:center;gap:8px;font-size:0.88rem;font-weight:700;cursor:pointer;">' +
          '<input type="checkbox" class="sim-early-toggle" ' + (this.useEarlyStop ? 'checked' : '') + ' />' +
          '<span>Aktifkan Optimasi Flag <code>swapped</code></span>' +
        '</label>'
      : '';

    const historyHtml = cfg.showHistoryLog
      ? '<div class="sim-log-card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
            '<h4 style="font-size:0.96rem;font-weight:800;">📋 Riwayat Langkah Simulasi</h4>' +
            '<span class="badge badge-neutral sim-step-counter">Langkah 0 / 0</span>' +
          '</div>' +
          '<div class="sim-log-list"></div>' +
        '</div>'
      : '';

    this.container.innerHTML =
      '<div class="sim-shell">' +
        '<!-- Consistent 4-Color Semantic Legend -->' +
        '<div class="sim-legend" aria-label="Legenda warna balok">' +
          '<span class="legend-item"><span class="legend-swatch swatch-normal"></span> Biru: Normal (Unsorted)</span>' +
          '<span class="legend-item"><span class="legend-swatch swatch-compare"></span> Kuning: Sedang Dibandingkan</span>' +
          '<span class="legend-item"><span class="legend-swatch swatch-swap"></span> Merah: Ditukar (Swap)</span>' +
          '<span class="legend-item"><span class="legend-swatch swatch-sorted"></span> Hijau: Sudah Terurut (Sorted)</span>' +
        '</div>' +

        '<!-- Visualization Stage Card -->' +
        '<div class="sim-stage-card">' +
          '<div class="sim-stage-topbar">' +
            modeSwitchHtml +
            '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">' +
              earlyStopHtml +
              '<span class="sim-status-badge">Siap Dimulai</span>' +
            '</div>' +
          '</div>' +

          '<div class="sim-bars-canvas" aria-live="off">' +
            '<div class="sim-bars-track"></div>' +
          '</div>' +

          '<div class="sim-zone-bar">' +
            '<span class="zone-pill" style="color:var(--sim-normal-dark);">🔵 Unsorted Portion: <code class="sim-unsorted-text">[]</code></span>' +
            '<span class="zone-pill" style="color:var(--sim-sorted-dark);">🟢 Sorted Portion: <code class="sim-sorted-text">[]</code></span>' +
          '</div>' +

          '<div class="sim-explanation-panel">' +
            '<div class="sim-exp-label">Penjelasan Langkah Algoritma</div>' +
            '<p class="sim-exp-text"></p>' +
          '</div>' +
        '</div>' +

        '<!-- Controls Deck -->' +
        '<div class="sim-controls-card">' +
          '<div class="sim-btn-row">' +
            '<button type="button" class="btn btn-primary sim-play-btn">▶ Play</button>' +
            '<button type="button" class="btn btn-warning sim-pause-btn hidden">⏸ Pause</button>' +
            '<button type="button" class="btn btn-secondary sim-back-btn" title="Mundur satu langkah">◀ Mundur</button>' +
            '<button type="button" class="btn btn-secondary sim-step-btn" title="Jalankan satu langkah">Step ⏭</button>' +
            '<button type="button" class="btn btn-soft sim-nextpass-btn" title="Selesaikan satu pass penuh">Next Pass ⏩</button>' +
            '<button type="button" class="btn btn-secondary sim-reset-btn" title="Kembalikan data ke kondisi awal">↺ Reset</button>' +
            '<button type="button" class="btn btn-secondary sim-shuffle-btn" title="Buat urutan angka acak">🔀 Shuffle</button>' +
          '</div>' +

          presetsHtml +

          '<div class="sim-sub-controls">' +
            '<div class="control-field">' +
              '<label><span>Kecepatan Animasi</span><strong class="sim-speed-label">' + this.getSpeedLabel() + '</strong></label>' +
              '<input type="range" min="1" max="4" step="1" value="' + this.speedLevel + '" class="speed-slider sim-speed-slider" />' +
            '</div>' +
            customInputHtml +
          '</div>' +
        '</div>' +

        '<!-- Real-Time Telemetry Info -->' +
        '<div class="sim-telemetry-grid">' +
          '<div class="telemetry-box">' +
            '<div class="telemetry-label">Pass Saat Ini</div>' +
            '<div class="telemetry-value sim-tel-pass">0 / 0</div>' +
          '</div>' +
          '<div class="telemetry-box">' +
            '<div class="telemetry-label">Perbandingan Saat Ini</div>' +
            '<div class="telemetry-value sim-tel-pair" style="font-size:0.98rem;">-</div>' +
          '</div>' +
          '<div class="telemetry-box">' +
            '<div class="telemetry-label">Status Algoritma</div>' +
            '<div class="telemetry-value sim-tel-status" style="font-size:0.98rem;">Siap</div>' +
          '</div>' +
          '<div class="telemetry-box">' +
            '<div class="telemetry-label">Total Comparison</div>' +
            '<div class="telemetry-value sim-tel-comp">0</div>' +
          '</div>' +
          '<div class="telemetry-box">' +
            '<div class="telemetry-label">Total Swap</div>' +
            '<div class="telemetry-value sim-tel-swap">0</div>' +
          '</div>' +
          '<div class="telemetry-box">' +
            '<div class="telemetry-label">Susunan Data Kini</div>' +
            '<div class="telemetry-value sim-tel-array" style="font-size:0.95rem;">[]</div>' +
          '</div>' +
        '</div>' +

        historyHtml +
      '</div>';

    this.bindEvents();
  };

  BubbleSortSimulator.prototype.bindEvents = function () {
    const self = this;
    const root = this.container;

    const playBtn = root.querySelector('.sim-play-btn');
    const pauseBtn = root.querySelector('.sim-pause-btn');
    const backBtn = root.querySelector('.sim-back-btn');
    const stepBtn = root.querySelector('.sim-step-btn');
    const nextPassBtn = root.querySelector('.sim-nextpass-btn');
    const resetBtn = root.querySelector('.sim-reset-btn');
    const shuffleBtn = root.querySelector('.sim-shuffle-btn');
    const speedSlider = root.querySelector('.sim-speed-slider');
    const applyBtn = root.querySelector('.sim-apply-btn');
    const customInput = root.querySelector('.sim-custom-input');
    const earlyToggle = root.querySelector('.sim-early-toggle');

    if (playBtn) playBtn.addEventListener('click', function () { self.play(false); });
    if (pauseBtn) pauseBtn.addEventListener('click', function () { self.pause(); });
    if (backBtn) backBtn.addEventListener('click', function () { self.stepBackward(); });
    if (stepBtn) stepBtn.addEventListener('click', function () { self.stepForward(); });
    if (nextPassBtn) nextPassBtn.addEventListener('click', function () { self.runNextPass(); });
    if (resetBtn) resetBtn.addEventListener('click', function () { self.reset(); });

    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', function () {
        const rand = BubbleSortEngine.generateRandomArray(Math.min(7, Math.max(5, self.data.length)));
        self.loadData(rand, false);
        if (customInput) customInput.value = rand.join(', ');
        self.clearInputError();
        BubbleLearn.showToast('Data acak baru dibuat: [' + rand.join(', ') + ']', 'success');
      });
    }

    if (speedSlider) {
      speedSlider.addEventListener('input', function () {
        self.speedLevel = parseInt(speedSlider.value, 10) || 2;
        const lbl = root.querySelector('.sim-speed-label');
        if (lbl) lbl.textContent = self.getSpeedLabel();
      });
    }

    function applyCustom() {
      if (!customInput) return;
      const res = BubbleSortEngine.parseAndValidateInput(customInput.value);
      if (!res.ok) {
        self.showInputError(res.error);
        return;
      }
      self.clearInputError();
      self.loadData(res.data, false);
      BubbleLearn.showToast('Data kustom diterapkan: [' + res.data.join(', ') + ']', 'success');
    }

    if (applyBtn) applyBtn.addEventListener('click', applyCustom);
    if (customInput) {
      customInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyCustom();
        }
      });
    }

    if (earlyToggle) {
      earlyToggle.addEventListener('change', function () {
        self.useEarlyStop = earlyToggle.checked;
        self.loadData(self.data, false);
      });
    }

    root.querySelectorAll('[data-sim-dir]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextDir = btn.getAttribute('data-sim-dir');
        if (nextDir === self.direction) return;
        self.setDirection(nextDir);
      });
    });

    root.querySelectorAll('[data-sim-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = parseInt(btn.getAttribute('data-sim-preset'), 10);
        const preset = self.config.presets[idx];
        if (!preset) return;
        self.loadData(preset.data.slice(), false);
        if (customInput) customInput.value = preset.data.join(', ');
        self.clearInputError();
      });
    });
  };

  BubbleSortSimulator.prototype.showInputError = function (msg) {
    const errEl = this.container.querySelector('.custom-input-error');
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    }
  };

  BubbleSortSimulator.prototype.clearInputError = function () {
    const errEl = this.container.querySelector('.custom-input-error');
    if (errEl) {
      errEl.textContent = '';
      errEl.classList.add('hidden');
    }
  };

  BubbleSortSimulator.prototype.setDirection = function (dir) {
    this.direction = dir === 'desc' ? 'desc' : 'asc';
    this.container.querySelectorAll('[data-sim-dir]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-sim-dir') === dir);
    });
    this.loadData(this.data, false);
    if (typeof this.config.onDirectionChange === 'function') {
      this.config.onDirectionChange(this.direction, this.data.slice());
    }
  };

  BubbleSortSimulator.prototype.loadData = function (numbers, silent) {
    this.pause();
    this.data = numbers.slice();
    this.steps = BubbleSortEngine.generateSteps(this.data, {
      direction: this.direction,
      useEarlyStop: this.useEarlyStop
    });
    this.currentStep = 0;
    this.createBarNodes();
    this.renderStep();
    if (!silent) {
      const customInput = this.container.querySelector('.sim-custom-input');
      if (customInput) customInput.value = this.data.join(', ');
    }
  };

  /**
   * Membuat elemen DOM balok berdasarkan UID awal sehingga saat swap terjadi,
   * kita cukup memperbarui posisi `left` agar balok meluncur bertukar tempat!
   */
  BubbleSortSimulator.prototype.createBarNodes = function () {
    const track = this.container.querySelector('.sim-bars-track');
    if (!track) return;
    track.innerHTML = '';
    this.barElementsByUid = {};

    const initialArr = this.steps[0].array;
    const maxVal = Math.max.apply(null, initialArr.map(function (e) { return e.value; })) || 1;
    const minVal = Math.min.apply(null, initialArr.map(function (e) { return e.value; })) || 0;
    const n = initialArr.length;
    const slotWidthPct = 100 / n;

    initialArr.forEach(function (el, idx) {
      const item = document.createElement('div');
      item.className = 'sim-bar-item';
      item.style.width = slotWidthPct + '%';
      item.style.left = (idx * slotWidthPct) + '%';

      // Proportional height between 24% and 90% so small numbers remain readable
      let heightPct;
      if (maxVal === minVal) {
        heightPct = 65;
      } else {
        heightPct = 24 + ((el.value - minVal) / (maxVal - minVal)) * 64;
      }

      item.innerHTML =
        '<div class="sim-bar-pointer"></div>' +
        '<div class="sim-bar-column" style="height:' + heightPct.toFixed(1) + '%;">' +
          '<span class="sim-bar-value">' + el.value + '</span>' +
        '</div>' +
        '<div class="sim-bar-index">[' + idx + ']</div>';

      track.appendChild(item);
      this.barElementsByUid[el.uid] = item;
    }, this);
  };

  BubbleSortSimulator.prototype.renderStep = function () {
    const step = this.steps[this.currentStep];
    if (!step) return;
    const root = this.container;
    const n = step.array.length;
    const slotWidthPct = 100 / n;

    // Update each physical bar's position & semantic state
    step.array.forEach(function (el, idx) {
      const domEl = this.barElementsByUid[el.uid];
      if (!domEl) return;

      domEl.style.left = (idx * slotWidthPct) + '%';
      domEl.classList.remove('state-compare', 'state-swap', 'state-sorted');

      const pointer = domEl.querySelector('.sim-bar-pointer');
      const idxLabel = domEl.querySelector('.sim-bar-index');
      if (idxLabel) idxLabel.textContent = '[' + idx + ']';

      if (step.swapIndices.indexOf(idx) !== -1) {
        domEl.classList.add('state-swap');
        if (pointer) pointer.textContent = '⇄ Tukar';
      } else if (step.compareIndices.indexOf(idx) !== -1) {
        domEl.classList.add('state-compare');
        if (pointer) pointer.textContent = idx === step.compareIndices[0] ? '▼ Kiri' : '▼ Kanan';
      } else if (step.sortedIndices.indexOf(idx) !== -1) {
        domEl.classList.add('state-sorted');
        if (pointer) pointer.textContent = '✓';
      } else {
        if (pointer) pointer.textContent = '';
      }
    }, this);

    // Update sorted / unsorted text
    const unsortedVals = [];
    const sortedVals = [];
    step.array.forEach(function (el, idx) {
      if (step.sortedIndices.indexOf(idx) !== -1) {
        sortedVals.push(el.value);
      } else {
        unsortedVals.push(el.value);
      }
    });

    const unsortedEl = root.querySelector('.sim-unsorted-text');
    const sortedEl = root.querySelector('.sim-sorted-text');
    if (unsortedEl) unsortedEl.textContent = unsortedVals.length ? '[' + unsortedVals.join(', ') + ']' : 'Kosong (Semua terurut)';
    if (sortedEl) sortedEl.textContent = sortedVals.length ? '[' + sortedVals.join(', ') + ']' : 'Belum ada';

    // Update status badge
    const statusBadge = root.querySelector('.sim-status-badge');
    if (statusBadge) {
      statusBadge.textContent = step.statusText;
      statusBadge.className = 'sim-status-badge';
      if (step.type === 'compare' || step.type === 'keep') statusBadge.classList.add('status-compare');
      if (step.type === 'swap') statusBadge.classList.add('status-swap');
      if (step.type === 'pass_complete' || step.type === 'done' || step.type === 'early_stop') {
        statusBadge.classList.add('status-sorted');
      }
    }

    // Update explanation panel
    const expPanel = root.querySelector('.sim-explanation-panel');
    const expText = root.querySelector('.sim-exp-text');
    if (expPanel) {
      expPanel.className = 'sim-explanation-panel type-' + step.type;
    }
    if (expText) {
      expText.textContent = step.explanation;
    }

    // Update telemetry boxes
    const telPass = root.querySelector('.sim-tel-pass');
    const telPair = root.querySelector('.sim-tel-pair');
    const telStatus = root.querySelector('.sim-tel-status');
    const telComp = root.querySelector('.sim-tel-comp');
    const telSwap = root.querySelector('.sim-tel-swap');
    const telArr = root.querySelector('.sim-tel-array');

    if (telPass) telPass.textContent = step.pass + ' / ' + step.totalPasses;
    if (telPair) telPair.textContent = step.currentPairText;
    if (telStatus) telStatus.textContent = step.statusText;
    if (telComp) telComp.textContent = String(step.comparisons);
    if (telSwap) telSwap.textContent = String(step.swaps);
    if (telArr) telArr.textContent = BubbleSortEngine.formatValues(step.array);

    // Update step counter & history log
    const counterEl = root.querySelector('.sim-step-counter');
    if (counterEl) {
      counterEl.textContent = 'Langkah ' + this.currentStep + ' / ' + (this.steps.length - 1);
    }

    const logList = root.querySelector('.sim-log-list');
    if (logList) {
      if (this.currentStep === 0) {
        logList.innerHTML = '<div class="sim-log-entry">Simulasi siap dimulai. Riwayat setiap perbandingan dan pertukaran akan tercatat di sini.</div>';
      } else {
        const recent = this.steps.slice(1, this.currentStep + 1).reverse();
        logList.innerHTML = recent.map(function (s) {
          let cls = 'sim-log-entry';
          if (s.type === 'swap') cls += ' log-swap';
          else if (s.type === 'compare' || s.type === 'keep') cls += ' log-compare';
          else if (s.type === 'pass_complete' || s.type === 'done' || s.type === 'early_stop') cls += ' log-pass';
          return '<div class="' + cls + '"><strong>#' + s.stepIndex + ' (Pass ' + s.pass + '):</strong> ' + BubbleLearn.escapeHtml(s.explanation) + '</div>';
        }).join('');
      }
    }

    // Sync button states
    this.syncControls();
  };

  BubbleSortSimulator.prototype.syncControls = function () {
    const root = this.container;
    const playBtn = root.querySelector('.sim-play-btn');
    const pauseBtn = root.querySelector('.sim-pause-btn');
    const backBtn = root.querySelector('.sim-back-btn');
    const stepBtn = root.querySelector('.sim-step-btn');
    const nextPassBtn = root.querySelector('.sim-nextpass-btn');

    const atStart = this.currentStep === 0;
    const atEnd = this.currentStep >= this.steps.length - 1;

    if (playBtn) {
      playBtn.classList.toggle('hidden', this.isPlaying);
      playBtn.textContent = atEnd ? '▶ Putar Ulang' : '▶ Play';
    }
    if (pauseBtn) {
      pauseBtn.classList.toggle('hidden', !this.isPlaying);
    }
    if (backBtn) backBtn.disabled = atStart || this.isPlaying;
    if (stepBtn) stepBtn.disabled = atEnd || this.isPlaying;
    if (nextPassBtn) nextPassBtn.disabled = atEnd;
  };

  BubbleSortSimulator.prototype.play = function (stopAtPass) {
    const self = this;
    if (this.currentStep >= this.steps.length - 1) {
      this.currentStep = 0;
      this.renderStep();
    }

    this.stopAtNextPass = Boolean(stopAtPass);
    this.isPlaying = true;
    this.syncControls();

    function tick() {
      if (!self.isPlaying) return;
      if (self.currentStep < self.steps.length - 1) {
        self.currentStep += 1;
        self.renderStep();
        const cur = self.steps[self.currentStep];

        if (self.currentStep >= self.steps.length - 1) {
          self.pause();
          return;
        }
        if (self.stopAtNextPass && (cur.type === 'pass_complete' || cur.type === 'early_stop' || cur.type === 'done')) {
          self.pause();
          return;
        }
        self.timerId = setTimeout(tick, self.stopAtNextPass ? Math.min(self.getDelayMs(), 520) : self.getDelayMs());
      } else {
        self.pause();
      }
    }

    clearTimeout(this.timerId);
    this.timerId = setTimeout(tick, this.stopAtNextPass ? 220 : 280);
  };

  BubbleSortSimulator.prototype.pause = function () {
    this.isPlaying = false;
    this.stopAtNextPass = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.syncControls();
  };

  BubbleSortSimulator.prototype.stepForward = function () {
    this.pause();
    if (this.currentStep < this.steps.length - 1) {
      this.currentStep += 1;
      this.renderStep();
    }
  };

  BubbleSortSimulator.prototype.stepBackward = function () {
    this.pause();
    if (this.currentStep > 0) {
      this.currentStep -= 1;
      this.renderStep();
    }
  };

  BubbleSortSimulator.prototype.runNextPass = function () {
    if (this.currentStep >= this.steps.length - 1) return;
    if (this.isPlaying) this.pause();
    this.play(true);
  };

  BubbleSortSimulator.prototype.reset = function () {
    this.pause();
    this.currentStep = 0;
    this.renderStep();
  };

  BubbleLearn.BubbleSortEngine = BubbleSortEngine;
  BubbleLearn.BubbleSortSimulator = BubbleSortSimulator;
  BubbleLearn.SimulatorRegistry = SimulatorRegistry;
})(window);
