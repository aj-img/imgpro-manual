/* IMG v3.1.1 User Manual — Shared Runtime (Theme, Tier Switcher, Search, Settings Mirror, Webhook Builder, Tier Matrix) */

(function () {
  const TIERS = {
    basic: { level: 1, label: "Basic", version: "v3.0" },
    lite:  { level: 2, label: "Lite",  version: "v3.1" },
    core:  { level: 3, label: "Core",  version: "v3.1" },
    pro:   { level: 4, label: "Pro",   version: "v3.1.1" }
  };

  function tierMeta(key) { return TIERS[key] || TIERS.pro; }

  /* ---------- Theme ---------- */
  function getTheme() { return document.documentElement.getAttribute("data-theme") || "dark"; }
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = t;
    const tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.content = t === "light" ? "#F1EFE9" : "#121210";
    try { localStorage.setItem("img-manual-theme", t); } catch (_) {}
    document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
      btn.textContent = t === "dark" ? "Light mode" : "Dark mode";
      btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }

  /* ---------- Tier Switcher ---------- */
  function getTier() {
    const q = (new URLSearchParams(location.search).get("tier") || "").toLowerCase();
    if (TIERS[q]) return q;
    try {
      const saved = localStorage.getItem("img-manual-tier");
      if (TIERS[saved]) return saved;
    } catch (_) {}
    return "pro";
  }

  function applyTier(key) {
    if (!TIERS[key]) key = "pro";
    try { localStorage.setItem("img-manual-tier", key); } catch (_) {}
    const info = TIERS[key];
    document.documentElement.setAttribute("data-active-tier", key);

    document.querySelectorAll(".tier-switcher button[data-tier]").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.tier === key));
    });
    document.querySelectorAll("[data-tier-name]").forEach(el => {
      el.textContent = `IMG ${info.label} ${info.version}`;
    });

    // Scope elements with data-min-tier
    document.querySelectorAll("[data-min-tier]").forEach(el => {
      el.hidden = info.level < Number(el.dataset.minTier || "1");
    });
    document.querySelectorAll("[data-only-tier]").forEach(el => {
      el.hidden = el.dataset.onlyTier !== key;
    });

    // Dynamic tier-accurate inline notes
    document.querySelectorAll("[data-tier-copy]").forEach(el => {
      const k = el.dataset.tierCopy;
      if (k === "entry-mode") {
        el.textContent = info.level >= 4 ? "OB (default) · Breaker · MSB Level · Market Entry On Signal"
          : info.level === 3 ? "Breaker (default) · MSB Level · Market Entry On Signal"
          : info.level === 2 ? "MSB Level (default) · Market Entry On Signal"
          : "Not included in Basic v3.0 (HTF structure, Order Blocks & Breakers only)";
      } else if (k === "exits") {
        el.textContent = info.level >= 4 ? "Up to 3 fixed-R:R partials + independent Exit at Untested HTF POI & Exit at Range Extreme % dropdowns (25%/33%/50%/75%/100%) + Opposite Signal Exit."
          : info.level === 3 ? "100% exit at R:R (or R:R = 0 for signal-only mode) + Exit On Any Opposite Signal."
          : info.level === 2 ? "100% exit at R:R, or leave R:R = 0 for signal-only mode."
          : "Basic v3.0 plots structure and POIs without automated trade exits.";
      } else if (k === "live-mode") {
        el.textContent = info.level >= 4 ? "Signals, webhook alerts, and dynamic compounding position sizing start at your chosen date."
          : info.level >= 2 ? "Signals and webhook alerts start at your chosen date (fixed-capital sizing)."
          : "Live Trading Mode is available on Lite v3.1, Core v3.1, and Pro v3.1.1.";
      } else if (k === "start-checklist") {
        el.innerHTML = info.level === 1
          ? "<li>Add <strong>IMG Basic - V3.0</strong> from Community Scripts.</li><li>Pick your <strong>HTF Structure</strong> timeframe (default <code>12h</code>).</li><li>Keep <strong>Visual Theme = Terminal Focus</strong> and toggle <strong>Order Blocks</strong> / <strong>Breakers</strong>.</li>"
          : info.level <= 3
          ? `<li>Add <strong>IMG ${info.label} - V3.1</strong> from Invite-only scripts.</li><li>Pick your <strong>HTF Structure</strong> (default <code>12h</code>), <strong>Visual Theme</strong> (default <code>IMG Instrument Pro</code>), and <strong>Entry Mode</strong>.</li><li>Set <strong>At R:R</strong> above 0 for fixed targets, or keep <code>0</code> for signal-only mode.</li><li>Turn on <strong>Live Trading Mode</strong> before creating TradingView alerts.</li>`
          : "<li>Add <strong>IMG PRO - V3.1.1</strong> (plus optional <strong>Auto Anchored VWAP v2.8</strong> and <strong>Trend Filter v2.1</strong>).</li><li>Choose your HTF/LTF pair, <strong>Visual Theme</strong> (default <code>IMG Instrument Pro</code>), and <strong>HTF Break</strong> (default <code>MSB</code>, or pick one of the 3 MSS pivot modes).</li><li>Review the live backtest dashboard (enabled by default; <code>Risk / Trade = 2%</code>, <code>Max Risk % = 0</code>)—check <strong>Max DD (Equity)</strong> alongside <strong>Max DD (Closed)</strong>, or pull tested settings from <strong>IMG Optimizer v2</strong>.</li><li>Enable <strong>Live Trading Mode</strong> with your launch date before connecting webhook alerts.</li>";
      }
    });

    window.dispatchEvent(new CustomEvent("img:tierchange", { detail: { key, ...info } }));
  }

  /* ---------- Badge Helper ---------- */
  function badgeHtml(minTier) {
    const names = { 1: "Basic+", 2: "Lite+", 3: "Core+", 4: "Pro" };
    return `<span class="tier-badge" data-level="${minTier}"><i><b></b><b></b><b></b><b></b></i>${names[minTier] || "Pro"}</span>`;
  }

  /* ---------- Global Search <dialog> ---------- */
  function initSearch() {
    const dialog = document.getElementById("img-search-dialog");
    if (!dialog || !window.IMG_MANUAL_DATA) return;
    const input = dialog.querySelector("input[type='search']");
    const list = dialog.querySelector(".search-results");
    const data = window.IMG_MANUAL_DATA;

    const corpus = [
      ...data.pages.map(p => ({ title: p.title, desc: p.desc, href: p.href, tag: p.tag })),
      ...data.imgSettings.map(s => ({ title: s.name, desc: `${s.group} — ${s.desc}`, href: `/settings#${s.id}`, tag: s.minTier === 4 ? "Pro" : s.minTier === 3 ? "Core+" : s.minTier === 2 ? "Lite+" : "All" })),
      ...data.aavwapSettings.map(s => ({ title: `AAVWAP: ${s.name}`, desc: s.desc, href: `/aavwap#${s.id}`, tag: "AAVWAP" })),
      ...data.trendFilterSettings.map(s => ({ title: `Trend Filter: ${s.name}`, desc: s.desc, href: `/trend-filter#${s.id}`, tag: "Trend Filter" }))
    ];

    function render(q = "") {
      const n = q.trim().toLowerCase();
      const hits = corpus.filter(i => !n || i.title.toLowerCase().includes(n) || i.desc.toLowerCase().includes(n) || i.tag.toLowerCase().includes(n)).slice(0, 14);
      list.innerHTML = hits.length
        ? hits.map(i => `<a class="search-item" href="${i.href}"><div><strong>${i.title}</strong><small>${i.desc.slice(0, 125)}${i.desc.length > 125 ? "…" : ""}</small></div><span class="pill">${i.tag}</span></a>`).join("")
        : `<p style="padding:14px;margin:0;color:var(--img-color-muted);font-size:13px">No matching topics or settings.</p>`;
      list.querySelectorAll("a").forEach(a => a.addEventListener("click", () => dialog.close()));
    }

    render();
    input?.addEventListener("input", e => render(e.target.value));
    document.querySelectorAll("[data-open-search]").forEach(b => b.addEventListener("click", () => { dialog.showModal(); input?.focus(); }));
    window.addEventListener("keydown", e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.open) dialog.close(); else { dialog.showModal(); input?.focus(); }
      }
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = e => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let downOut = false;
      dialog.addEventListener("pointerdown", e => { downOut = outside(e); });
      dialog.addEventListener("pointerup", e => { if (downOut && outside(e)) dialog.close(); });
    }
  }

  /* ---------- Mobile Nav Drawer <dialog> ---------- */
  function initMobileNav() {
    const drawer = document.getElementById("img-nav-drawer");
    if (!drawer) return;
    document.querySelectorAll("[data-open-nav]").forEach(b => b.addEventListener("click", () => drawer.showModal()));
    drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", () => drawer.close()));
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = e => {
        const r = drawer.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let downOut = false;
      drawer.addEventListener("pointerdown", e => { downOut = outside(e); });
      drawer.addEventListener("pointerup", e => { if (downOut && outside(e)) drawer.close(); });
    }
  }

  /* ---------- TradingView Settings Mirror (reusable across settings.html, aavwap.html, trend-filter.html) ---------- */
  function initSettingsMirror() {
    const host = document.querySelector("[data-settings-mirror]");
    if (!host || !window.IMG_MANUAL_DATA) return;
    const datasetKey = host.dataset.settingsMirror; // imgSettings | aavwapSettings | trendFilterSettings
    const items = window.IMG_MANUAL_DATA[datasetKey] || [];
    const filterByTier = datasetKey === "imgSettings";

    const listEl = host.querySelector("[data-mirror-list]");
    const hiddenWrap = host.querySelector("[data-mirror-hidden]");
    const searchInput = host.querySelector("[data-mirror-search]");
    const groupBar = host.querySelector("[data-mirror-groups]");

    const groups = ["All", ...Array.from(new Set(items.map(i => i.group)))];
    let activeGroup = "All";
    let query = "";
    let selectedId = (location.hash || "").replace(/^#/, "") || (items[0] && items[0].id);

    if (groupBar) {
      groupBar.innerHTML = groups.map(g => `<button type="button" class="seg-btn" data-grp="${g}" aria-pressed="${g === "All"}">${g}</button>`).join("");
      groupBar.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", () => {
          activeGroup = btn.dataset.grp;
          groupBar.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.grp === activeGroup)));
          renderMirror();
        });
      });
    }

    function renderInspector(item) {
      if (!item) return;
      selectedId = item.id;
      const tierKey = getTier();
      const defVal = (item.defaults && (item.defaults[tierKey] || item.defaults.pro)) || item.control;
      host.querySelector("[data-insp-group]").textContent = item.group;
      host.querySelector("[data-insp-tier]").innerHTML = badgeHtml(item.minTier);
      host.querySelector("[data-insp-title]").textContent = item.name;
      host.querySelector("[data-insp-default]").textContent = defVal;
      host.querySelector("[data-insp-options]").textContent = item.options;
      host.querySelector("[data-insp-desc]").textContent = item.desc;
      host.querySelector("[data-insp-note]").textContent = item.note;
      const linkEl = host.querySelector("[data-insp-link]");
      if (linkEl) {
        if (item.link) {
          linkEl.href = item.link;
          linkEl.textContent = item.linkLabel || "Open visual guide →";
          linkEl.hidden = false;
        } else {
          linkEl.removeAttribute("href");
          linkEl.hidden = true;
        }
      }
      host.querySelectorAll(".tv-mirror-row").forEach(r => {
        r.setAttribute("aria-current", String(r.dataset.id === item.id));
      });
    }

    function renderMirror() {
      const tier = tierMeta(getTier());
      const needle = query.trim().toLowerCase();
      const matched = items.filter(i => {
        const grpOk = activeGroup === "All" || i.group === activeGroup;
        const txtOk = !needle || i.name.toLowerCase().includes(needle) || i.desc.toLowerCase().includes(needle) || i.group.toLowerCase().includes(needle);
        return grpOk && txtOk;
      });

      const visible = filterByTier ? matched.filter(i => tier.level >= i.minTier) : matched;
      const hidden = filterByTier ? matched.filter(i => tier.level < i.minTier) : [];

      let html = "";
      let lastGroup = "";
      visible.forEach(item => {
        if (item.group !== lastGroup) {
          html += `<div class="tv-group-bar">${item.group}</div>`;
          lastGroup = item.group;
        }
        const defVal = (item.defaults && (item.defaults[getTier()] || item.defaults.pro)) || item.control;
        const verBadge = (tier.level >= 4 && item.v311)
          ? ` <span class="pill pill--good">v3.1.1</span>`
          : (tier.level >= 2 && item.v31)
          ? ` <span class="pill pill--good">v3.1</span>`
          : "";
        html += `<button type="button" class="tv-mirror-row" id="${item.id}" data-id="${item.id}" aria-current="${item.id === selectedId}">
          <div>
            <div class="r-name">${item.name}${verBadge}</div>
            <div class="r-sub">${item.options.slice(0, 74)}${item.options.length > 74 ? "…" : ""}</div>
          </div>
          <span class="tv-fake-input">${defVal}</span>
        </button>`;
      });

      listEl.innerHTML = html || `<p style="padding:16px;margin:0;color:var(--img-color-muted);font-size:13.5px">No settings match that filter for IMG ${tier.label}.</p>`;
      listEl.querySelectorAll(".tv-mirror-row").forEach(btn => {
        btn.addEventListener("click", () => {
          const found = items.find(i => i.id === btn.dataset.id);
          if (found) renderInspector(found);
        });
      });

      if (hiddenWrap) {
        if (hidden.length > 0) {
          hiddenWrap.hidden = false;
          hiddenWrap.innerHTML = `<details class="tier-disclosure">
            <summary>${hidden.length} higher-tier setting${hidden.length === 1 ? "" : "s"} hidden for IMG ${tier.label} — expand to preview</summary>
            <div class="tier-disclosure-body">
              ${hidden.map(h => `<div>• <strong>${h.name}</strong> (${h.minTier === 4 ? "Pro" : h.minTier === 3 ? "Core+" : "Lite+"}) — ${h.desc.slice(0, 95)}…</div>`).join("")}
            </div>
          </details>`;
        } else {
          hiddenWrap.hidden = true;
          hiddenWrap.innerHTML = "";
        }
      }

      const activeItem = visible.find(i => i.id === selectedId) || visible[0] || items[0];
      if (activeItem) renderInspector(activeItem);
    }

    searchInput?.addEventListener("input", e => { query = e.target.value; renderMirror(); });
    window.addEventListener("img:tierchange", renderMirror);
    renderMirror();
  }

  /* ---------- Interactive Webhook Configurator (webhooks.html) ---------- */
  function initWebhookBuilder() {
    const root = document.querySelector("[data-webhook-builder]");
    if (!root) return;
    const alertSel = root.querySelector("[data-wb-alerts]");
    const liveChk = root.querySelector("[data-wb-live]");
    const dateInp = root.querySelector("[data-wb-date]");
    const outPayload = root.querySelector("[data-wb-payload]");
    const outStatus = root.querySelector("[data-wb-status]");
    const outSizing = root.querySelector("[data-wb-sizing]");

    function update() {
      const tier = tierMeta(getTier());
      const level = alertSel.value;
      const liveOn = liveChk.checked;
      const dt = (dateInp.value || "2026-12-06T00:00").replace("T", " ").slice(2);

      if (outStatus) {
        outStatus.classList.toggle("is-live", liveOn);
        outStatus.querySelector(".k").textContent = liveOn ? "LIVE FROM" : "SIMULATED";
        outStatus.querySelector(".v").textContent = liveOn ? dt : "Confirmed-bar state";
      }
      if (outSizing) {
        outSizing.textContent = tier.level >= 4
          ? (liveOn ? "Pro Live Trading Mode: dynamic compounding starts from your date; historical bars cannot shift live capital." : "Live Trading Mode OFF: either fixed Initial Capital (backtester off) or full-history compounded capital (backtester on).")
          : tier.level >= 2
          ? `${tier.label} Live Trading Mode: alerts and signals start at your chosen date using your fixed Initial Capital.`
          : "IMG Basic v3.0 does not emit trade setup alerts. Upgrade to Lite, Core, or Pro for TradingView alert() automation.";
      }

      const posUsd = tier.level >= 4 ? "23750" : "11875";
      const posUnits = tier.level >= 4 ? "0.25" : "0.125";
      const riskPct = tier.level >= 4 ? "2" : "1";
      const sample = tier.level === 1
        ? "// IMG Basic v3.0 plots HTF structure, Order Blocks, and Breakers only.\n// No alert() trade payloads are emitted on tier 1."
        : level === "All"
        ? `BINANCE:BTCUSDT.P H12/m15\nHTF-LTF Long\nID: B20261224080000\nTimeframe: H12 / m15\nSide: Long\nType: Limit\nPosition Size $: ${posUsd}\nPosition Size (units): ${posUnits}\nTrade Risk %: ${riskPct}\nTake Profit 1 (50%): 97500\nTake Profit 2: 101500\nEntry Price: 95000\nStop Loss: 93500\nAvailable Capital $: 10000\n\n// Note: 'All' also fires non-executable Invalid Signal and SFP watch alerts.`
        : `BINANCE:BTCUSDT.P H12/m15\nHTF-LTF Long\nID: B20261224080000\nTimeframe: H12 / m15\nSide: Long\nType: Limit\nPosition Size $: ${posUsd}\nPosition Size (units): ${posUnits}\nTrade Risk %: ${riskPct}\nTake Profit 1 (33.3%): 97500\nTake Profit 2 (33.3%): 99500\nTake Profit 3: 101500\nFees $: 4.75 (0.02%)\nEntry Price: 95000\nStop Loss: 93500\nSL to Entry At: 96500\nAvailable Capital $: 10000${tier.level >= 4 && liveOn ? "\nNet Capital $: 10000" : ""}`;
      outPayload.textContent = sample;
    }

    alertSel.addEventListener("change", update);
    liveChk.addEventListener("change", update);
    dateInp.addEventListener("input", update);
    window.addEventListener("img:tierchange", update);
    update();
  }

  /* ---------- Interactive Tier Matrix (tiers.html) ---------- */
  function initTierMatrix() {
    const root = document.querySelector("[data-tier-matrix]");
    if (!root) return;
    const catBtns = root.querySelectorAll("[data-cat]");
    const diffA = root.querySelector("[data-diff-a]");
    const diffB = root.querySelector("[data-diff-b]");
    const onlyDiffChk = root.querySelector("[data-only-diff]");
    const rows = Array.from(root.querySelectorAll("tbody tr"));
    let cat = "all";

    function update() {
      const a = diffA.value, b = diffB.value, diffOnly = onlyDiffChk.checked;
      rows.forEach(tr => {
        const catOk = cat === "all" || tr.dataset.cat === cat;
        const valA = tr.querySelector(`td[data-col="${a}"]`)?.textContent.trim();
        const valB = tr.querySelector(`td[data-col="${b}"]`)?.textContent.trim();
        const isDiff = valA !== valB;
        tr.classList.toggle("is-diff", diffOnly && isDiff);
        tr.hidden = !catOk || (diffOnly && !isDiff);
      });
    }

    catBtns.forEach(btn => btn.addEventListener("click", () => {
      cat = btn.dataset.cat;
      catBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
      update();
    }));
    diffA?.addEventListener("change", update);
    diffB?.addEventListener("change", update);
    onlyDiffChk?.addEventListener("change", update);
    update();
  }

  /* ---------- Copy Buttons (Invoker Commands + Fallback) ---------- */
  function initCopyButtons() {
    const timers = new WeakMap();
    let lastAnnouncement = "";

    function legacyCopy(text) {
      const previousFocus = document.activeElement;
      const field = Object.assign(document.createElement("textarea"), { value: text });
      field.setAttribute("readonly", "");
      field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
      document.body.append(field);
      field.select();
      try {
        return document.execCommand("copy");
      } finally {
        field.remove();
        previousFocus?.focus?.({ preventScroll: true });
      }
    }

    function report(button, ok) {
      const tip = button.nextElementSibling;
      clearTimeout(timers.get(button));
      button.removeAttribute("data-copied");
      button.removeAttribute("data-failed");
      let message = ok ? "Copied" : "Copy failed";
      if (message === lastAnnouncement) message += "\u00A0";
      lastAnnouncement = message;
      if (tip) tip.textContent = "";
      void button.offsetWidth;
      button.setAttribute(ok ? "data-copied" : "data-failed", "");
      requestAnimationFrame(() => {
        if (tip) tip.textContent = message;
      });
      timers.set(button, setTimeout(() => {
        button.removeAttribute("data-copied");
        button.removeAttribute("data-failed");
        if (tip) tip.textContent = "";
      }, 2000));
    }

    async function copyTarget(button, target) {
      if (!button || !target) return;
      const text = target.matches("input, textarea")
        ? target.value
        : target.textContent.replace(/^\n+|\n+$/g, "");
      if (!text) return;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
        } else if (!legacyCopy(text)) {
          throw new Error("Copy failed");
        }
        report(button, true);
      } catch {
        try {
          if (legacyCopy(text)) {
            report(button, true);
            return;
          }
        } catch (_) {}
        report(button, false);
      }
    }

    if ("CommandEvent" in window) {
      document.addEventListener("command", (event) => {
        if (event.command === "--copy") {
          copyTarget(event.source, event.target);
        }
      }, true);
    } else {
      document.addEventListener("click", (event) => {
        if (event.defaultPrevented) return;
        const button = event.target.closest('button[command="--copy"]');
        if (!button) return;
        const target = document.getElementById(button.getAttribute("commandfor") || "");
        if (target) copyTarget(button, target);
      });
    }
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    let saved = "dark";
    try { saved = localStorage.getItem("img-manual-theme") || "dark"; } catch (_) {}
    applyTheme(saved);
    document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
      btn.addEventListener("click", () => applyTheme(getTheme() === "dark" ? "light" : "dark"));
    });

    document.querySelectorAll(".tier-switcher button[data-tier]").forEach(b => {
      b.addEventListener("click", () => applyTier(b.dataset.tier));
    });
    applyTier(getTier());

    initSearch();
    initMobileNav();
    initSettingsMirror();
    initWebhookBuilder();
    initCopyButtons();
    initTierMatrix();
  });
})();
