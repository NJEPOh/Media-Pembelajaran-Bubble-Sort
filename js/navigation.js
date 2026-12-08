/* =========================================================
   navigation.js — Sidebar, Mobile Drawer, Route Transitions,
   Topbar Controls, Glossary Modal, Bookmarks, Notes, & Reset
   ========================================================= */

(function (global) {
  'use strict';

  const BubbleLearn = (global.BubbleLearn = global.BubbleLearn || {});

  let currentRoute = 'dashboard';
  let onNavigateCallback = null;

  function getEl(id) {
    return document.getElementById(id);
  }

  function openMobileSidebar() {
    const sidebar = getEl('sidebar');
    const overlay = getEl('sidebar-overlay');
    if (sidebar) sidebar.classList.add('open');
    if (overlay) {
      overlay.classList.add('visible');
      overlay.setAttribute('aria-hidden', 'false');
    }
  }

  function closeMobileSidebar() {
    const sidebar = getEl('sidebar');
    const overlay = getEl('sidebar-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) {
      overlay.classList.remove('visible');
      overlay.setAttribute('aria-hidden', 'true');
    }
  }

  function renderSidebarModules() {
    const listEl = getEl('sidebar-module-list');
    if (!listEl) return;
    const store = BubbleLearn.ProgressStore;
    const modules = BubbleLearn.MODULES;

    listEl.innerHTML = modules.map(function (mod) {
      const isDone = store.isModuleCompleted(mod.id);
      const isActive = currentRoute === mod.id;
      const isBm = store.isBookmarked(mod.id);

      return (
        '<button class="nav-item ' + (isActive ? 'active ' : '') + (isDone ? 'completed' : '') + '" ' +
        'data-route="' + mod.id + '" type="button" title="' + BubbleLearn.escapeHtml(mod.title) + '">' +
          '<span class="nav-module-num">' + (isDone ? '✓' : mod.number) + '</span>' +
          '<span class="nav-label">' + BubbleLearn.escapeHtml(mod.shortTitle) + '</span>' +
          (isBm ? '<span class="nav-bookmark-dot" title="Ditandai Bookmark">★</span>' : '') +
        '</button>'
      );
    }).join('');
  }

  function syncProgressUI() {
    const store = BubbleLearn.ProgressStore;
    const stats = store.getProgressStats();
    const quizRes = store.getQuizResult();

    const pctEl = getEl('sidebar-progress-pct');
    const fillEl = getEl('sidebar-progress-fill');
    const wrapEl = getEl('sidebar-progress-bar-wrap');
    const countEl = getEl('sidebar-completed-count');
    const kktpEl = getEl('sidebar-kktp-badge');
    const bmCountEl = getEl('sidebar-bookmark-count');
    const noteCountEl = getEl('sidebar-notes-count');

    if (pctEl) pctEl.textContent = stats.percentage + '%';
    if (fillEl) fillEl.style.width = stats.percentage + '%';
    if (wrapEl) wrapEl.setAttribute('aria-valuenow', String(stats.percentage));
    if (countEl) countEl.textContent = stats.completed + ' / ' + stats.total + ' modul selesai';

    if (kktpEl) {
      if (quizRes && quizRes.passed) {
        kktpEl.textContent = 'Tuntas (' + quizRes.bestScore + ')';
        kktpEl.classList.add('passed');
      } else if (quizRes) {
        kktpEl.textContent = 'Skor ' + quizRes.bestScore + '/75';
        kktpEl.classList.remove('passed');
      } else {
        kktpEl.textContent = 'KKTP 75';
        kktpEl.classList.remove('passed');
      }
    }

    if (bmCountEl) bmCountEl.textContent = String(store.getBookmarks().length);
    if (noteCountEl) noteCountEl.textContent = String(store.getNoteCount());

    renderSidebarModules();
    syncTopbar();
  }

  function syncTopbar() {
    const store = BubbleLearn.ProgressStore;
    const titleEl = getEl('topbar-title');
    const bmBtn = getEl('topbar-bookmark-toggle');
    const bmIcon = getEl('topbar-bookmark-icon');
    const bmText = getEl('topbar-bookmark-text');
    const resumeBtn = getEl('topbar-resume-btn');
    const homeNav = document.querySelector('.nav-item[data-route="dashboard"]');

    if (homeNav) {
      homeNav.classList.toggle('active', currentRoute === 'dashboard');
    }

    if (currentRoute === 'dashboard') {
      if (titleEl) titleEl.textContent = 'Beranda & Peta Pembelajaran';
      if (bmBtn) bmBtn.classList.add('hidden');
      const lastRoute = store.getLastRoute();
      if (resumeBtn) {
        if (lastRoute && lastRoute !== 'dashboard') {
          resumeBtn.classList.remove('hidden');
          const mod = store.getModuleMeta(lastRoute);
          resumeBtn.title = mod ? 'Lanjutkan: ' + mod.shortTitle : 'Lanjutkan Belajar';
        } else {
          resumeBtn.classList.add('hidden');
        }
      }
    } else {
      const mod = store.getModuleMeta(currentRoute);
      if (titleEl) titleEl.textContent = mod ? mod.title : 'Materi';
      if (resumeBtn) resumeBtn.classList.add('hidden');
      if (bmBtn && mod) {
        bmBtn.classList.remove('hidden');
        const bookmarked = store.isBookmarked(mod.id);
        bmBtn.classList.toggle('bookmarked', bookmarked);
        if (bmIcon) bmIcon.textContent = bookmarked ? '★' : '☆';
        if (bmText) bmText.textContent = bookmarked ? 'Tersimpan' : 'Bookmark';
        const modHeaderBm = getEl('mod-bookmark-btn');
        if (modHeaderBm) {
          modHeaderBm.textContent = bookmarked ? '★ Tersimpan di Bookmark' : '☆ Tandai Bookmark';
        }
      }
    }
  }

  function navigateTo(route, options) {
    const opts = options || {};
    const valid = route === 'dashboard' || BubbleLearn.MODULES.some(function (m) { return m.id === route; });
    const target = valid ? route : 'dashboard';

    // Cleanup any active simulator timers before switching views
    if (BubbleLearn.SimulatorRegistry && typeof BubbleLearn.SimulatorRegistry.stopAll === 'function') {
      BubbleLearn.SimulatorRegistry.stopAll();
    }

    currentRoute = target;
    if (target !== 'dashboard') {
      BubbleLearn.ProgressStore.setLastRoute(target);
    }

    if (!opts.skipHash && global.location.hash !== '#' + target) {
      try {
        global.history.replaceState(null, '', '#' + target);
      } catch (e) {
        global.location.hash = target;
      }
    }

    closeMobileSidebar();
    syncProgressUI();

    if (typeof onNavigateCallback === 'function') {
      onNavigateCallback(target);
    }

    const mainEl = getEl('main-content');
    if (mainEl) {
      global.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* =========================================================
     Modal System (Glossary, Bookmarks, Personal Notes, Reset)
     ========================================================= */
  function openModal(title, htmlContent, onMount) {
    const backdrop = getEl('modal-backdrop');
    const titleEl = getEl('modal-title');
    const bodyEl = getEl('modal-body');
    if (!backdrop || !titleEl || !bodyEl) return;

    titleEl.textContent = title;
    bodyEl.innerHTML = htmlContent;
    backdrop.classList.remove('hidden');
    backdrop.setAttribute('aria-hidden', 'false');

    if (typeof onMount === 'function') {
      onMount(bodyEl);
    }
  }

  function closeModal() {
    const backdrop = getEl('modal-backdrop');
    if (!backdrop) return;
    backdrop.classList.add('hidden');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  function openGlossaryModal() {
    const categories = ['Semua', 'Dasar', 'Arah Urutan', 'Algoritma', 'Mekanisme', 'Pemrograman', 'Efisiensi', 'Evaluasi'];
    const html =
      '<p style="margin-bottom:12px;">Cari istilah penting dari Modul Ajar Bubble Sort untuk membantumu memahami konsep dengan cepat.</p>' +
      '<input type="search" id="glossary-search" class="modal-search-input" placeholder="Ketik istilah, misal: swap, pass, ascending, Big O..." autocomplete="off" />' +
      '<div class="filter-pills" id="glossary-cats" style="margin-top:12px;">' +
        categories.map(function (c, i) {
          return '<button type="button" class="filter-pill ' + (i === 0 ? 'active' : '') + '" data-cat="' + c + '">' + c + '</button>';
        }).join('') +
      '</div>' +
      '<div class="glossary-list" id="glossary-results"></div>';

    openModal('📖 Glosarium Istilah Bubble Sort', html, function (container) {
      let selectedCat = 'Semua';
      const searchEl = container.querySelector('#glossary-search');
      const resultsEl = container.querySelector('#glossary-results');
      const catBtns = container.querySelectorAll('#glossary-cats .filter-pill');

      function renderList() {
        const q = (searchEl.value || '').trim().toLowerCase();
        const filtered = BubbleLearn.GLOSSARY.filter(function (item) {
          const matchCat = selectedCat === 'Semua' || item.category === selectedCat;
          const matchQuery = !q ||
            item.term.toLowerCase().indexOf(q) !== -1 ||
            item.definition.toLowerCase().indexOf(q) !== -1;
          return matchCat && matchQuery;
        });

        if (!filtered.length) {
          resultsEl.innerHTML =
            '<div class="empty-state"><div class="empty-state-icon">🔍</div><p>Istilah tidak ditemukan. Coba kata kunci lain.</p></div>';
          return;
        }

        resultsEl.innerHTML = filtered.map(function (item) {
          return (
            '<div class="glossary-item">' +
              '<div class="glossary-term-row">' +
                '<span class="glossary-term">' + BubbleLearn.escapeHtml(item.term) + '</span>' +
                '<span class="badge badge-blue">' + BubbleLearn.escapeHtml(item.category) + '</span>' +
              '</div>' +
              '<p class="glossary-def">' + BubbleLearn.escapeHtml(item.definition) + '</p>' +
            '</div>'
          );
        }).join('');
      }

      searchEl.addEventListener('input', renderList);
      catBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          catBtns.forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          selectedCat = btn.getAttribute('data-cat');
          renderList();
        });
      });
      renderList();
      searchEl.focus();
    });
  }

  function openBookmarksModal() {
    const store = BubbleLearn.ProgressStore;
    const ids = store.getBookmarks();

    let html = '';
    if (!ids.length) {
      html =
        '<div class="empty-state">' +
          '<div class="empty-state-icon">🔖</div>' +
          '<h3 style="margin-bottom:6px;">Belum Ada Materi yang Di-bookmark</h3>' +
          '<p>Klik tombol <strong>☆ Bookmark</strong> di pojok kanan atas saat membuka modul untuk menandai materi yang ingin dipelajari kembali.</p>' +
        '</div>';
    } else {
      html =
        '<p style="margin-bottom:14px;">Daftar materi yang telah kamu tandai untuk dipelajari kembali:</p>' +
        '<div style="display:flex;flex-direction:column;gap:10px;" id="bookmark-modal-list">' +
          ids.map(function (id) {
            const mod = store.getModuleMeta(id);
            if (!mod) return '';
            return (
              '<div class="bookmark-row">' +
                '<div>' +
                  '<div style="font-weight:800;color:var(--text-primary);">' + mod.icon + ' ' + BubbleLearn.escapeHtml(mod.title) + '</div>' +
                  '<div style="font-size:0.86rem;color:var(--text-muted);">' + BubbleLearn.escapeHtml(mod.summary) + '</div>' +
                '</div>' +
                '<div style="display:flex;gap:8px;flex-shrink:0;">' +
                  '<button type="button" class="btn btn-primary btn-sm" data-open-bm="' + mod.id + '">Buka</button>' +
                  '<button type="button" class="btn btn-secondary btn-sm" data-remove-bm="' + mod.id + '" title="Hapus bookmark">Hapus</button>' +
                '</div>' +
              '</div>'
            );
          }).join('') +
        '</div>';
    }

    openModal('🔖 Bookmark Saya', html, function (container) {
      container.querySelectorAll('[data-open-bm]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const target = btn.getAttribute('data-open-bm');
          closeModal();
          navigateTo(target);
        });
      });
      container.querySelectorAll('[data-remove-bm]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const target = btn.getAttribute('data-remove-bm');
          store.toggleBookmark(target);
          BubbleLearn.showToast('Bookmark dihapus.', 'warning');
          openBookmarksModal();
        });
      });
    });
  }

  function openNotesModal(preselectedKey) {
    const store = BubbleLearn.ProgressStore;
    const defaultKey = preselectedKey || (currentRoute !== 'dashboard' ? currentRoute : 'general');

    const optionsHtml =
      '<option value="general"' + (defaultKey === 'general' ? ' selected' : '') + '>Catatan Umum Belajar</option>' +
      BubbleLearn.MODULES.map(function (m) {
        return '<option value="' + m.id + '"' + (defaultKey === m.id ? ' selected' : '') + '>' + BubbleLearn.escapeHtml(m.title) + '</option>';
      }).join('');

    const html =
      '<p style="margin-bottom:12px;">Tulis rangkuman, pertanyaan, atau hal penting dengan bahasamu sendiri. Semua catatan otomatis tersimpan di browser ini.</p>' +
      '<div class="control-field" style="margin-bottom:12px;">' +
        '<label for="note-module-select">Pilih Topik / Modul Catatan</label>' +
        '<select id="note-module-select" class="select-input">' + optionsHtml + '</select>' +
      '</div>' +
      '<div class="control-field" style="margin-bottom:12px;">' +
        '<label for="note-editor-text">Isi Catatan Pribadi</label>' +
        '<textarea id="note-editor-text" class="note-textarea" placeholder="Contoh: Pada Bubble Sort ascending, angka terbesar akan selalu mengapung ke paling kanan setelah Pass 1..."></textarea>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center;margin-bottom:18px;">' +
        '<div style="display:flex;gap:8px;">' +
          '<button type="button" class="btn btn-primary btn-sm" id="note-save-btn">💾 Simpan Catatan</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" id="note-export-btn">⬇ Unduh Semua (.txt)</button>' +
        '</div>' +
        '<span id="note-status-msg" style="font-size:0.84rem;color:var(--text-muted);"></span>' +
      '</div>' +
      '<hr style="border:none;border-top:1px solid var(--border-color);margin:14px 0;" />' +
      '<h3 style="font-size:1rem;margin-bottom:10px;">Catatan Tersimpan</h3>' +
      '<div id="saved-notes-list" style="display:flex;flex-direction:column;gap:10px;"></div>';

    openModal('📝 Catatan Pribadi Siswa', html, function (container) {
      const selectEl = container.querySelector('#note-module-select');
      const textEl = container.querySelector('#note-editor-text');
      const saveBtn = container.querySelector('#note-save-btn');
      const exportBtn = container.querySelector('#note-export-btn');
      const statusEl = container.querySelector('#note-status-msg');
      const listEl = container.querySelector('#saved-notes-list');

      function getLabelForKey(k) {
        if (k === 'general') return 'Catatan Umum Belajar';
        const mod = store.getModuleMeta(k);
        return mod ? mod.title : k;
      }

      function loadSelectedNote() {
        const notes = store.getNotes();
        const entry = notes[selectEl.value];
        textEl.value = entry ? entry.text : '';
        statusEl.textContent = entry ? 'Terakhir disimpan: ' + entry.updatedAt : 'Belum ada catatan untuk topik ini.';
      }

      function renderSavedList() {
        const notes = store.getNotes();
        const keys = Object.keys(notes);
        if (!keys.length) {
          listEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;">Belum ada catatan tersimpan.</p>';
          return;
        }
        listEl.innerHTML = keys.map(function (k) {
          const item = notes[k];
          return (
            '<div class="note-card">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
                '<strong style="font-size:0.92rem;color:var(--primary);">' + BubbleLearn.escapeHtml(getLabelForKey(k)) + '</strong>' +
                '<div style="display:flex;gap:6px;">' +
                  '<button type="button" class="btn btn-soft btn-sm" data-edit-note="' + k + '">Edit</button>' +
                  '<button type="button" class="btn btn-secondary btn-sm" data-del-note="' + k + '">Hapus</button>' +
                '</div>' +
              '</div>' +
              '<p style="white-space:pre-wrap;font-size:0.9rem;margin:0;">' + BubbleLearn.escapeHtml(item.text) + '</p>' +
              '<small style="color:var(--text-muted);">Diperbarui: ' + BubbleLearn.escapeHtml(item.updatedAt) + '</small>' +
            '</div>'
          );
        }).join('');

        listEl.querySelectorAll('[data-edit-note]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            selectEl.value = btn.getAttribute('data-edit-note');
            loadSelectedNote();
            textEl.focus();
          });
        });

        listEl.querySelectorAll('[data-del-note]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const k = btn.getAttribute('data-del-note');
            store.deleteNote(k);
            BubbleLearn.showToast('Catatan dihapus.', 'warning');
            loadSelectedNote();
            renderSavedList();
          });
        });
      }

      selectEl.addEventListener('change', loadSelectedNote);

      saveBtn.addEventListener('click', function () {
        store.saveNote(selectEl.value, textEl.value);
        BubbleLearn.showToast('Catatan berhasil disimpan!', 'success');
        loadSelectedNote();
        renderSavedList();
      });

      exportBtn.addEventListener('click', function () {
        const notes = store.getNotes();
        const keys = Object.keys(notes);
        if (!keys.length) {
          BubbleLearn.showToast('Belum ada catatan untuk diunduh.', 'warning');
          return;
        }
        const content = 'CATATAN BELAJAR ALGORITMA BUBBLE SORT (X PPLG)\n' +
          '==============================================\n\n' +
          keys.map(function (k) {
            return '[' + getLabelForKey(k) + ']\nDiperbarui: ' + notes[k].updatedAt + '\n' + notes[k].text + '\n';
          }).join('\n----------------------------------------------\n\n');

        const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'catatan-bubble-sort.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        BubbleLearn.showToast('Catatan diunduh sebagai catatan-bubble-sort.txt', 'success');
      });

      loadSelectedNote();
      renderSavedList();
    });
  }

  function openResetModal() {
    const html =
      '<div class="callout callout-warning" style="margin-top:0;">' +
        '<strong>Perhatian!</strong> Tindakan ini akan menghapus status penyelesaian modul, skor evaluasi, dan progres tantangan praktik kamu.' +
      '</div>' +
      '<label style="display:flex;align-items:center;gap:10px;margin:14px 0 20px;cursor:pointer;font-size:0.95rem;font-weight:600;">' +
        '<input type="checkbox" id="reset-include-personal" style="width:18px;height:18px;" />' +
        '<span>Hapus juga Bookmark dan Catatan Pribadi saya</span>' +
      '</label>' +
      '<div style="display:flex;justify-content:flex-end;gap:10px;">' +
        '<button type="button" class="btn btn-secondary" id="cancel-reset-btn">Batal</button>' +
        '<button type="button" class="btn btn-danger" id="confirm-reset-btn">Ya, Reset Progres</button>' +
      '</div>';

    openModal('↺ Konfirmasi Reset Progres', html, function (container) {
      container.querySelector('#cancel-reset-btn').addEventListener('click', closeModal);
      container.querySelector('#confirm-reset-btn').addEventListener('click', function () {
        const includePersonal = container.querySelector('#reset-include-personal').checked;
        BubbleLearn.ProgressStore.resetProgress(includePersonal);
        closeModal();
        BubbleLearn.showToast('Progres pembelajaran telah direset ke awal.', 'success');
        navigateTo('dashboard');
      });
    });
  }

  function initNavigation(onNavigate) {
    onNavigateCallback = onNavigate;

    // Bind sidebar clicks via delegation
    const sidebarNav = getEl('sidebar-nav');
    if (sidebarNav) {
      sidebarNav.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-route]');
        if (btn) {
          navigateTo(btn.getAttribute('data-route'));
        }
      });
    }

    const brandBtn = getEl('brand-home-btn');
    if (brandBtn) brandBtn.addEventListener('click', function () { navigateTo('dashboard'); });

    const mobileBtn = getEl('mobile-menu-btn');
    if (mobileBtn) mobileBtn.addEventListener('click', openMobileSidebar);

    const closeSidebarBtn = getEl('sidebar-close-btn');
    if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', closeMobileSidebar);

    const overlay = getEl('sidebar-overlay');
    if (overlay) overlay.addEventListener('click', closeMobileSidebar);

    // Utility buttons (sidebar + topbar)
    ['nav-glossary-btn', 'topbar-glossary-btn'].forEach(function (id) {
      const el = getEl(id);
      if (el) el.addEventListener('click', function () { closeMobileSidebar(); openGlossaryModal(); });
    });

    ['nav-bookmarks-btn'].forEach(function (id) {
      const el = getEl(id);
      if (el) el.addEventListener('click', function () { closeMobileSidebar(); openBookmarksModal(); });
    });

    ['nav-notes-btn', 'topbar-notes-btn'].forEach(function (id) {
      const el = getEl(id);
      if (el) el.addEventListener('click', function () { closeMobileSidebar(); openNotesModal(); });
    });

    const resetBtn = getEl('nav-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', function () { closeMobileSidebar(); openResetModal(); });

    // Topbar bookmark toggle
    const bmToggle = getEl('topbar-bookmark-toggle');
    if (bmToggle) {
      bmToggle.addEventListener('click', function () {
        if (currentRoute === 'dashboard') return;
        const added = BubbleLearn.ProgressStore.toggleBookmark(currentRoute);
        BubbleLearn.showToast(
          added ? 'Materi ditambahkan ke Bookmark ★' : 'Materi dihapus dari Bookmark.',
          added ? 'success' : 'warning'
        );
      });
    }

    // Topbar resume button
    const resumeBtn = getEl('topbar-resume-btn');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', function () {
        const last = BubbleLearn.ProgressStore.getLastRoute();
        navigateTo(last && last !== 'dashboard' ? last : 'module-1');
      });
    }

    // Modal close events
    const modalClose = getEl('modal-close-btn');
    const modalBackdrop = getEl('modal-backdrop');
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', function (e) {
        if (e.target === modalBackdrop) closeModal();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeModal();
        closeMobileSidebar();
      }
    });

    // React to state changes automatically
    BubbleLearn.ProgressStore.subscribe(syncProgressUI);

    // Handle hashchange
    global.addEventListener('hashchange', function () {
      const hashRoute = (global.location.hash || '').replace(/^#/, '');
      if (hashRoute && hashRoute !== currentRoute) {
        navigateTo(hashRoute, { skipHash: true });
      }
    });

    syncProgressUI();
  }

  BubbleLearn.Navigation = {
    init: initNavigation,
    navigateTo: navigateTo,
    getCurrentRoute: function () { return currentRoute; },
    openGlossaryModal: openGlossaryModal,
    openBookmarksModal: openBookmarksModal,
    openNotesModal: openNotesModal,
    openResetModal: openResetModal,
    syncProgressUI: syncProgressUI
  };
})(window);
