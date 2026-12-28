(function () {
  "use strict";

  var works = Array.isArray(window.WORKS_DATA) ? window.WORKS_DATA : [];
  var categories = Array.isArray(window.WORK_CATEGORIES) ? window.WORK_CATEGORIES : [{ key: "all", label: "全部" }];

  var filterBar = document.getElementById("filter-bar");
  var grid = document.getElementById("works-grid");
  var emptyEl = document.getElementById("works-empty");
  var modalBackdrop = document.getElementById("work-modal");
  var modalDialog = modalBackdrop ? modalBackdrop.querySelector(".modal") : null;
  var modalCloseBtn = document.getElementById("modal-close");
  var toastEl = document.getElementById("toast");

  var currentCategory = "all";
  var lastFocusedTrigger = null;
  var toastTimer = null;

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  /* ---------------- 筛选栏 ---------------- */
  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = categories.map(function (cat) {
      var count = cat.key === "all" ? works.length : works.filter(function (w) { return w.category === cat.key; }).length;
      var selected = cat.key === currentCategory ? "true" : "false";
      return (
        '<button type="button" class="filter-btn" role="tab" aria-selected="' + selected + '" data-key="' + escapeHtml(cat.key) + '">' +
        escapeHtml(cat.label) +
        '<span class="filter-count">' + count + "</span>" +
        "</button>"
      );
    }).join("");
  }

  filterBar.addEventListener("click", function (e) {
    var btn = e.target.closest(".filter-btn");
    if (!btn) return;
    var key = btn.getAttribute("data-key");
    if (key === currentCategory) return;
    currentCategory = key;
    renderFilters();
    renderWorks();
  });

  /* ---------------- 作品卡片 ---------------- */
  function getSpan(index, total) {
    if (total === 1) return "8";
    if (index === 0) return "7";
    if (index === 1) return "5";
    return "6";
  }

  var TITLE_ARROW_SVG = '<svg class="title-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';

  /* 按素材形态定制内景，外框与比例保持统一 */
  function renderCoverVisual(item) {
    var v = item.visual;
    if (!v) {
      return '<img class="cover-img-basic" src="' + escapeHtml(item.cover) + '" alt="' + escapeHtml(item.title) + '封面" loading="lazy">';
    }
    if (v.type === "film") {
      var cells = v.frames.map(function (f, i) {
        return '<figure class="film-frame"><img src="' + escapeHtml(f.src) + '" alt="代表作品 ' + (i + 1) + '" loading="lazy"></figure>';
      }).join("");
      var notes = v.frames.map(function (f) {
        return '<span>' + escapeHtml(f.note) + "</span>";
      }).join("");
      return '<div class="film-sprockets" aria-hidden="true"></div>' +
             '<div class="film-track">' + cells + "</div>" +
             '<div class="film-notes">' + notes + "</div>" +
             '<div class="film-sprockets" aria-hidden="true"></div>';
    }
    if (v.type === "plate") {
      return '<div class="plate-text">' +
               '<span class="plate-tag">' + escapeHtml(v.tag) + "</span>" +
               '<span class="plate-title">' + escapeHtml(v.title) + "</span>" +
               '<div class="plate-lines">' + v.lines.map(escapeHtml).join("<br>") + "</div>" +
             "</div>" +
             '<div class="plate-mat plate-mat--' + escapeHtml(v.theme) + '">' +
               '<img src="' + escapeHtml(v.image) + '" alt="' + escapeHtml(v.title) + '账号名片" loading="lazy">' +
             "</div>";
    }
    if (v.type === "ambient") {
      return '<div class="ambient-wrap">' +
               '<img class="ambient-bg" src="' + escapeHtml(v.image) + '" alt="" aria-hidden="true" loading="lazy">' +
               '<img class="ambient-fg" src="' + escapeHtml(v.image) + '" alt="' + escapeHtml(item.title) + '主视觉" loading="lazy">' +
             "</div>";
    }
    if (v.type === "poster") {
      return '<div class="poster-label">' +
               '<span class="poster-tag">' + escapeHtml(v.tag) + "</span>" +
               '<span class="poster-big">' + escapeHtml(v.title) + '</span><span class="poster-sub">' + escapeHtml(v.sub) + "</span>" +
               '<span class="poster-line"></span>' +
               '<div class="poster-lines">' + v.lines.map(escapeHtml).join("<br>") + "</div>" +
             "</div>" +
             '<img class="poster-img" src="' + escapeHtml(v.image) + '" alt="' + escapeHtml(item.title) + '海报" loading="lazy">';
    }
    if (v.type === "blend") {
      return '<div class="blend-label">' +
               '<span class="blend-tag">' + escapeHtml(v.tag) + "</span>" +
               '<span class="blend-title">' + escapeHtml(v.title) + "</span>" +
               '<span class="blend-sub">' + v.lines.map(escapeHtml).join(" · ") + "</span>" +
             "</div>" +
             '<img class="blend-img" src="' + escapeHtml(v.image) + '" alt="' + escapeHtml(item.title) + '视觉" loading="lazy">';
    }
    return "";
  }

  function renderModalMedia(item) {
    var v = item.visual;
    if (!v) {
      return '<img src="' + escapeHtml(item.cover) + '" alt="' + escapeHtml(item.title) + '封面">';
    }
    if (v.type === "film") {
      return '<div class="modal-dy-grid">' + v.frames.map(function (f, i) {
        return '<figure class="modal-dy-item"><img src="' + escapeHtml(f.src) + '" alt="代表作品 ' + (i + 1) + '"><figcaption>截图 ' + (i + 1) + ' · <strong>' + escapeHtml(f.note) + "</strong></figcaption></figure>";
      }).join("") + "</div>";
    }
    if (v.type === "plate") {
      var bg = v.theme === "wechat" ? "#1E1E1F" : "#32233B";
      return '<div class="modal-mat" style="background:' + bg + '"><img src="' + escapeHtml(v.image) + '" alt="' + escapeHtml(v.title) + '名片"></div>';
    }
    if (v.type === "ambient") {
      return '<div class="ambient-wrap modal-ambient">' +
               '<img class="ambient-bg" src="' + escapeHtml(v.image) + '" alt="" aria-hidden="true">' +
               '<img class="ambient-fg" src="' + escapeHtml(v.image) + '" alt="' + escapeHtml(item.title) + '完整主视觉">' +
             "</div>";
    }
    if (v.type === "poster") {
      return '<div class="modal-mat" style="background:' + escapeHtml(v.bg || "#1D1D1B") + '"><img class="modal-poster" src="' + escapeHtml(v.image) + '" alt="' + escapeHtml(item.title) + '完整海报"></div>';
    }
    if (v.type === "blend") {
      return '<div class="modal-blend"><img src="' + escapeHtml(v.image) + '" alt="' + escapeHtml(item.title) + '视觉插画"></div>';
    }
    return '<img src="' + escapeHtml(item.cover) + '" alt="' + escapeHtml(item.title) + '封面">';
  }

  function renderWorks() {
    var list = currentCategory === "all" ? works : works.filter(function (w) { return w.category === currentCategory; });
    if (!list.length) {
      grid.innerHTML = "";
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;
    grid.innerHTML = list.map(function (item, idx) {
      var span = getSpan(idx, list.length);
      var vType = item.visual ? item.visual.type : "basic";
      return (
        '<article class="work-card" data-span="' + span + '">' +
          '<button type="button" class="work-card-btn" data-id="' + escapeHtml(item.id) + '" aria-label="查看详情：' + escapeHtml(item.title) + '">' +
            '<div class="work-cover work-cover--' + escapeHtml(vType) + '">' +
              renderCoverVisual(item) +
            "</div>" +
            '<div class="work-info">' +
              '<div class="work-meta-row">' +
                '<span class="work-badge">' + escapeHtml(item.badge) + "</span>" +
                '<span class="work-metric">' + escapeHtml(item.metric) + "</span>" +
              "</div>" +
              '<h3 class="work-title"><span>' + escapeHtml(item.title) + "</span>" + TITLE_ARROW_SVG + "</h3>" +
              '<p class="work-role">' + escapeHtml(item.role) + "</p>" +
              '<p class="work-summary">' + escapeHtml(item.summary) + "</p>" +
              '<span class="work-more">查看项目详情</span>' +
            "</div>" +
          "</button>" +
        "</article>"
      );
    }).join("");
  }

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest(".work-card-btn");
    if (!btn) return;
    var id = btn.getAttribute("data-id");
    var item = works.find(function (w) { return w.id === id; });
    if (item) openModal(item, btn);
  });

  /* ---------------- 弹窗 ---------------- */
  function openModal(item, trigger) {
    lastFocusedTrigger = trigger || document.activeElement;
    document.getElementById("modal-media").innerHTML = renderModalMedia(item);
    document.getElementById("modal-badge").textContent = item.badge + " · " + item.subMetric;
    document.getElementById("modal-title").textContent = item.title;
    document.getElementById("modal-metric").textContent = item.metric;
    document.getElementById("modal-role").textContent = "我的分工：" + item.role;
    document.getElementById("modal-desc").textContent = item.summary;
    document.getElementById("modal-highlights").innerHTML = (item.highlights || []).map(function (h) {
      return "<li>" + escapeHtml(h) + "</li>";
    }).join("");

    var actionsEl = document.getElementById("modal-actions");
    if (item.url && item.url.trim()) {
      actionsEl.hidden = false;
      actionsEl.innerHTML =
        '<a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer" class="btn btn-accent">前往观看原片 ' +
          '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>' +
        "</a>";
    } else {
      actionsEl.innerHTML = "";
      actionsEl.hidden = true;
    }

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function () {
      modalBackdrop.classList.add("is-open");
      if (modalCloseBtn) modalCloseBtn.focus();
    });
  }

  function closeModal() {
    if (modalBackdrop.hidden) return;
    modalBackdrop.classList.remove("is-open");
    document.body.style.overflow = "";
    var hideDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 220;
    setTimeout(function () {
      modalBackdrop.hidden = true;
    }, hideDelay);
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", function (e) {
    if (e.target === modalBackdrop || e.target.closest("[data-close-jump]")) {
      closeModal();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (modalBackdrop.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab" && modalDialog) {
      var focusables = modalDialog.querySelectorAll('a[href], button:not([disabled])');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------------- 复制与打印 ---------------- */
  function copyText(text, label) {
    function done() { showToast("已复制" + (label || "内容") + "：" + text); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (err) { /* ignore */ }
    document.body.removeChild(ta);
    cb();
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy]");
    if (!btn) return;
    copyText(btn.getAttribute("data-copy"), btn.getAttribute("data-label") || btn.getAttribute("data-copy"));
  });

  var printBtn = document.getElementById("print-btn");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

  /* ---------------- 移动端菜单 ---------------- */
  var menuToggle = document.getElementById("menu-toggle");
  var mainNav = document.getElementById("main-nav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    });
    mainNav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------------- 滚动入场 ---------------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  renderFilters();
  renderWorks();
})();
