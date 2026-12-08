/* =========================================================
   challenges.js — Modul 10: Interactive Practice Challenges
   Hands-on "Be the Algorithm" Swap Decisions, Pass-1 Builder,
   Swap Counter Lab, & Student Reflection (from Modul Ajar)
   ========================================================= */

(function (global) {
  'use strict';

  const BubbleLearn = (global.BubbleLearn = global.BubbleLearn || {});

  const CHALLENGES = [
    {
      id: 'ch-1',
      number: 1,
      type: 'interactive_sort',
      title: 'Urutkan [14, 9, 21, 6, 18] (Ascending)',
      badge: 'LKPD Modul • Ascending',
      data: [14, 9, 21, 6, 18],
      direction: 'asc',
      desc: 'Kamu berperan sebagai Algoritma Bubble Sort! Tentukan apakah setiap pasangan yang disorot kuning perlu ditukar atau dipertahankan hingga seluruh deretan terurut ascending.'
    },
    {
      id: 'ch-2',
      number: 2,
      type: 'interactive_sort',
      title: 'Urutkan [80, 65, 90, 75] (Ascending)',
      badge: 'Latihan Modul • Ascending',
      data: [80, 65, 90, 75],
      direction: 'asc',
      desc: 'Susun daftar nilai ujian ini dari terkecil ke terbesar dengan memutuskan setiap comparison secara tepat.'
    },
    {
      id: 'ch-3',
      number: 3,
      type: 'interactive_sort',
      title: 'Urutkan [12, 45, 23, 67, 10] (Descending)',
      badge: 'Mode Balik • Descending',
      data: [12, 45, 23, 67, 10],
      direction: 'desc',
      desc: 'Hati-hati! Mode ini DESCENDING (terbesar ke terkecil). Tukar hanya jika elemen kiri LEBIH KECIL dari elemen kanan!'
    },
    {
      id: 'ch-4',
      number: 4,
      type: 'pass1_builder',
      title: 'Tentukan Hasil Setelah Pass Pertama',
      badge: 'Prediksi Pass 1',
      cases: [
        {
          label: 'Kasus A (Data LKPD)',
          initial: [14, 9, 21, 6, 18],
          direction: 'asc',
          expected: [9, 14, 6, 18, 21],
          trace: '(14,9)→tukar [9,14,21,6,18] → (14,21)→tetap → (21,6)→tukar [9,14,6,21,18] → (21,18)→tukar [9,14,6,18,21]'
        },
        {
          label: 'Kasus B (Data Post-Test)',
          initial: [35, 19, 64, 28, 50],
          direction: 'asc',
          expected: [19, 35, 28, 50, 64],
          trace: '(35,19)→tukar [19,35,64,28,50] → (35,64)→tetap → (64,28)→tukar [19,35,28,64,50] → (64,50)→tukar [19,35,28,50,64]'
        }
      ],
      desc: 'Susun urutan angka yang tepat setelah Pass ke-1 Bubble Sort ascending selesai dijalankan!'
    },
    {
      id: 'ch-5',
      number: 5,
      type: 'swap_counter',
      title: 'Hitung Jumlah Pertukaran (Swap)',
      badge: 'Analisis Swap',
      cases: [
        { label: 'Kasus 1 (Default Modul)', data: [7, 3, 5, 2], direction: 'asc' },
        { label: 'Kasus 2 (Pre-Test)', data: [80, 65, 90, 75], direction: 'asc' },
        { label: 'Kasus 3 (Terbalik / Worst Case)', data: [5, 4, 3, 2], direction: 'asc' }
      ],
      desc: 'Hitung berapa kali operasi SWAP terjadi hingga data terurut ascending sempurna, lalu verifikasi dengan jejak algoritma!'
    },
    {
      id: 'ch-6',
      number: 6,
      type: 'interactive_sort',
      title: 'Pengayaan: 6 Angka Acak [24, 11, 35, 8, 19, 15]',
      badge: 'Pengayaan Modul • 6 Elemen',
      data: [24, 11, 35, 8, 19, 15],
      direction: 'asc',
      desc: 'Tantangan pengayaan sesuai Modul Ajar untuk peserta didik berprestasi: urutkan 6 angka acak secara ascending dengan akurasi tinggi!'
    }
  ];

  function renderModule10(container) {
    const store = BubbleLearn.ProgressStore;
    let activeChallengeId = 'ch-1';

    const objectives = [
      'Menerapkan aturan comparison dan swap Bubble Sort secara langsung pada mode ascending maupun descending.',
      'Memprediksi susunan data setelah Pass ke-1 dan menghitung jumlah pertukaran (<em>swap</em>) secara akurat.',
      'Merefleksikan pengalaman belajar algoritma Bubble Sort secara mandiri.'
    ];

    const bodyHtml =
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">🏆</span> Pilih Tantangan Praktik</h2>' +
        '<p>Selesaikan minimal 3 tantangan untuk menandai Modul 10 selesai — atau taklukkan semua 6 tantangan untuk menjadi Master Bubble Sort!</p>' +
        '<div class="challenge-selector-grid" id="ch-selector-grid"></div>' +
      '</section>' +

      '<section class="lesson-card" id="ch-arena-card"></section>' +

      '<!-- Refleksi Peserta Didik (Sesuai Modul Ajar Halaman 5) -->' +
      '<section class="lesson-card">' +
        '<h2 class="lesson-card-title"><span class="lesson-card-num">💬</span> Refleksi Pembelajaran Mandiri</h2>' +
        '<p>Tuliskan refleksi singkatmu setelah mempelajari seluruh rangkaian materi Bubble Sort. Jawabanmu tersimpan otomatis di browser ini.</p>' +
        '<div id="m10-reflection-form" style="display:flex;flex-direction:column;gap:14px;margin-top:12px;"></div>' +
      '</section>';

    container.innerHTML = BubbleLearn.Lessons.renderModuleShell(
      'module-10',
      'Saatnya mempraktikkan langsung! Jadilah algoritma Bubble Sort, putuskan setiap pertukaran, prediksi hasil pass pertama, dan hitung jumlah swap.',
      objectives,
      bodyHtml,
      null,
      null
    );

    BubbleLearn.Lessons.bindCommonModuleEvents(container, 'module-10', null);

    const selectorGrid = container.querySelector('#ch-selector-grid');
    const arenaCard = container.querySelector('#ch-arena-card');

    function renderSelector() {
      const doneMap = store.getCompletedChallenges();
      selectorGrid.innerHTML = CHALLENGES.map(function (ch) {
        const isDone = Boolean(doneMap[ch.id]);
        const isActive = ch.id === activeChallengeId;
        return (
          '<button type="button" class="challenge-card-btn ' + (isActive ? 'active ' : '') + (isDone ? 'done' : '') + '" data-ch-id="' + ch.id + '">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">' +
              '<span class="badge ' + (isDone ? 'badge-green' : 'badge-blue') + '">' + (isDone ? '✓ Selesai' : 'Tantangan #' + ch.number) + '</span>' +
              '<span style="font-size:0.76rem;font-weight:700;color:var(--text-muted);">' + BubbleLearn.escapeHtml(ch.badge) + '</span>' +
            '</div>' +
            '<div style="font-weight:800;font-size:0.95rem;color:var(--text-primary);margin-top:4px;">' + BubbleLearn.escapeHtml(ch.title) + '</div>' +
            (isDone && doneMap[ch.id].accuracy !== undefined
              ? '<div style="font-size:0.8rem;color:#059669;font-weight:700;">Akurasi terbaik: ' + doneMap[ch.id].accuracy + '%</div>'
              : '') +
          '</button>'
        );
      }).join('');

      selectorGrid.querySelectorAll('[data-ch-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeChallengeId = btn.getAttribute('data-ch-id');
          renderSelector();
          renderActiveChallenge();
        });
      });
    }

    /* ---------------------------------------------------------
       TYPE A: Interactive "You Are The Algorithm" Sort Challenge
       --------------------------------------------------------- */
    function mountInteractiveSort(ch) {
      let arr = ch.data.slice();
      const n = arr.length;
      let i = 0; // pass index (0..n-2)
      let j = 0; // pair index (0..n-i-2)
      let totalDecisions = 0;
      let correctDecisions = 0;
      let swapsMade = 0;
      let animatingSwapPair = [];
      let swapAnimTimer = null;
      let feedbackHtml = '<div class="callout callout-info" style="margin:0;">Perhatikan dua balok berwarna <strong>kuning</strong>! Tentukan apakah keduanya perlu <strong>Ditukar (Swap)</strong> atau <strong>Dipertahankan</strong>.</div>';
      let isFinished = false;

      function clearSwapTimer() {
        if (swapAnimTimer) {
          clearTimeout(swapAnimTimer);
          swapAnimTimer = null;
        }
      }
      BubbleLearn.SimulatorRegistry.register({ pause: clearSwapTimer });

      function getSortedIndices() {
        if (isFinished) return arr.map(function (_, idx) { return idx; });
        const list = [];
        for (let k = n - i; k < n; k++) list.push(k);
        return list;
      }

      function renderArena() {
        const sortedIdx = getSortedIndices();
        const maxVal = Math.max.apply(null, arr) || 1;
        const minVal = Math.min.apply(null, arr) || 0;
        const accuracy = totalDecisions > 0 ? Math.round((correctDecisions / totalDecisions) * 100) : 100;
        const isAnimating = animatingSwapPair.length > 0;

        const barsHtml = arr.map(function (val, idx) {
          let cls = 'sim-bar-item';
          let ptr = '';
          if (isFinished || sortedIdx.indexOf(idx) !== -1) {
            cls += ' state-sorted';
            ptr = '✓';
          } else if (animatingSwapPair.indexOf(idx) !== -1) {
            cls += ' state-swap';
            ptr = '⇄ Tukar!';
          } else if (!isAnimating && (idx === j || idx === j + 1)) {
            cls += ' state-compare';
            ptr = idx === j ? '▼ Kiri' : '▼ Kanan';
          }

          const h = maxVal === minVal ? 65 : 26 + ((val - minVal) / (maxVal - minVal)) * 62;
          const slotW = 100 / n;

          return (
            '<div class="' + cls + '" style="width:' + slotW + '%;left:' + (idx * slotW) + '%;">' +
              '<div class="sim-bar-pointer">' + ptr + '</div>' +
              '<div class="sim-bar-column" style="height:' + h.toFixed(1) + '%;"><span class="sim-bar-value">' + val + '</span></div>' +
              '<div class="sim-bar-index">[' + idx + ']</div>' +
            '</div>'
          );
        }).join('');

        arenaCard.innerHTML =
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;margin-bottom:12px;">' +
            '<div>' +
              '<span class="badge ' + (ch.direction === 'desc' ? 'badge-purple' : 'badge-blue') + '" style="margin-bottom:6px;">' +
                (ch.direction === 'desc' ? '↓ Mode Descending (Tukar jika Kiri < Kanan)' : '↑ Mode Ascending (Tukar jika Kiri > Kanan)') +
              '</span>' +
              '<h3 style="font-size:1.2rem;">' + BubbleLearn.escapeHtml(ch.title) + '</h3>' +
              '<p style="margin:4px 0 0;font-size:0.92rem;">' + BubbleLearn.escapeHtml(ch.desc) + '</p>' +
            '</div>' +
            '<button type="button" class="btn btn-secondary btn-sm" id="ch-reset-btn">↺ Ulangi Tantangan</button>' +
          '</div>' +

          '<div class="sim-telemetry-grid" style="margin-bottom:14px;">' +
            '<div class="telemetry-box"><div class="telemetry-label">Pass Aktif</div><div class="telemetry-value">' + (isFinished ? (n - 1) : (i + 1)) + ' / ' + (n - 1) + '</div></div>' +
            '<div class="telemetry-box"><div class="telemetry-label">Total Swap</div><div class="telemetry-value">' + swapsMade + '</div></div>' +
            '<div class="telemetry-box"><div class="telemetry-label">Akurasi Keputusan</div><div class="telemetry-value" style="color:var(--sim-sorted-dark);">' + accuracy + '%</div></div>' +
          '</div>' +

          '<div class="sim-bars-canvas" style="height:240px;">' +
            '<div class="sim-bars-track">' + barsHtml + '</div>' +
          '</div>' +

          (!isFinished
            ? '<div style="text-align:center;margin-top:16px;">' +
                '<p style="font-size:1.02rem;font-weight:700;margin-bottom:10px;">' +
                  (isAnimating
                    ? 'Menukar posisi pasangan...'
                    : 'Bandingkan <code>' + arr[j] + '</code> (kiri) dan <code>' + arr[j + 1] + '</code> (kanan) — apa keputusanmu?') +
                '</p>' +
                '<div class="decision-btn-group">' +
                  '<button type="button" class="btn btn-danger btn-lg" id="ch-btn-swap" ' + (isAnimating ? 'disabled' : '') + '>⇄ Tukar (Swap)</button>' +
                  '<button type="button" class="btn btn-primary btn-lg" id="ch-btn-keep" ' + (isAnimating ? 'disabled' : '') + '>✋ Pertahankan (Tidak Tukar)</button>' +
                '</div>' +
              '</div>'
            : '<div class="callout callout-success" style="text-align:center;margin-top:16px;">' +
                '<h3 style="color:#065f46;margin-bottom:6px;">🎉 Tantangan Selesai!</h3>' +
                '<p style="margin-bottom:10px;">Susunan akhir: <strong><code>[' + arr.join(', ') + ']</code></strong> | Total Swap: <strong>' + swapsMade + '</strong> | Akurasi: <strong>' + accuracy + '%</strong></p>' +
              '</div>') +

          '<div style="margin-top:14px;">' + feedbackHtml + '</div>';

        arenaCard.querySelector('#ch-reset-btn').addEventListener('click', function () {
          clearSwapTimer();
          mountInteractiveSort(ch);
        });

        function advancePointer() {
          j += 1;
          if (j >= n - i - 1) {
            const completedPass = i + 1;
            const lockedVal = arr[n - completedPass];
            i += 1;
            j = 0;

            if (i >= n - 1) {
              isFinished = true;
              const finalAcc = Math.round((correctDecisions / totalDecisions) * 100);
              store.markChallengeComplete(ch.id, { accuracy: finalAcc });
              renderSelector();
              BubbleLearn.showToast('Tantangan #' + ch.number + ' selesai! Akurasi ' + finalAcc + '% 🏆', 'success');
            } else {
              feedbackHtml += '<div class="callout callout-success" style="margin:10px 0 0;">🎯 <strong>Pass ke-' + completedPass + ' selesai!</strong> Nilai <strong>' + lockedVal + '</strong> telah terkunci di Sorted Portion (hijau). Lanjut ke Pass ke-' + (completedPass + 1) + '!</div>';
            }
          }
          renderArena();
        }

        function handleDecision(choice) {
          if (animatingSwapPair.length > 0 || isFinished) return;
          const left = arr[j];
          const right = arr[j + 1];
          const needSwap = BubbleLearn.BubbleSortEngine.shouldSwap(left, right, ch.direction);
          const expected = needSwap ? 'swap' : 'keep';
          totalDecisions += 1;

          if (choice === expected) {
            correctDecisions += 1;
            if (needSwap) {
              arr[j] = right;
              arr[j + 1] = left;
              swapsMade += 1;
              animatingSwapPair = [j, j + 1];
              feedbackHtml = '<div class="feedback-box correct" style="margin:0;">✅ <strong>Tepat!</strong> Karena <code>' + left + (ch.direction === 'asc' ? ' &gt; ' : ' &lt; ') + right + '</code>, posisi ditukar menjadi <code>[' + arr.join(', ') + ']</code>.</div>';
              renderArena();
              clearSwapTimer();
              swapAnimTimer = setTimeout(function () {
                animatingSwapPair = [];
                advancePointer();
              }, 460);
            } else {
              feedbackHtml = '<div class="feedback-box correct" style="margin:0;">✅ <strong>Tepat!</strong> Karena <code>' + left + (ch.direction === 'asc' ? ' ≤ ' : ' ≥ ') + right + '</code>, urutan sudah sesuai sehingga posisi dipertahankan.</div>';
              advancePointer();
            }
          } else {
            const ruleHint = ch.direction === 'asc'
              ? 'Pada mode <strong>ascending</strong>, tukar hanya jika elemen kiri &gt; elemen kanan.'
              : 'Pada mode <strong>descending</strong>, tukar hanya jika elemen kiri &lt; elemen kanan.';
            feedbackHtml = '<div class="feedback-box wrong" style="margin:0;">❌ <strong>Belum tepat!</strong> Bandingkan <code>' + left + '</code> dan <code>' + right + '</code>. ' + ruleHint + ' Coba pilih lagi!</div>';
            renderArena();
          }
        }

        const btnSwap = arenaCard.querySelector('#ch-btn-swap');
        const btnKeep = arenaCard.querySelector('#ch-btn-keep');
        if (btnSwap) btnSwap.addEventListener('click', function () { handleDecision('swap'); });
        if (btnKeep) btnKeep.addEventListener('click', function () { handleDecision('keep'); });
      }

      renderArena();
    }

    /* ---------------------------------------------------------
       TYPE B: Pass-1 Result Builder Challenge
       --------------------------------------------------------- */
    function mountPass1Builder(ch) {
      let caseIdx = 0;
      let picked = [];
      let solvedCases = {};

      function renderBuilder() {
        const c = ch.cases[caseIdx];
        const remaining = c.initial.filter(function (v, idx) {
          return !picked.some(function (p) { return p.origIdx === idx; });
        });

        arenaCard.innerHTML =
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
            '<div>' +
              '<span class="badge badge-blue">Prediksi Pass ke-1 (Ascending)</span>' +
              '<h3 style="font-size:1.2rem;margin-top:6px;">' + BubbleLearn.escapeHtml(ch.title) + '</h3>' +
              '<p style="margin:4px 0 0;font-size:0.92rem;">' + BubbleLearn.escapeHtml(ch.desc) + '</p>' +
            '</div>' +
            '<div style="display:flex;gap:8px;">' +
              ch.cases.map(function (item, idx) {
                return '<button type="button" class="btn ' + (idx === caseIdx ? 'btn-primary' : 'btn-secondary') + ' btn-sm" data-p1-case="' + idx + '">' +
                  (solvedCases[idx] ? '✓ ' : '') + item.label +
                '</button>';
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="interactive-widget">' +
            '<div style="margin-bottom:14px;">' +
              '<strong>Data Awal:</strong>' +
              '<div class="array-chips" style="margin-left:10px;">' +
                c.initial.map(function (v) { return '<span class="array-chip">' + v + '</span>'; }).join('') +
              '</div>' +
            '</div>' +

            '<p style="font-size:0.92rem;font-weight:700;margin-bottom:8px;">1. Klik kartu angka di bawah ini sesuai urutan hasil tepat setelah Pass 1 selesai:</p>' +
            '<div class="array-chips" id="p1-pool" style="margin-bottom:16px;">' +
              c.initial.map(function (v, idx) {
                const used = picked.some(function (p) { return p.origIdx === idx; });
                return '<button type="button" class="btn ' + (used ? 'btn-secondary' : 'btn-soft') + '" data-pick-orig="' + idx + '" ' + (used ? 'disabled ' : '') + 'style="min-width:56px;font-family:var(--font-mono);font-size:1.05rem;' + (used ? 'opacity:0.35;' : '') + '">' + v + '</button>';
              }).join('') +
            '</div>' +

            '<p style="font-size:0.92rem;font-weight:700;margin-bottom:8px;">2. Susunan Jawabanmu (Hasil Pass 1):</p>' +
            '<div class="array-chips" style="min-height:54px;padding:10px;background:#ffffff;border:1.5px dashed var(--border-strong);border-radius:12px;display:flex;align-items:center;">' +
              (picked.length
                ? picked.map(function (p, pos) {
                    const isLast = pos === c.initial.length - 1;
                    return '<span class="array-chip ' + (isLast ? 'sorted' : 'compare') + '">' + p.val + '</span>';
                  }).join('')
                : '<span style="color:var(--text-muted);font-size:0.9rem;">Klik angka di atas satu per satu dari kiri ke kanan...</span>') +
            '</div>' +

            '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">' +
              '<button type="button" class="btn btn-primary" id="p1-check-btn" ' + (picked.length !== c.initial.length ? 'disabled' : '') + '>✓ Periksa Jawaban</button>' +
              '<button type="button" class="btn btn-secondary" id="p1-undo-btn" ' + (!picked.length ? 'disabled' : '') + '>⌫ Hapus Terakhir</button>' +
              '<button type="button" class="btn btn-secondary" id="p1-clear-btn" ' + (!picked.length ? 'disabled' : '') + '>↺ Ulangi Susunan</button>' +
            '</div>' +
            '<div id="p1-feedback" style="margin-top:14px;"></div>' +
          '</div>';

        arenaCard.querySelectorAll('[data-p1-case]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            caseIdx = parseInt(btn.getAttribute('data-p1-case'), 10);
            picked = [];
            renderBuilder();
          });
        });

        arenaCard.querySelectorAll('[data-pick-orig]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const origIdx = parseInt(btn.getAttribute('data-pick-orig'), 10);
            picked.push({ origIdx: origIdx, val: c.initial[origIdx] });
            renderBuilder();
          });
        });

        arenaCard.querySelector('#p1-undo-btn').addEventListener('click', function () {
          picked.pop();
          renderBuilder();
        });

        arenaCard.querySelector('#p1-clear-btn').addEventListener('click', function () {
          picked = [];
          renderBuilder();
        });

        arenaCard.querySelector('#p1-check-btn').addEventListener('click', function () {
          const userArr = picked.map(function (p) { return p.val; });
          const isOk = userArr.every(function (v, idx) { return v === c.expected[idx]; });
          const fb = arenaCard.querySelector('#p1-feedback');

          if (isOk) {
            solvedCases[caseIdx] = true;
            fb.innerHTML =
              '<div class="feedback-box correct" style="margin:0;">' +
                '✅ <strong>Tepat Sekali!</strong> Hasil Pass 1 adalah <code>[' + c.expected.join(', ') + ']</code>.<br/>' +
                '<small>Jejak: ' + c.trace + '</small>' +
              '</div>';
            if (Object.keys(solvedCases).length === ch.cases.length) {
              store.markChallengeComplete(ch.id, { accuracy: 100 });
              renderSelector();
              BubbleLearn.showToast('Tantangan #4 (Prediksi Pass 1) selesai! 🏆', 'success');
            }
          } else {
            fb.innerHTML =
              '<div class="feedback-box wrong" style="margin:0;">' +
                '❌ <strong>Belum tepat.</strong> Jawabanmu <code>[' + userArr.join(', ') + ']</code>. ' +
                'Ingat: setiap perbandingan bersebelahan menukar pasangan jika kiri &gt; kanan, dan angka terbesar berakhir di paling kanan. Coba telusuri satu per satu lalu ulangi!' +
              '</div>';
          }
        });
      }

      renderBuilder();
    }

    /* ---------------------------------------------------------
       TYPE C: Swap Counter Challenge (Verified via Simulator Engine)
       --------------------------------------------------------- */
    function mountSwapCounter(ch) {
      const expectedStats = ch.cases.map(function (c) {
        const steps = BubbleLearn.BubbleSortEngine.generateSteps(c.data, { direction: c.direction, useEarlyStop: false });
        const last = steps[steps.length - 1];
        const swapLines = steps.filter(function (s) { return s.type === 'swap'; }).map(function (s) {
          return 'Pass ' + s.pass + ': ' + s.explanation;
        });
        return { swaps: last.swaps, comparisons: last.comparisons, swapLines: swapLines };
      });

      arenaCard.innerHTML =
        '<span class="badge badge-blue">Analisis Jumlah Pertukaran</span>' +
        '<h3 style="font-size:1.2rem;margin:6px 0 4px;">' + BubbleLearn.escapeHtml(ch.title) + '</h3>' +
        '<p style="margin-bottom:16px;">' + BubbleLearn.escapeHtml(ch.desc) + '</p>' +
        '<div style="display:flex;flex-direction:column;gap:14px;">' +
          ch.cases.map(function (c, idx) {
            return (
              '<div class="interactive-widget" style="margin-top:0;" data-sc-row="' + idx + '">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">' +
                  '<div>' +
                    '<strong>' + BubbleLearn.escapeHtml(c.label) + '</strong>' +
                    '<div class="array-chips" style="margin-left:10px;">' +
                      c.data.map(function (v) { return '<span class="array-chip">' + v + '</span>'; }).join('') +
                    '</div>' +
                  '</div>' +
                  '<div style="display:flex;align-items:center;gap:8px;">' +
                    '<label style="font-size:0.88rem;font-weight:700;">Jumlah Swap:</label>' +
                    '<input type="number" min="0" max="50" class="text-input sc-input" style="width:92px;" placeholder="0" />' +
                    '<button type="button" class="btn btn-primary btn-sm sc-check-btn">Cek</button>' +
                  '</div>' +
                '</div>' +
                '<div class="sc-feedback hidden"></div>' +
              '</div>'
            );
          }).join('') +
        '</div>';

      const solved = {};
      arenaCard.querySelectorAll('[data-sc-row]').forEach(function (row) {
        const idx = parseInt(row.getAttribute('data-sc-row'), 10);
        const input = row.querySelector('.sc-input');
        const btn = row.querySelector('.sc-check-btn');
        const fb = row.querySelector('.sc-feedback');
        const stat = expectedStats[idx];

        btn.addEventListener('click', function () {
          const val = parseInt(input.value, 10);
          fb.classList.remove('hidden');
          if (isNaN(val)) {
            fb.className = 'feedback-box wrong';
            fb.textContent = 'Masukkan angka jumlah swap terlebih dahulu.';
            return;
          }
          if (val === stat.swaps) {
            solved[idx] = true;
            fb.className = 'feedback-box correct';
            fb.innerHTML =
              '✅ <strong>Benar!</strong> Terjadi tepat <strong>' + stat.swaps + ' kali swap</strong> (dan ' + stat.comparisons + ' comparison).' +
              '<details style="margin-top:8px;"><summary style="cursor:pointer;font-weight:700;">Lihat daftar semua swap</summary>' +
                '<ul style="margin:6px 0 0;padding-left:18px;font-size:0.86rem;">' +
                  stat.swapLines.map(function (l) { return '<li>' + BubbleLearn.escapeHtml(l) + '</li>'; }).join('') +
                '</ul>' +
              '</details>';

            if (Object.keys(solved).length === ch.cases.length) {
              store.markChallengeComplete(ch.id, { accuracy: 100 });
              renderSelector();
              BubbleLearn.showToast('Tantangan #5 (Hitung Swap) selesai semua! 🏆', 'success');
            }
          } else {
            fb.className = 'feedback-box wrong';
            fb.innerHTML = '❌ <strong>Belum tepat.</strong> Jawabanmu (' + val + ') belum sesuai. Coba telusuri tiap pass atau uji susunan data tersebut di Modul 4 Simulator!';
          }
        });
      });
    }

    function renderActiveChallenge() {
      const ch = CHALLENGES.find(function (c) { return c.id === activeChallengeId; }) || CHALLENGES[0];
      if (ch.type === 'interactive_sort') mountInteractiveSort(ch);
      else if (ch.type === 'pass1_builder') mountPass1Builder(ch);
      else if (ch.type === 'swap_counter') mountSwapCounter(ch);
    }

    // Render Student Reflections from Modul Ajar Page 5
    const reflectionPrompts = [
      '1. Bagian mana dari konsep pengurutan data dan Algoritma Bubble Sort yang paling mudah kamu pahami?',
      '2. Apakah visualisasi dan simulator interaktif membantumu membayangkan cara kerja Bubble Sort? Jelaskan alasannya!',
      '3. Istilah atau konsep apa yang masih ingin kamu perdalam lagi?'
    ];
    const savedRefs = store.getReflections();
    const refContainer = container.querySelector('#m10-reflection-form');

    refContainer.innerHTML = reflectionPrompts.map(function (prompt, idx) {
      return (
        '<div class="control-field">' +
          '<label for="ref-q-' + idx + '">' + prompt + '</label>' +
          '<textarea id="ref-q-' + idx + '" class="note-textarea" style="min-height:80px;" placeholder="Tuliskan jawaban refleksimu di sini...">' + BubbleLearn.escapeHtml(savedRefs[idx] || '') + '</textarea>' +
        '</div>'
      );
    }).join('') +
    '<div><button type="button" class="btn btn-primary btn-sm" id="save-reflections-btn">💾 Simpan Refleksi</button></div>';

    refContainer.querySelector('#save-reflections-btn').addEventListener('click', function () {
      reflectionPrompts.forEach(function (_, idx) {
        const val = refContainer.querySelector('#ref-q-' + idx).value;
        store.saveReflection(idx, val);
      });
      BubbleLearn.showToast('Refleksi pembelajaranmu berhasil disimpan!', 'success');
    });

    renderSelector();
    renderActiveChallenge();
  }

  BubbleLearn.Challenges = {
    LIST: CHALLENGES,
    render: renderModule10
  };
})(window);
