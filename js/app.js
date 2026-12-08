/* =========================================================
   app.js — Application Entry Point, Dashboard / Beranda View,
   Animated Hero Sort Preview, & Module Route Dispatcher
   ========================================================= */

(function (global) {
  'use strict';

  const BubbleLearn = (global.BubbleLearn = global.BubbleLearn || {});

  let heroTimerId = null;

  function stopHeroAnimation() {
    if (heroTimerId) {
      clearInterval(heroTimerId);
      heroTimerId = null;
    }
  }

  function startHeroAnimation(container) {
    stopHeroAnimation();
    const stageEl = container.querySelector('#hero-visual-stage');
    const captionEl = container.querySelector('#hero-visual-caption');
    const stepBadge = container.querySelector('#hero-visual-step');
    if (!stageEl || !captionEl) return;

    const demoData = [7, 3, 5, 2];
    const steps = BubbleLearn.BubbleSortEngine.generateSteps(demoData, {
      direction: 'asc',
      useEarlyStop: false
    });
    const maxVal = 7;
    let idx = 0;

    function paintHeroStep() {
      const s = steps[idx];
      if (!s) return;

      if (stepBadge) {
        stepBadge.textContent = s.type === 'done'
          ? 'Terurut ✓'
          : (s.pass > 0 ? 'Pass ' + s.pass : 'Data Awal');
      }

      stageEl.innerHTML = s.array.map(function (el, pos) {
        let cls = 'hero-bar';
        if (s.swapIndices.indexOf(pos) !== -1) cls += ' swapping';
        else if (s.compareIndices.indexOf(pos) !== -1) cls += ' comparing';
        else if (s.sortedIndices.indexOf(pos) !== -1) cls += ' sorted';

        const h = Math.round(36 + (el.value / maxVal) * 96);
        return (
          '<div class="hero-bar-slot">' +
            '<div class="' + cls + '" style="height:' + h + 'px;">' + el.value + '</div>' +
          '</div>'
        );
      }).join('');

      captionEl.textContent = s.type === 'init'
        ? 'Data awal [7, 3, 5, 2] — siap disisir dari kiri ke kanan'
        : (s.type === 'done'
            ? 'Selesai! Data terurut ascending menjadi [2, 3, 5, 7]'
            : s.statusText + ': ' + s.currentPairText);
    }

    paintHeroStep();
    heroTimerId = setInterval(function () {
      idx = (idx + 1) % steps.length;
      paintHeroStep();
    }, 1150);

    BubbleLearn.SimulatorRegistry.register({ pause: stopHeroAnimation });
  }

  function renderDashboard(container) {
    const store = BubbleLearn.ProgressStore;
    const stats = store.getProgressStats();
    const quizRes = store.getQuizResult();
    const doneChallenges = Object.keys(store.getCompletedChallenges()).length;
    const lastRoute = store.getLastRoute();
    const hasResume = lastRoute && lastRoute !== 'dashboard';
    const resumeMod = hasResume ? store.getModuleMeta(lastRoute) : null;

    let activeFilter = 'all';

    container.innerHTML =
      '<div class="view-fade-in">' +
        '<!-- Hero Banner -->' +
        '<section class="dashboard-hero">' +
          '<div class="hero-content">' +
            '<span class="hero-eyebrow">🎓 Kelas X PPLG • Fase E • Kurikulum Merdeka</span>' +
            '<h1 class="hero-title">Belajar Algoritma Bubble Sort</h1>' +
            '<p class="hero-desc">Pelajari konsep pengurutan data (<em>sorting</em>) secara bertahap dari contoh kehidupan sehari-hari, visualisasi gelembung interaktif, simulator langkah demi langkah, pseudocode &amp; JavaScript, hingga evaluasi mandiri KKTP 75.</p>' +
            '<div class="hero-cta-group">' +
              '<button type="button" class="btn btn-hero-primary btn-lg" id="dash-start-btn">' +
                (stats.completed > 0 ? '▶ Lanjut: ' + BubbleLearn.escapeHtml(stats.nextModule.shortTitle) : '🚀 Mulai Belajar') +
              '</button>' +
              (resumeMod && resumeMod.id !== stats.nextModule.id
                ? '<button type="button" class="btn btn-hero-ghost btn-lg" id="dash-resume-btn">↺ Terakhir Dibuka: Modul ' + resumeMod.number + '</button>'
                : '<button type="button" class="btn btn-hero-ghost btn-lg" id="dash-sim-btn">🎮 Langsung ke Simulator</button>') +
            '</div>' +
          '</div>' +

          '<!-- Live Animated Sort Illustration -->' +
          '<div class="hero-visual-card" aria-label="Ilustrasi animasi pengurutan Bubble Sort">' +
            '<div class="hero-visual-header">' +
              '<span>🫧 Simulasi Mini [7, 3, 5, 2]</span>' +
              '<span class="badge badge-blue" id="hero-visual-step" style="background:rgba(255,255,255,0.2);color:#fff;">Data Awal</span>' +
            '</div>' +
            '<div class="hero-visual-stage" id="hero-visual-stage"></div>' +
            '<div class="hero-visual-caption" id="hero-visual-caption"></div>' +
          '</div>' +
        '</section>' +

        '<!-- Progress & Mastery Stats Grid -->' +
        '<section class="dashboard-stats-grid" aria-label="Ringkasan progres pembelajaran">' +
          '<div class="stat-card">' +
            '<div class="stat-card-top"><span class="stat-label">Progres Keseluruhan</span><span class="stat-icon">📈</span></div>' +
            '<div class="stat-value" style="color:var(--primary);">' + stats.percentage + '%</div>' +
            '<div class="progress-track" style="height:8px;"><div class="progress-fill" style="width:' + stats.percentage + '%;"></div></div>' +
            '<span class="stat-sub">' + stats.completed + ' dari ' + stats.total + ' modul selesai</span>' +
          '</div>' +

          '<div class="stat-card">' +
            '<div class="stat-card-top"><span class="stat-label">Status Evaluasi (KKTP 75)</span><span class="stat-icon">📝</span></div>' +
            '<div class="stat-value" style="color:' + (quizRes && quizRes.passed ? 'var(--sim-sorted-dark)' : 'var(--text-primary)') + ';">' +
              (quizRes ? quizRes.bestScore : '—') +
            '</div>' +
            '<span class="stat-sub">' +
              (quizRes ? (quizRes.passed ? '✓ Tuntas (' + quizRes.predicate + ')' : 'Belum tuntas • Target ≥ 75') : 'Belum mengerjakan Modul 9') +
            '</span>' +
          '</div>' +

          '<div class="stat-card">' +
            '<div class="stat-card-top"><span class="stat-label">Tantangan Praktik</span><span class="stat-icon">🏆</span></div>' +
            '<div class="stat-value">' + doneChallenges + ' / ' + BubbleLearn.Challenges.LIST.length + '</div>' +
            '<span class="stat-sub">Tantangan interaktif selesai</span>' +
          '</div>' +

          '<div class="stat-card">' +
            '<div class="stat-card-top"><span class="stat-label">Bookmark &amp; Catatan</span><span class="stat-icon">🔖</span></div>' +
            '<div class="stat-value">' + store.getBookmarks().length + ' • ' + store.getNoteCount() + '</div>' +
            '<span class="stat-sub">Bookmark tersimpan &amp; catatan</span>' +
          '</div>' +
        '</section>' +

        '<!-- Tujuan Pembelajaran & Pemahaman Bermakna (Modul Ajar) -->' +
        '<section class="pedagogy-grid">' +
          '<div class="pedagogy-card">' +
            '<h3>🎯 Tujuan Pembelajaran (Modul Ajar PPLG)</h3>' +
            '<ul class="objectives-list">' +
              '<li><span class="obj-num">1</span><span>Menjelaskan konsep pengurutan data (<em>sorting</em>) beserta manfaatnya dalam kehidupan sehari-hari dan pengembangan perangkat lunak secara tepat.</span></li>' +
              '<li><span class="obj-num">2</span><span>Membedakan pengurutan data secara menaik (<em>ascending</em>) dan menurun (<em>descending</em>) beserta contoh penerapannya yang sesuai.</span></li>' +
              '<li><span class="obj-num">3</span><span>Menjelaskan pengertian, analogi gelembung, dan prinsip dasar kerja Algoritma Bubble Sort dengan bahasa sendiri secara jelas.</span></li>' +
              '<li><span class="obj-num">4</span><span>Mengidentifikasi pasangan elemen bersebelahan dan menentukan apakah posisi data sudah terurut atau perlu ditukar pada sekumpulan data sederhana.</span></li>' +
            '</ul>' +
          '</div>' +

          '<div class="pedagogy-card">' +
            '<h3>💡 Pemahaman Bermakna</h3>' +
            '<div class="meaningful-box">Data yang tersusun secara terurut membuat proses pencarian informasi, pengambilan keputusan, dan pengolahan data oleh komputer menjadi jauh lebih cepat dan efisien.</div>' +
            '<div class="meaningful-box">Algoritma Bubble Sort mengajarkan bahwa masalah pengurutan yang terlihat rumit dapat diselesaikan melalui langkah sederhana yang dilakukan secara konsisten terhadap dua elemen yang bersebelahan.</div>' +
          '</div>' +
        '</section>' +

        '<!-- Sequential Learning Path / Module List -->' +
        '<section>' +
          '<div class="section-head">' +
            '<div>' +
              '<h2>🗺️ Tahapan Pembelajaran Berurutan (Modul 1 – 10)</h2>' +
              '<p>Ikuti alur belajar bertahap dari konkret menuju abstrak agar pemahamanmu semakin kuat.</p>' +
            '</div>' +
            '<div class="filter-pills" id="dash-module-filters">' +
              '<button type="button" class="filter-pill active" data-filter="all">Semua (10)</button>' +
              '<button type="button" class="filter-pill" data-filter="todo">Belum Selesai (' + (stats.total - stats.completed) + ')</button>' +
              '<button type="button" class="filter-pill" data-filter="done">Sudah Selesai (' + stats.completed + ')</button>' +
            '</div>' +
          '</div>' +
          '<div class="modules-roadmap-grid" id="dash-roadmap-grid"></div>' +
        '</section>' +

        '<!-- Sumber & Identitas Modul -->' +
        '<section class="card" style="margin-top:28px;background:var(--bg-subtle);">' +
          '<h3 style="font-size:1rem;margin-bottom:8px;">📚 Sumber Utama &amp; Referensi Materi</h3>' +
          '<p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:8px;">' +
            'Disusun berdasarkan <strong>Modul Ajar Kurikulum Merdeka: Dasar-Dasar Pengembangan Perangkat Lunak dan Gim (PPLG) Kelas X Fase E — Pengenalan Algoritma Bubble Sort</strong>, SMK Negeri 2 Surakarta (Pengajar: Hafidz Alif Ramadhan).' +
          '</p>' +
          '<p style="font-size:0.84rem;color:var(--text-muted);margin:0;">' +
            'Pustaka acuan: Cormen dkk. (2022) <em>Introduction to Algorithms</em>; Marwondo &amp; Melati (2023) <em>Dasar-Dasar PPLG SMK Kelas X</em>; Munir &amp; Lidya (2016) <em>Algoritma dan Pemrograman</em>; Mushthofa dkk. (2021) <em>Informatika SMA Kelas X</em>.' +
          '</p>' +
        '</section>' +
      '</div>';

    // Bind Hero Buttons
    const startBtn = container.querySelector('#dash-start-btn');
    if (startBtn) {
      startBtn.addEventListener('click', function () {
        BubbleLearn.Navigation.navigateTo(stats.completed > 0 ? stats.nextModule.id : 'module-1');
      });
    }

    const resumeBtn = container.querySelector('#dash-resume-btn');
    if (resumeBtn && resumeMod) {
      resumeBtn.addEventListener('click', function () {
        BubbleLearn.Navigation.navigateTo(resumeMod.id);
      });
    }

    const simBtn = container.querySelector('#dash-sim-btn');
    if (simBtn) {
      simBtn.addEventListener('click', function () {
        BubbleLearn.Navigation.navigateTo('module-4');
      });
    }

    // Render Sequential Module Cards with filter support
    const gridEl = container.querySelector('#dash-roadmap-grid');
    const filterBtns = container.querySelectorAll('#dash-module-filters .filter-pill');

    function renderCards() {
      const filtered = BubbleLearn.MODULES.filter(function (mod) {
        const done = store.isModuleCompleted(mod.id);
        if (activeFilter === 'done') return done;
        if (activeFilter === 'todo') return !done;
        return true;
      });

      if (!filtered.length) {
        gridEl.innerHTML =
          '<div class="card empty-state" style="grid-column:1 / -1;">' +
            '<div class="empty-state-icon">' + (activeFilter === 'todo' ? '🎉' : '📚') + '</div>' +
            '<h3>' + (activeFilter === 'todo' ? 'Semua modul sudah selesai!' : 'Belum ada modul yang selesai.') + '</h3>' +
            '<p>' + (activeFilter === 'todo' ? 'Keren! Kamu telah menyelesaikan seluruh 10 modul pembelajaran Bubble Sort.' : 'Yuk mulai dari Modul 1 untuk mencatat progres pertamamu!') + '</p>' +
          '</div>';
        return;
      }

      gridEl.innerHTML = filtered.map(function (mod) {
        const isDone = store.isModuleCompleted(mod.id);
        const isNext = !isDone && stats.nextModule && stats.nextModule.id === mod.id;
        const isBm = store.isBookmarked(mod.id);

        let statusBadge = '<span class="badge badge-neutral">○ Belum Dimulai</span>';
        if (isDone) statusBadge = '<span class="badge badge-green">✓ Selesai</span>';
        else if (isNext) statusBadge = '<span class="badge badge-blue">▶ Disarankan Berikutnya</span>';

        return (
          '<article class="module-card ' + (isDone ? 'is-completed ' : '') + (isNext ? 'is-next' : '') + '" data-open-mod="' + mod.id + '" tabindex="0" role="button">' +
            '<div class="module-card-top">' +
              '<div class="module-card-id">' +
                '<span class="module-step-badge">' + (isDone ? '✓' : mod.number) + '</span>' +
                '<div>' +
                  '<div class="module-phase-tag">' + BubbleLearn.escapeHtml(mod.phase) + '</div>' +
                  '<h3 class="module-card-title">' + mod.icon + ' ' + BubbleLearn.escapeHtml(mod.shortTitle) + '</h3>' +
                '</div>' +
              '</div>' +
              '<div style="display:flex;align-items:center;gap:6px;">' +
                (isBm ? '<span title="Di-bookmark" style="color:#f59e0b;font-size:1.1rem;">★</span>' : '') +
                statusBadge +
              '</div>' +
            '</div>' +
            '<p class="module-card-desc">' + BubbleLearn.escapeHtml(mod.summary) + '</p>' +
            '<div class="module-card-footer">' +
              '<span class="module-duration">⏱ ' + BubbleLearn.escapeHtml(mod.duration) + '</span>' +
              '<span class="module-open-link">' + (isDone ? 'Ulas Kembali →' : 'Mulai Pelajari →') + '</span>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      gridEl.querySelectorAll('[data-open-mod]').forEach(function (card) {
        const target = card.getAttribute('data-open-mod');
        card.addEventListener('click', function () {
          BubbleLearn.Navigation.navigateTo(target);
        });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            BubbleLearn.Navigation.navigateTo(target);
          }
        });
      });
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter');
        renderCards();
      });
    });

    renderCards();
    startHeroAnimation(container);
  }

  /* =========================================================
     ROUTE DISPATCHER & INITIALIZATION
     ========================================================= */
  function renderRoute(route) {
    const mainEl = document.getElementById('main-content');
    if (!mainEl) return;

    if (route === 'dashboard') {
      renderDashboard(mainEl);
      return;
    }

    if (route === 'module-9') {
      BubbleLearn.Quiz.render(mainEl);
      return;
    }

    if (route === 'module-10') {
      BubbleLearn.Challenges.render(mainEl);
      return;
    }

    const handled = BubbleLearn.Lessons.render(route, mainEl);
    if (!handled) {
      renderDashboard(mainEl);
    }
  }

  function bootstrap() {
    BubbleLearn.Navigation.init(renderRoute);

    // Check URL hash first; default to dashboard so students see overview & Resume CTA
    const hashRoute = (global.location.hash || '').replace(/^#/, '');
    const initialRoute = hashRoute || 'dashboard';
    BubbleLearn.Navigation.navigateTo(initialRoute, { skipHash: !hashRoute });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window);
