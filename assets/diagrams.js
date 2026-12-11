/* IMG v3.1.1 User Manual — Interactive SVG Plates
   Every diagram reads CSS custom properties so dark and light themes stay crisp. */

(function () {
  /* 1. MSB vs MSS Pivot Tightening Lab */
  const MSB_STATES = {
    msb: {
      title: "MSB (Conservative · Default)",
      tier: "Basic · Lite · Core · Pro v3.1.1",
      breakY: 162,
      breakLbl: "MSB Break · 64,200",
      obX: 86, obY: 152, obH: 18, obLbl: "HTF OB",
      note: "Default across all tiers in v3.1.1. Anchors the structural range to the pivot that caused the original break—widest range with fewer internal shifts.",
      tags: ["v3.1.1 Default", "Conservative"]
    },
    first: {
      title: "First Opposite Pivot (MSS · Moderate)",
      tier: "Pro only",
      breakY: 118,
      breakLbl: "MSS Break · 66,450",
      obX: 86, obY: 152, obH: 18, obLbl: "Prior OB stays intact",
      note: "Once new HTF structure confirms, moves the break line to the first opposite HTF pivot within the range (new structure low). In v3.1.1, tightening the break line leaves the prior Order Block intact and emits no Breaker until structure actually breaks.",
      tags: ["Moderate MSS", "v3.1.1 OB Kept Until Break"]
    },
    closestOpp: {
      title: "Closest Opposite Pivot (MSS · Aggressive)",
      tier: "Pro only",
      breakY: 94,
      breakLbl: "MSS Break · 67,800",
      obX: 86, obY: 152, obH: 18, obLbl: "Prior OB stays intact",
      note: "Keeps stepping the break line to the closest opposite HTF pivot within the range (new structure low). Tightening skips OB search and leaves the prior Order Block printing until an actual structure break occurs.",
      tags: ["Aggressive MSS", "v3.1.1 OB Kept Until Break"]
    },
    closest: {
      title: "Closest Pivot (MSS · Super Aggressive)",
      tier: "Pro only",
      breakY: 78,
      breakLbl: "Dual MSS · 68,600",
      obX: 86, obY: 152, obH: 18, obLbl: "Prior OB stays intact",
      note: "Applies the closest unbroken opposite pivots to both sides of the active range, updating both structural range high and low. As in all v3.1.1 MSS modes, prior Order Blocks remain untouched until price actually breaks structure.",
      tags: ["Super Aggressive MSS", "Updates Range High & Low"]
    }
  };

  function renderMsbMss(root, mode) {
    const s = MSB_STATES[mode] || MSB_STATES.msb;
    const gid = root.id || "msb";
    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 540 220" role="img" aria-label="HTF break levels comparing MSB against MSS modes">
        <defs>
          <pattern id="g-${gid}" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="var(--img-color-chart-grid)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="540" height="220" fill="url(#g-${gid})"/>
        <line x1="22" y1="36" x2="518" y2="36" stroke="var(--img-color-chart-up)" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.75"/>
        <text x="514" y="29" text-anchor="end" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="10">HTF RANGE HIGH · 70,400</text>
        <line x1="22" y1="162" x2="518" y2="162" stroke="var(--img-color-muted)" stroke-width="1" stroke-dasharray="2 4" opacity="0.5"/>
        <rect x="${s.obX}" y="${s.obY}" width="${518 - s.obX}" height="${s.obH}" fill="var(--img-color-chart-up-fill)" stroke="var(--img-color-chart-up)" stroke-width="1"/>
        <text x="512" y="${s.obY + 12}" text-anchor="end" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="9.5" font-weight="600">${s.obLbl}</text>
        <polyline points="30,174 72,130 102,162 158,74 198,118 244,56 282,94 318,44 336,78 404,36 462,66"
          fill="none" stroke="var(--img-color-text)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
        <circle cx="102" cy="162" r="${mode === "msb" ? 5 : 3.5}" fill="${mode === "msb" ? "var(--img-color-signal)" : "var(--img-color-muted)"}"/>
        <circle cx="198" cy="118" r="${mode === "first" ? 5 : 3.5}" fill="${mode === "first" ? "var(--img-color-signal)" : "var(--img-color-muted)"}"/>
        <circle cx="282" cy="94"  r="${mode === "closestOpp" ? 5 : 3.5}" fill="${mode === "closestOpp" ? "var(--img-color-signal)" : "var(--img-color-muted)"}"/>
        <circle cx="336" cy="78"  r="${mode === "closest" ? 5 : 3.5}" fill="${mode === "closest" ? "var(--img-color-signal)" : "var(--img-color-muted)"}"/>
        <line x1="22" y1="${s.breakY}" x2="518" y2="${s.breakY}" stroke="var(--img-color-signal)" stroke-width="1.8"/>
        <rect x="26" y="${s.breakY - 19}" width="150" height="16" rx="3" fill="var(--img-color-signal)"/>
        <text x="33" y="${s.breakY - 8}" fill="var(--img-color-on-signal)" font-family="var(--img-font-mono)" font-size="9.5" font-weight="700">${s.breakLbl}</text>
        <text x="102" y="182" text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="9">P0 (MSB)</text>
        <text x="198" y="138" text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="9">P1 (First)</text>
        <text x="282" y="114" text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="9">P2 (Closest)</text>
        <text x="336" y="98"  text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="9">P3</text>
      </svg>`;
    root.querySelector(".plate-readout .note").innerHTML = `<strong>${s.title}:</strong> ${s.note}`;
    root.querySelector(".plate-tags").innerHTML =
      `<span class="pill">${s.tier}</span>` + s.tags.map(t => `<span class="pill pill--good">${t}</span>`).join("");
    root.querySelectorAll(".seg-btn[data-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
  }

  /* 2. POI & Overlap Explorer (OB, Breaker, FVG, OB+FVG, BR+FVG, POI 3 hidden, Tested exclusion) */
  function renderPoiOverlap(root, state) {
    const { showFvg, mode, tested } = state;
    const isOv = mode === "overlap";
    const fvgBox = showFvg
      ? `<rect x="112" y="66" width="380" height="44" fill="var(--img-color-chart-amber-fill)" stroke="var(--img-color-signal)" stroke-width="1" stroke-dasharray="4 3"/>
         <text x="486" y="79" text-anchor="end" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="9">HTF FVG (POI 3 ON)</text>`
      : `<rect x="112" y="66" width="380" height="44" fill="none" stroke="var(--img-color-muted)" stroke-width="1" stroke-dasharray="2 5" opacity="0.45"/>
         <text x="486" y="79" text-anchor="end" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">HTF FVG tracked internally (POI 3 OFF)</text>`;

    const obLayer = !isOv
      ? `<rect x="78" y="90" width="414" height="42" fill="var(--img-color-chart-up-fill)" stroke="var(--img-color-chart-up)" stroke-width="1.2"/>
         <text x="486" y="124" text-anchor="end" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="9">FULL HTF ORDER BLOCK / BREAKER</text>`
      : `<rect x="78" y="90" width="414" height="42" fill="none" stroke="var(--img-color-chart-up)" stroke-width="1" stroke-dasharray="2 4" opacity="0.35"/>
         <rect x="112" y="90" width="380" height="20" fill="var(--img-color-chart-up-fill)" stroke="var(--img-color-chart-up)" stroke-width="1.8"/>
         <text x="486" y="103" text-anchor="end" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="9" font-weight="700">OB+FVG / BR+FVG OVERLAP</text>`;

    const testOverlay = tested
      ? `<polyline points="36,162 84,116 118,46 168,36 208,98 258,48 340,34" fill="none" stroke="var(--img-color-text)" stroke-width="2" stroke-linejoin="round"/>
         <circle cx="208" cy="98" r="5" fill="var(--img-color-chart-down)"/>
         <rect x="128" y="144" width="268" height="24" rx="4" fill="var(--img-result-warn-bg)" stroke="var(--img-result-warn-fg)" stroke-width="0.9"/>
         <text x="262" y="159" text-anchor="middle" fill="var(--img-result-warn-fg)" font-family="var(--img-font-mono)" font-size="9" font-weight="600">TESTED · Excluded from Untested POI Exits</text>`
      : `<polyline points="36,162 84,116 118,46 176,36 242,50 324,34 408,44" fill="none" stroke="var(--img-color-text)" stroke-width="2" stroke-linejoin="round"/>
         <rect x="136" y="144" width="252" height="24" rx="4" fill="var(--img-result-good-bg)" stroke="var(--img-color-chart-up)" stroke-width="0.9"/>
         <text x="262" y="159" text-anchor="middle" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="9" font-weight="600">UNTESTED · Valid Closest POI Exit Target</text>`;

    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 520 182" role="img" aria-label="Order Block, Breaker, and FVG overlap zone diagram">
        <rect width="520" height="182" fill="var(--img-color-chart-bg)"/>
        ${fvgBox}
        ${obLayer}
        ${testOverlay}
      </svg>`;

    const note = isOv && !showFvg
      ? "<strong>v3.1 behaviour:</strong> Even with <em>POI 3: Fair Value Gaps</em> unchecked, IMG Pro tracks every active HTF FVG internally so <code>OB+FVG</code> and <code>BR+FVG</code> still plot and fire signals."
      : isOv
      ? "<strong>Overlap mode:</strong> Only the intersection of the Order Block (or Breaker) and an active HTF FVG is plotted—tighter stop distances and higher-confluence zones."
      : "<strong>Full POI mode:</strong> The entire HTF Order Block or Breaker candle zone is plotted and monitored for LTF setups or exits.";
    root.querySelector(".plate-readout .note").innerHTML = note + (tested ? " Once price taps a POI, v3.1 marks it tested and skips it when calculating <em>Closest Untested HTF POI</em> exits." : "");
    root.querySelector(".plate-tags").innerHTML =
      `<span class="pill">${showFvg ? "POI 3: Visible" : "POI 3: Hidden"}</span>` +
      `<span class="pill ${tested ? "pill--warn" : "pill--good"}">${tested ? "Tested POI" : "Untested POI"}</span>`;
    root.querySelectorAll(".seg-btn[data-poimode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.poimode === mode)));
    root.querySelectorAll(".seg-btn[data-showfvg]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.showfvg === "true") === showFvg)));
    root.querySelectorAll(".seg-btn[data-tested]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.tested === "true") === tested)));
  }

  /* 3. SFP vs No SFP Required x Early Warning System */
  function renderSfpEws(root, noSfp, ews) {
    const early = ews !== "none";
    const htfBodyTop = noSfp ? 54 : 96;
    const htfBodyH = noSfp ? 76 : 48;
    const triggerX = early ? 316 : 394;
    const triggerLbl = early ? (ews === "fvg" ? "ARM ON LTF FVG (MID-HTF)" : "ARM ON LTF BREAK (MID-HTF)") : "FIRE AFTER HTF CLOSE";

    const note = !noSfp && !early
      ? "<strong>SFP Required + EWS None:</strong> Price must wick beyond the HTF liquidity pivot and close back inside on the HTF candle before LTF structure break triggers a setup."
      : !noSfp && early
      ? `<strong>SFP Required + EWS (${ews === "sb" ? "LTF Break" : "LTF FVG"}):</strong> Arms mid-HTF bar on sweep + LTF shift. If the HTF candle later closes through the pivot, the pending order is cancelled.`
      : noSfp && !early
      ? "<strong>No SFP Required + EWS None (v3.1):</strong> The HTF candle can close beyond the pivot and still trigger once the HTF bar closes and LTF shifts. The broken pivot is retired immediately after so it never fires duplicate signals."
      : `<strong>No SFP Required + EWS (${ews === "sb" ? "LTF Break" : "LTF FVG"}):</strong> Arms mid-HTF bar on sweep + LTF shift, and keeps the setup active even if the HTF candle closes beyond the pivot.`;

    const badge = !noSfp && early
      ? `<span class="pill pill--warn">Cancels if HTF closes through</span>`
      : noSfp && !early
      ? `<span class="pill pill--good">Waits HTF close · Pivot retired</span>`
      : noSfp && early
      ? `<span class="pill pill--good">Early arm · Survives HTF close</span>`
      : `<span class="pill">Wick SFP only · Waits HTF close</span>`;

    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 530 210" role="img" aria-label="SFP versus No SFP Required and Early Warning timing">
        <rect width="530" height="210" fill="var(--img-color-chart-bg)"/>
        <rect x="20" y="18" width="166" height="176" rx="6" fill="var(--img-color-surface)" stroke="var(--img-color-line)"/>
        <text x="32" y="36" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="9.5">HTF CANDLE STATE</text>
        <rect x="200" y="18" width="312" height="176" rx="6" fill="var(--img-color-surface)" stroke="var(--img-color-line)"/>
        <text x="212" y="36" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="9.5">LTF EXECUTION TIMELINE</text>
        <line x1="20" y1="82" x2="512" y2="82" stroke="var(--img-color-signal)" stroke-width="1.5" stroke-dasharray="5 4"/>
        <rect x="24" y="65" width="128" height="14" rx="3" fill="var(--img-color-surface)"/>
        <text x="28" y="75" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="9" font-weight="600">HTF LIQUIDITY PIVOT</text>
        <line x1="103" y1="44" x2="103" y2="158" stroke="var(--img-color-chart-down)" stroke-width="2"/>
        <rect x="89" y="${htfBodyTop}" width="28" height="${htfBodyH}" rx="2" fill="var(--img-color-chart-down-fill)" stroke="var(--img-color-chart-down)" stroke-width="1.6"/>
        <text x="103" y="180" text-anchor="middle" fill="var(--img-color-text)" font-family="var(--img-font-mono)" font-size="9.5">${noSfp ? "Closes BEYOND pivot" : "Wicks & closes INSIDE"}</text>
        <line x1="378" y1="44" x2="378" y2="174" stroke="var(--img-color-line-strong)" stroke-width="1.4" stroke-dasharray="3 3"/>
        <text x="378" y="185" text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="9">HTF CLOSE</text>
        <polyline points="218,120 248,62 280,104 316,136 350,118 394,144 466,162"
          fill="none" stroke="var(--img-color-text)" stroke-width="2" stroke-linejoin="round"/>
        ${ews === "fvg" ? `<rect x="292" y="106" width="52" height="18" fill="var(--img-color-chart-down-fill)" stroke="var(--img-color-chart-down)" stroke-width="1"/><text x="318" y="118" text-anchor="middle" fill="var(--img-color-chart-down)" font-family="var(--img-font-mono)" font-size="8.5">LTF FVG</text>` : ""}
        <circle cx="${triggerX}" cy="${early ? 136 : 144}" r="5.5" fill="var(--img-color-signal)"/>
        <line x1="${triggerX}" y1="${early ? 136 : 144}" x2="${triggerX}" y2="54" stroke="var(--img-color-signal)" stroke-width="1.2" stroke-dasharray="2 2"/>
        <rect x="${triggerX - 84}" y="46" width="168" height="17" rx="3" fill="var(--img-color-signal)"/>
        <text x="${triggerX}" y="58" text-anchor="middle" fill="var(--img-color-on-signal)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="700">${triggerLbl}</text>
        ${!early && noSfp ? `<rect x="414" y="88" width="88" height="30" rx="4" fill="var(--img-result-good-bg)" stroke="var(--img-color-chart-up)" stroke-width="0.9"/><text x="458" y="101" text-anchor="middle" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">Pivot retired</text><text x="458" y="112" text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="7.5">No duplicates</text>` : ""}
      </svg>`;

    root.querySelector(".plate-readout .note").innerHTML = note;
    root.querySelector(".plate-tags").innerHTML = badge;
    root.querySelectorAll(".seg-btn[data-nosfp]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.nosfp === "true") === noSfp)));
    root.querySelectorAll(".seg-btn[data-ews]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.ews === ews)));
  }

  /* 4. Gap-Fill & Execution Edge-Case Schematic */
  const GAP_CASES = {
    normal: {
      openY: 58, closeY: 76, highY: 50, lowY: 112,
      fillY: 96, fillLbl: "FILLED AT LIMIT · 100.00", fillTone: "good",
      note: "<strong>Normal limit fill:</strong> Bar opens above the long limit (100.00), wicks down through 100.00, and fills at the limit price. Same-bar take profits are deferred when intrabar order is ambiguous; stops always take priority."
    },
    gapLimit: {
      openY: 116, closeY: 84, highY: 78, lowY: 122,
      fillY: 116, fillLbl: "FILLED AT BAR OPEN · 99.10", fillTone: "warn",
      note: "<strong>Gap past limit (v3.1):</strong> Bar opens at 99.10—below the 100.00 limit, still above the 98.00 stop. A real exchange fills a resting buy limit at the opening price (99.10), not the stale 100.00 limit."
    },
    gapStop: {
      openY: 158, closeY: 138, highY: 132, lowY: 168,
      fillY: 158, fillLbl: "CANCELLED · Stop Loss Hit Before Entry", fillTone: "bad",
      note: "<strong>Gap through stop (v3.1):</strong> Bar opens at 97.40—already beyond the 98.00 stop loss before the limit could fill. The pending order is cancelled immediately with reason <code>Stop Loss Hit Before Entry</code> instead of logging a phantom fill."
    }
  };

  function renderGapFill(root, scenario) {
    const c = GAP_CASES[scenario] || GAP_CASES.normal;
    const toneColor = c.fillTone === "bad" ? "var(--img-color-chart-down)" : c.fillTone === "warn" ? "var(--img-color-signal)" : "var(--img-color-chart-up)";
    const bodyTop = Math.min(c.openY, c.closeY);
    const bodyH = Math.max(10, Math.abs(c.closeY - c.openY));

    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 520 190" role="img" aria-label="Limit order fill behavior during normal bars and opening gaps">
        <rect width="520" height="190" fill="var(--img-color-chart-bg)"/>
        <!-- Limit line -->
        <line x1="20" y1="96" x2="500" y2="96" stroke="var(--img-color-chart-up)" stroke-width="1.5" stroke-dasharray="5 4"/>
        <text x="24" y="89" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="9.5" font-weight="600">BUY LIMIT · 100.00</text>
        <!-- Stop line -->
        <line x1="20" y1="142" x2="500" y2="142" stroke="var(--img-color-chart-down)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <text x="24" y="135" fill="var(--img-color-chart-down)" font-family="var(--img-font-mono)" font-size="9.5" font-weight="600">STOP LOSS · 98.00</text>
        <!-- Prior signal bar -->
        <line x1="150" y1="42" x2="150" y2="90" stroke="var(--img-color-muted)" stroke-width="2"/>
        <rect x="138" y="52" width="24" height="28" rx="2" fill="var(--img-color-raised)" stroke="var(--img-color-muted)"/>
        <text x="150" y="34" text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">SIGNAL BAR</text>
        <!-- Next bar (gap or normal) -->
        <line x1="256" y1="${c.highY}" x2="256" y2="${c.lowY}" stroke="var(--img-color-text)" stroke-width="2"/>
        <rect x="242" y="${bodyTop}" width="28" height="${bodyH}" rx="2" fill="var(--img-color-surface)" stroke="var(--img-color-text)" stroke-width="1.6"/>
        <text x="256" y="24" text-anchor="middle" fill="var(--img-color-text)" font-family="var(--img-font-mono)" font-size="9" font-weight="600">NEXT BAR</text>
        <!-- Open tick -->
        <line x1="232" y1="${c.openY}" x2="242" y2="${c.openY}" stroke="var(--img-color-signal)" stroke-width="2.5"/>
        <text x="228" y="${c.openY + 3}" text-anchor="end" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="8.5">OPEN</text>
        <!-- Fill/cancel callout -->
        <circle cx="256" cy="${c.fillY}" r="5" fill="${toneColor}"/>
        <line x1="262" y1="${c.fillY}" x2="300" y2="${c.fillY}" stroke="${toneColor}" stroke-width="1.4"/>
        <rect x="300" y="${c.fillY - 12}" width="196" height="24" rx="4" fill="var(--img-color-surface)" stroke="${toneColor}" stroke-width="1.2"/>
        <text x="398" y="${c.fillY + 3}" text-anchor="middle" fill="${toneColor}" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">${c.fillLbl}</text>
      </svg>`;
    root.querySelector(".plate-readout .note").innerHTML = c.note;
    root.querySelectorAll(".seg-btn[data-gap]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.gap === scenario)));
  }

  /* 5. Dual Max Drawdown + Live Mode Panel */
  function renderDdLive(root, liveOn) {
    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 520 185" role="img" aria-label="Running Equity Max DD versus Closed Max DD">
        <rect width="520" height="185" fill="var(--img-color-chart-bg)"/>
        <line x1="24" y1="40" x2="484" y2="40" stroke="var(--img-color-line-strong)" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="480" y="32" text-anchor="end" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="9">PEAK EQUITY · $12,480</text>
        <polyline points="28,136 96,104 176,40 294,40 324,78 416,58 480,32"
          fill="none" stroke="var(--img-color-muted)" stroke-width="1.8" stroke-dasharray="5 3"/>
        <polyline points="28,136 68,124 96,104 142,82 176,40 224,116 258,138 294,96 324,78 378,86 416,58 480,32"
          fill="none" stroke="var(--img-color-chart-up)" stroke-width="2.2" stroke-linejoin="round"/>
        <line x1="258" y1="40" x2="258" y2="138" stroke="var(--img-color-chart-down)" stroke-width="2"/>
        <circle cx="258" cy="138" r="4.5" fill="var(--img-color-chart-down)"/>
        <rect x="170" y="146" width="176" height="18" rx="3" fill="var(--img-result-bad-bg)" stroke="var(--img-color-chart-down)" stroke-width="1"/>
        <text x="258" y="158" text-anchor="middle" fill="var(--img-result-bad-fg)" font-family="var(--img-font-mono)" font-size="9" font-weight="600">MAX DD (EQUITY) · 18.4%</text>
        <line x1="324" y1="40" x2="324" y2="78" stroke="var(--img-color-muted)" stroke-width="1.6"/>
        <circle cx="324" cy="78" r="3.5" fill="var(--img-color-muted)"/>
        <rect x="334" y="68" width="154" height="17" rx="3" fill="var(--img-color-raised)" stroke="var(--img-color-line-strong)"/>
        <text x="411" y="79" text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">Max DD (Closed) · 8.9%</text>
      </svg>`;
    const row = root.querySelector("[data-live-status-row]");
    if (row) {
      row.classList.toggle("is-live", liveOn);
      row.querySelector(".k").textContent = liveOn ? "LIVE FROM" : "SIMULATED";
      row.querySelector(".v").textContent = liveOn ? "26-12-06 00:00" : "Confirmed-bar state";
    }
    root.querySelectorAll(".seg-btn[data-live]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.live === "true") === liveOn)));
  }

  /* 6. AAVWAP v2.8 Phase & Handoff Chain */
  function renderAavwap(root, step) {
    const steps = {
      bias: {
        note: "<strong>1. Bias shift & First Anchor:</strong> Price closes through the prior anchor period's high (or low) breach level. AAVWAP flips bias bullish and anchors its First Anchor VWAP to the swing low that drove the shift.",
        hi: "bias"
      },
      tag: {
        note: "<strong>2. Pullback tag:</strong> Price retraces to tag the active anchor's OHLC4 band. AAVWAP records that pivot (or touch bar if no pivot formed) as the candidate origin for the next handoff.",
        hi: "tag"
      },
      handoff: {
        note: "<strong>3. Breakout confirms Handoff:</strong> Price closes beyond the trigger extreme established before the pullback. A fresh Handoff VWAP launches from the pullback pivot, while the previous anchor dims to Past Handoffs colour.",
        hi: "handoff"
      }
    };
    const s = steps[step] || steps.handoff;
    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 530 195" role="img" aria-label="Auto Anchored VWAP phase shift and handoff progression">
        <rect width="530" height="195" fill="var(--img-color-chart-bg)"/>
        <!-- Prior Breach Level -->
        <line x1="20" y1="126" x2="210" y2="126" stroke="var(--img-color-muted)" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="24" y="120" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">PRIOR PERIOD BREACH HIGH</text>
        <!-- Handoff Trigger Level -->
        <line x1="210" y1="78" x2="498" y2="78" stroke="var(--img-color-signal)" stroke-width="1.2" stroke-dasharray="4 3" opacity="${step === "handoff" ? 1 : 0.45}"/>
        <text x="494" y="92" text-anchor="end" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="8.5">HANDOFF TRIGGER LEVEL</text>
        <!-- Price wave -->
        <polyline points="26,158 76,168 128,118 210,78 274,116 346,62 418,38 494,46"
          fill="none" stroke="var(--img-color-text)" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- First Anchor VWAP -->
        <path d="M 76 168 Q 180 144 332 104" fill="none" stroke="${step === "handoff" ? "var(--img-color-muted)" : "var(--img-color-chart-up)"}" stroke-width="${step === "bias" ? 2.6 : 1.6}" opacity="${step === "handoff" ? 0.65 : 1}"/>
        <circle cx="76" cy="168" r="${step === "bias" ? 5.5 : 3.5}" fill="var(--img-color-chart-up)"/>
        <text x="84" y="180" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="8.5">FIRST ANCHOR</text>
        <!-- Tag point -->
        <circle cx="274" cy="116" r="${step === "tag" ? 6 : 4}" fill="var(--img-color-signal)"/>
        <text x="274" y="136" text-anchor="middle" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="8.5">BAND TAG PIVOT</text>
        <!-- Handoff Anchor VWAP -->
        ${step === "handoff" ? `<path d="M 274 116 Q 380 86 494 64" fill="none" stroke="var(--img-color-chart-up)" stroke-width="2.6"/><circle cx="332" cy="78" r="5" fill="var(--img-color-signal)"/><text x="494" y="96" text-anchor="end" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="9" font-weight="600">NEW HANDOFF VWAP →</text>` : ""}
      </svg>`;
    root.querySelector(".plate-readout .note").innerHTML = s.note;
    root.querySelectorAll(".seg-btn[data-aavwap]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.aavwap === step)));
  }

  /* 7. Trend Filter v2.1 Dual-Anchor Regime */
  function renderTrendFilter(root, regime) {
    const cfg = {
      bull: {
        shortY: 82, longY: 112, pricePts: "28,128 112,98 206,74 316,56 426,42 496,36",
        bg: "var(--img-color-chart-up-fill)", badge: "BULLISH CONFLUENCE", tone: "pill--good",
        note: "<strong>Bullish regime:</strong> Price holds above both the Short Anchor (<code>D</code>) and Long Anchor (<code>W</code>) bands. Use IMG Pro longs with trend and skip counter-trend shorts."
      },
      neutral: {
        shortY: 118, longY: 74, pricePts: "28,88 124,106 218,86 318,104 422,90 496,98",
        bg: "var(--img-color-chart-amber-fill)", badge: "NEUTRAL / CHOP", tone: "pill--warn",
        note: "<strong>Neutral regime:</strong> Price sits between the Short Anchor (<code>D</code>) and Long Anchor (<code>W</code>) bands because the two periods disagree. Set <em>Signals = Trends</em> to suppress signals during chop."
      },
      bear: {
        shortY: 108, longY: 66, pricePts: "28,54 118,84 218,118 326,136 426,150 496,158",
        bg: "var(--img-color-chart-down-fill)", badge: "BEARISH CONFLUENCE", tone: "pill--bad",
        note: "<strong>Bearish regime:</strong> Price trades below both Short (<code>D</code>) and Long (<code>W</code>) anchors. Pair with IMG Pro short setups and Range Extreme sweeps."
      }
    }[regime] || {};
    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 520 185" role="img" aria-label="Trend Filter Short and Long anchor regime diagram">
        <rect width="520" height="185" fill="var(--img-color-chart-bg)"/>
        <rect x="20" y="18" width="480" height="150" rx="6" fill="${cfg.bg}"/>
        <line x1="24" y1="${cfg.longY}" x2="496" y2="${cfg.longY}" stroke="var(--img-color-signal)" stroke-width="2"/>
        <text x="492" y="${cfg.longY - 6}" text-anchor="end" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="9" font-weight="600">LONG ANCHOR (W)</text>
        <line x1="24" y1="${cfg.shortY}" x2="496" y2="${cfg.shortY}" stroke="var(--img-color-chart-up)" stroke-width="1.8" stroke-dasharray="5 3"/>
        <text x="28" y="${cfg.shortY - 6}" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="9" font-weight="600">SHORT ANCHOR (D)</text>
        <polyline points="${cfg.pricePts}" fill="none" stroke="var(--img-color-text)" stroke-width="2.3" stroke-linejoin="round"/>
      </svg>`;
    root.querySelector(".plate-readout .note").innerHTML = cfg.note;
    root.querySelector(".plate-tags").innerHTML = `<span class="pill ${cfg.tone}">${cfg.badge}</span>`;
    root.querySelectorAll(".seg-btn[data-tf]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tf === regime)));
  }

  /* 8. LTF Break Types, Entry Modes & Filters (concepts.html#ltf-entries) */
  const ENTRY_MODES = {
    ob: {
      y: 136, label: "OB LIMIT · 67,420", tier: "Pro default", stopDist: "0.72%",
      note: "<strong>OB (Pro default):</strong> Places a limit order at the LTF Order Block that drove the structure break—deepest retracement, tightest stop distance, highest R:R when filled."
    },
    breaker: {
      y: 114, label: "BREAKER LIMIT · 67,640", tier: "Core default · Pro", stopDist: "1.04%",
      note: "<strong>Breaker (Core default):</strong> Places a limit order at the LTF Breaker zone formed right before the break. Balances fill rate and stop distance."
    },
    msb: {
      y: 94, label: "MSB LEVEL LIMIT · 67,840", tier: "Lite default · Core · Pro", stopDist: "1.34%",
      note: "<strong>MSB Level (Lite default):</strong> Places a limit order right on the LTF breakout line. Higher fill rate than OB/Breaker with a slightly wider stop."
    },
    market: {
      y: 66, label: "MARKET ON CLOSE · 68,120", tier: "Lite · Core · Pro", stopDist: "1.75%",
      note: "<strong>Market Entry On Signal:</strong> Enters immediately at bar close once LTF structure confirms. Zero missed fills, widest stop distance, pays taker fee."
    }
  };

  function renderLtfEntries(root, mode, showFvg, showDisc) {
    const e = ENTRY_MODES[mode] || ENTRY_MODES.ob;
    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 530 205" role="img" aria-label="LTF entry modes comparing OB, Breaker, MSB Level, and Market entry">
        <rect width="530" height="205" fill="var(--img-color-chart-bg)"/>
        ${showDisc ? `<rect x="20" y="102" width="490" height="88" fill="var(--img-color-chart-up-fill)" opacity="0.55"/><line x1="20" y1="102" x2="510" y2="102" stroke="var(--img-color-muted)" stroke-width="1" stroke-dasharray="4 4"/><text x="504" y="96" text-anchor="end" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">HTF EQ 50% (DISCOUNT BELOW)</text>` : ""}
        <!-- OB zone -->
        <rect x="124" y="132" width="174" height="22" fill="var(--img-color-chart-up-fill)" stroke="var(--img-color-chart-up)" stroke-width="${mode === "ob" ? 1.8 : 0.8}" opacity="${mode === "ob" ? 1 : 0.45}"/>
        <!-- Breaker zone -->
        <rect x="72" y="106" width="184" height="18" fill="var(--img-color-chart-amber-fill)" stroke="var(--img-color-signal)" stroke-width="${mode === "breaker" ? 1.8 : 0.8}" opacity="${mode === "breaker" ? 1 : 0.45}"/>
        <!-- FVG zone -->
        ${showFvg ? `<rect x="118" y="72" width="116" height="20" fill="var(--img-color-chart-up-fill)" stroke="var(--img-color-chart-up)" stroke-width="1" stroke-dasharray="3 2"/>` : ""}
        <!-- LTF MSB line -->
        <line x1="26" y1="94" x2="346" y2="94" stroke="var(--img-color-muted)" stroke-width="1.2" stroke-dasharray="3 3"/>
        <text x="28" y="88" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">LTF BREAK LEVEL</text>
        <!-- Stop Loss line -->
        <line x1="20" y1="176" x2="510" y2="176" stroke="var(--img-color-chart-down)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="26" y="170" fill="var(--img-color-chart-down)" font-family="var(--img-font-mono)" font-size="8.5">STOP LOSS · 66,935</text>
        <!-- LTF price wave (drawn before zone labels) -->
        <polyline points="30,122 72,126 102,94 140,174 176,120 218,64 268,116 322,46"
          fill="none" stroke="var(--img-color-text)" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Zone labels positioned in wave-free areas -->
        <text x="292" y="146" text-anchor="end" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">LTF OB</text>
        <text x="250" y="118" text-anchor="end" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">LTF BREAKER</text>
        ${showFvg ? `<text x="124" y="85" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">LTF FVG ✓</text>` : ""}
        <!-- Active Entry Line -->
        <line x1="218" y1="${e.y}" x2="510" y2="${e.y}" stroke="var(--img-color-signal)" stroke-width="1.8"/>
        <circle cx="218" cy="${e.y}" r="5" fill="var(--img-color-signal)"/>
        <rect x="332" y="${e.y - 11}" width="172" height="20" rx="3" fill="var(--img-color-signal)"/>
        <text x="418" y="${e.y + 2}" text-anchor="middle" fill="var(--img-color-on-signal)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="700">${e.label}</text>
      </svg>`;
    root.querySelector(".plate-readout .note").innerHTML = e.note + (showFvg ? " <strong>Require FVG ON:</strong> checks for an LTF imbalance inside the setup or breakout bar before validating." : "") + (showDisc ? " <strong>Prem/Disc 50%:</strong> longs qualify only in the lower half of the HTF range." : "");
    root.querySelector(".plate-tags").innerHTML = `<span class="pill">${e.tier}</span><span class="pill">Stop distance: ${e.stopDist}</span>`;
    root.querySelectorAll(".seg-btn[data-emode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.emode === mode)));
    root.querySelectorAll(".seg-btn[data-efvg]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.efvg === "true") === showFvg)));
    root.querySelectorAll(".seg-btn[data-edisc]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.edisc === "true") === showDisc)));
  }

  /* 9. Stepped Partial Exits + Split POI / Range Extreme + Opposite Signal (concepts.html#exits-partials) */
  function renderExitsPartials(root, mode) {
    const cfg = {
      split: {
        title: "v3.1 Split Exits (33% at 1.5R + 33% at HTF POI + 33% at Range Extreme)",
        note: "<strong>Sorted closest-to-furthest:</strong> v3.1 lets you combine fixed R:R partials with independent <code>Exit at Untested HTF POI</code> and <code>Exit at Range Extreme</code> percentages. Choosing <code>33%</code> uses exact <code>100/3%</code> sizing with shared <code>closeTol</code> promotion so the third exit closes 100% with zero dust units left open.",
        oppLine: "",
        boxEnd: 334
      },
      opp: {
        title: "Opposite Signal Exit trumps unhit partials",
        note: "<strong>Opposite Signal Exit:</strong> TP1 (33%) fills at 1.5R, then a valid opposite setup prints before the HTF POI or Range Extreme is reached. The indicator closes the remaining 67% balance immediately at bar close and cancels unhit targets.",
        oppLine: `<line x1="258" y1="24" x2="258" y2="178" stroke="var(--img-color-chart-down)" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="258" cy="96" r="5.5" fill="var(--img-color-chart-down)"/><rect x="166" y="138" width="194" height="22" rx="4" fill="var(--img-result-bad-bg)" stroke="var(--img-color-chart-down)"/><text x="263" y="152" text-anchor="middle" fill="var(--img-result-bad-fg)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">OPPOSITE SIGNAL · Closes 67%</text>`,
        boxEnd: 258
      },
      lite: {
        title: "Lite / Core: Single R:R Target or R:R = 0 Signal-Only Mode",
        note: "<strong>Lite &amp; Core v3.1:</strong> The 1st Partial % input is hidden. Set <code>At R:R &gt; 0</code> to exit 100% at that target, or leave <code>At R:R = 0</code> for signal-only mode with zero bar-0 partial errors. On Pro, setting <code>% &gt; 0</code> with <code>R:R = 0</code> skips that leg and prints an orange <code>#312</code> warning banner.",
        oppLine: "",
        boxEnd: 224
      }
    }[mode] || {};

    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 530 198" role="img" aria-label="Stepped R:R partial exits and split HTF POI and Range Extreme exits">
        <rect width="530" height="198" fill="var(--img-color-chart-bg)"/>
        <!-- Stepped R:R profit shade -->
        <rect x="74" y="${mode === "lite" ? 96 : 36}" width="${cfg.boxEnd - 74}" height="${mode === "lite" ? 50 : 110}" fill="var(--img-color-chart-up-fill)" opacity="0.55"/>
        <!-- Risk shade -->
        <rect x="74" y="146" width="${cfg.boxEnd - 74}" height="28" fill="var(--img-color-chart-down-fill)" opacity="0.7"/>
        <!-- Levels -->
        <line x1="24" y1="36" x2="506" y2="36" stroke="var(--img-color-signal)" stroke-width="1.3" stroke-dasharray="4 3" opacity="${mode === "lite" ? 0.3 : 1}"/>
        <text x="504" y="30" text-anchor="end" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">HTF RANGE EXTREME · ${mode === "split" ? "TP3 (Balance)" : "Target"}</text>
        <line x1="24" y1="68" x2="506" y2="68" stroke="var(--img-color-chart-up)" stroke-width="1.3" stroke-dasharray="4 3" opacity="${mode === "lite" ? 0.3 : 1}"/>
        <text x="504" y="62" text-anchor="end" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="8.5">CLOSEST UNTESTED HTF POI · 33%</text>
        <line x1="24" y1="98" x2="506" y2="98" stroke="var(--img-color-chart-up)" stroke-width="1.3" stroke-dasharray="3 3"/>
        <text x="504" y="92" text-anchor="end" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="8.5">${mode === "lite" ? "FIXED R:R TARGET · 100%" : "TP1 FIXED 1.5R · 33%"}</text>
        <line x1="24" y1="146" x2="506" y2="146" stroke="var(--img-color-text)" stroke-width="1.2"/>
        <text x="28" y="141" fill="var(--img-color-text)" font-family="var(--img-font-mono)" font-size="8.5">ENTRY</text>
        <line x1="24" y1="174" x2="506" y2="174" stroke="var(--img-color-chart-down)" stroke-width="1.2"/>
        <text x="28" y="185" fill="var(--img-color-chart-down)" font-family="var(--img-font-mono)" font-size="8.5">STOP LOSS</text>
        <!-- Price path kept clear of right-aligned TP labels -->
        <polyline points="32,158 74,146 124,120 168,98 208,112 ${mode === "opp" ? "258,96 306,134 364,150" : "254,68 296,78 334,36"}"
          fill="none" stroke="var(--img-color-text)" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="168" cy="98" r="4.5" fill="var(--img-color-chart-up)"/>
        ${mode === "split" ? `<circle cx="254" cy="68" r="4.5" fill="var(--img-color-chart-up)"/><circle cx="334" cy="36" r="5" fill="var(--img-color-signal)"/>` : ""}
        ${cfg.oppLine}
      </svg>`;
    root.querySelector(".plate-readout .note").innerHTML = cfg.note;
    root.querySelectorAll(".seg-btn[data-exitmode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.exitmode === mode)));
  }

  /* 10. Pending-Limit Supersede & Unentered Invalidations (concepts.html#invalidations) */
  function renderInvalidations(root, kind) {
    const cfg = {
      supersede: {
        badge: "New v3.1 · Cancel-before-Entry",
        note: "<strong>Pending-limit supersede (v3.1):</strong> Under <code>Max Longs = 1</code>, Limit #1 stays unfilled while price moves on and prints a fresher Long Setup (#2). IMG v3.1 cancels Limit #1 (<code>Replaced by Newer Long Setup</code>) first and then places Limit #2—preserving cancel-before-entry webhook order. Already-filled positions and same-bar-filling limits are never superseded.",
        svg: `
          <rect x="64" y="114" width="160" height="32" fill="none" stroke="var(--img-color-muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="72" y="133" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">OLD LIMIT #1 (CANCELLED)</text>
          <circle cx="224" cy="128" r="5" fill="var(--img-color-muted)"/>
          <rect x="260" y="70" width="218" height="32" fill="var(--img-color-chart-up-fill)" stroke="var(--img-color-chart-up)" stroke-width="1.6"/>
          <text x="270" y="90" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="9" font-weight="600">NEW LIMIT #2 (ACTIVE)</text>
          <polyline points="26,154 78,108 144,98 224,78 264,54 342,84 442,38" fill="none" stroke="var(--img-color-text)" stroke-width="2.2" stroke-linejoin="round"/>
          <line x1="224" y1="24" x2="224" y2="174" stroke="var(--img-color-signal)" stroke-width="1.2" stroke-dasharray="3 3"/>
          <rect x="130" y="18" width="192" height="18" rx="3" fill="var(--img-color-signal)"/>
          <text x="226" y="30" text-anchor="middle" fill="var(--img-color-on-signal)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="700">1. CANCEL #1 → 2. ARM #2</text>`
      },
      oppSfp: {
        badge: "Section 7 · Opposite HTF SFP",
        note: "<strong>Opposite HTF SFP before entry:</strong> Long Limit #1 is waiting for a pullback fill, but HTF prints a confirmed bearish SFP at an opposing liquidity pivot first. Because HTF SFP confirmed on the previous bar, it cancels the resting limit immediately.",
        svg: `
          <line x1="24" y1="54" x2="506" y2="54" stroke="var(--img-color-chart-down)" stroke-width="1.4" stroke-dasharray="4 3"/>
          <text x="500" y="48" text-anchor="end" fill="var(--img-color-chart-down)" font-family="var(--img-font-mono)" font-size="8.5">OPPOSITE HTF LIQUIDITY PIVOT</text>
          <rect x="64" y="122" width="216" height="28" fill="none" stroke="var(--img-color-muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="72" y="140" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">PENDING LONG LIMIT (CANCELLED)</text>
          <polyline points="26,158 92,102 184,78 242,40 280,82 356,144 452,162" fill="none" stroke="var(--img-color-text)" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="280" cy="134" r="5.5" fill="var(--img-color-chart-down)"/>
          <rect x="296" y="122" width="194" height="24" rx="4" fill="var(--img-result-bad-bg)" stroke="var(--img-color-chart-down)"/>
          <text x="393" y="137" text-anchor="middle" fill="var(--img-result-bad-fg)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">Bearish HTF SFP → Cancelled</text>`
      },
      msBreak: {
        badge: "Section 7 · HTF MS Break",
        note: "<strong>HTF MS Break invalidation:</strong> While a long limit waits unfilled, HTF closes below the active bullish break line and flips market structure bearish. Pending limits tied to the old range cancel with reason <code>MS Break</code>.",
        svg: `
          <line x1="24" y1="128" x2="506" y2="128" stroke="var(--img-color-signal)" stroke-width="1.5" stroke-dasharray="5 3"/>
          <text x="28" y="121" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">BULLISH HTF BREAK LEVEL</text>
          <rect x="64" y="88" width="206" height="26" fill="none" stroke="var(--img-color-muted)" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="72" y="105" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">UNFILLED LIMIT (INVALIDATED)</text>
          <polyline points="26,110 92,66 176,78 244,104 286,154 416,166" fill="none" stroke="var(--img-color-text)" stroke-width="2.2" stroke-linejoin="round"/>
          <circle cx="286" cy="154" r="5.5" fill="var(--img-color-chart-down)"/>
          <rect x="304" y="142" width="186" height="24" rx="4" fill="var(--img-result-bad-bg)" stroke="var(--img-color-chart-down)"/>
          <text x="397" y="157" text-anchor="middle" fill="var(--img-result-bad-fg)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">HTF Flips Bearish · Cancelled</text>`
      }
    }[kind] || {};
    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 530 186" role="img" aria-label="Pending limit supersede and invalidation rules">
        <rect width="530" height="186" fill="var(--img-color-chart-bg)"/>
        ${cfg.svg}
      </svg>`;
    root.querySelector(".plate-readout .note").innerHTML = cfg.note;
    root.querySelector(".plate-tags").innerHTML = `<span class="pill pill--good">${cfg.badge}</span>`;
    root.querySelectorAll(".seg-btn[data-inv]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.inv === kind)));
  }

  /* 11. Position Sizing, Leverage Cap, Fees & Move SL to BE (concepts.html#position-sizing) */
  function renderPositionSizing(root) {
    const cap = Number(root.querySelector("[data-ps-cap]").value) || 10000;
    const riskPct = Number(root.querySelector("[data-ps-risk]").value) || 2;
    const stopPct = Math.max(0.1, Number(root.querySelector("[data-ps-stop]").value) || 1.2);
    const lev = Math.max(1, Number(root.querySelector("[data-ps-lev]").value) || 100);
    const feePct = Math.max(0, Number(root.querySelector("[data-ps-fee]").value) || 0.06);
    const beR = Number(root.querySelector("[data-ps-be]").value) || 2;

    const riskDollars = cap * (riskPct / 100);
    // Entry fee + stop exit taker fee reduce effective size slightly so stop-out stays inside risk budget
    const denom = (stopPct / 100) + (2 * feePct / 100);
    const rawNotional = riskDollars / denom;
    const maxNotional = cap * lev;
    const finalNotional = Math.min(rawNotional, maxNotional);
    const capped = rawNotional > maxNotional;
    const estLoss = finalNotional * denom;
    const beMovePct = stopPct * beR;

    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 530 176" role="img" aria-label="Position sizing, stop distance, and move SL to breakeven geometry">
        <rect width="530" height="176" fill="var(--img-color-chart-bg)"/>
        <!-- Entry, Stop, BE Trigger bars -->
        <line x1="24" y1="42" x2="506" y2="42" stroke="var(--img-color-chart-up)" stroke-width="1.4" stroke-dasharray="4 3"/>
        <text x="502" y="34" text-anchor="end" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="9" font-weight="600">BE TRIGGER (+${beR}R · +${beMovePct.toFixed(2)}%)</text>
        <line x1="24" y1="108" x2="506" y2="108" stroke="var(--img-color-signal)" stroke-width="1.6"/>
        <text x="28" y="99" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="9" font-weight="600">ENTRY · Notional $${Math.round(finalNotional).toLocaleString()}</text>
        <line x1="24" y1="146" x2="506" y2="146" stroke="var(--img-color-chart-down)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="28" y="160" fill="var(--img-color-chart-down)" font-family="var(--img-font-mono)" font-size="9">STOP LOSS (-${stopPct.toFixed(2)}% + SL Ticks) · Risk ~$${estLoss.toFixed(0)} incl. fees</text>
        <!-- Path kept strictly below Entry label on left and below BE Trigger label on right -->
        <polyline points="38,132 198,108 242,82 282,42 346,70 416,52" fill="none" stroke="var(--img-color-text)" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="282" cy="42" r="4.5" fill="var(--img-color-chart-up)"/>
        <polygon points="282,101 289,108 282,115 275,108" fill="var(--img-color-signal)"/>
        <rect x="298" y="96" width="196" height="22" rx="4" fill="var(--img-color-surface)" stroke="var(--img-color-signal)"/>
        <text x="396" y="110" text-anchor="middle" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">SL MOVED TO ENTRY (BE)</text>
      </svg>`;

    root.querySelector(".plate-readout .note").innerHTML =
      `<strong>Position Size: $${Math.round(finalNotional).toLocaleString()}</strong> (${(finalNotional / cap).toFixed(1)}× effective leverage${capped ? " — <strong>capped by Max Leverage</strong>" : ""}). Sizing automatically reserves both entry and stop-exit fees so a stop-out loses ~$${estLoss.toFixed(0)} (${(estLoss / cap * 100).toFixed(2)}% of capital). When price hits +${beR}R, Stop Loss moves to Entry.`;
    root.querySelector(".plate-tags").innerHTML =
      `<span class="pill">Risk budget: $${riskDollars.toFixed(0)}</span>` +
      `<span class="pill ${capped ? "pill--warn" : "pill--good"}">${capped ? "Leverage capped" : "Full risk sized"}</span>`;
  }

  /* 12. Sessions, Day Filter & Session-End Cancellation (concepts.html#sessions) */
  function renderSessions(root, autoClose) {
    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 530 170" role="img" aria-label="Trading session window, unfilled limit cancellation, and auto close">
        <rect width="530" height="170" fill="var(--img-color-chart-bg)"/>
        <!-- Session shaded band -->
        <rect x="110" y="20" width="236" height="128" fill="var(--img-color-chart-up-fill)" stroke="var(--img-color-chart-up)" stroke-width="1" stroke-dasharray="3 3"/>
        <text x="228" y="36" text-anchor="middle" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="9.5" font-weight="600">ACTIVE SESSION (06:00–17:00 UTC)</text>
        <text x="64" y="36" text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">OUTSIDE</text>
        <text x="438" y="36" text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">AFTER WINDOW</text>
        <!-- Filled trade line -->
        <line x1="154" y1="74" x2="${autoClose ? 346 : 494}" y2="74" stroke="var(--img-color-chart-up)" stroke-width="2.2"/>
        <circle cx="154" cy="74" r="4.5" fill="var(--img-color-chart-up)"/>
        <text x="164" y="66" fill="var(--img-color-text)" font-family="var(--img-font-mono)" font-size="8.5">FILLED POSITION</text>
        ${autoClose
          ? `<circle cx="346" cy="74" r="5.5" fill="var(--img-color-signal)"/><rect x="358" y="62" width="144" height="22" rx="4" fill="var(--img-result-warn-bg)" stroke="var(--img-color-signal)"/><text x="430" y="76" text-anchor="middle" fill="var(--img-result-warn-fg)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">Session Close Exit</text>`
          : `<text x="492" y="66" text-anchor="end" fill="var(--img-color-chart-up)" font-family="var(--img-font-mono)" font-size="8.5">STAYS OPEN →</text>`}
        <!-- Unfilled pending limit -->
        <line x1="210" y1="118" x2="346" y2="118" stroke="var(--img-color-muted)" stroke-width="1.8" stroke-dasharray="4 3"/>
        <circle cx="346" cy="118" r="5" fill="var(--img-color-chart-down)"/>
        <text x="210" y="110" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">UNFILLED LIMIT</text>
        <rect x="358" y="106" width="150" height="22" rx="4" fill="var(--img-result-bad-bg)" stroke="var(--img-color-chart-down)"/>
        <text x="433" y="120" text-anchor="middle" fill="var(--img-result-bad-fg)" font-family="var(--img-font-mono)" font-size="8" font-weight="600">Always cancels at end</text>
      </svg>`;
    root.querySelector(".plate-readout .note").innerHTML = autoClose
      ? "<strong>Auto Close Positions ON:</strong> Open positions force-close at the last scheduled bar of the session window (<code>Session Close</code>), and unfilled limits cancel automatically."
      : "<strong>Auto Close Positions OFF:</strong> Open filled positions stay live overnight with their stops/TPs intact, while <strong>unfilled pending limits still cancel</strong> at session end (v3.1 looks one scheduled bar ahead).";
    root.querySelectorAll(".seg-btn[data-sclose]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.sclose === "true") === autoClose)));
  }

  /* 13. Optimizer v2 — 5-Priority Pareto Frontier Explorer (optimizer.html#priorities) */
  const OPT_PRIORITIES = {
    balanced: { cap: 30, label: "Balanced", winner: 2, desc: "Best return among qualified setups with drawdown under 30%." },
    safer:    { cap: 20, label: "Safer", winner: 1, desc: "Best return among qualified setups with drawdown under 20%." },
    prop:     { cap: 10, label: "Prop Firms", winner: 0, desc: "Strict prop-firm cap: ≤8–10% Equity DD and ≤4–5% Daily DD." },
    maxret:   { cap: 50, label: "Max Return", winner: 3, desc: "Highest qualified return across all passing setups (≤50% DD cap)." },
    winrate:  { cap: 30, label: "Win Rate", winner: 1, desc: "Highest win rate among profitable, drawdown-capped setups." }
  };

  function renderOptimizerFrontier(root, prio, ddMode) {
    const p = OPT_PRIORITIES[prio] || OPT_PRIORITIES.balanced;
    const shift = ddMode === "closed" ? -4.5 : 0;
    const pts = [
      { name: "BTC 15m/4h", dd: Math.max(3, 8.4 + shift),   ret: 64,  wr: "64%", pos: "below" },
      { name: "BTC 1h/12h", dd: Math.max(6, 17.8 + shift),  ret: 148, wr: "68%", pos: "above" },
      { name: "BTC 1h/1D",  dd: Math.max(9, 26.2 + shift),  ret: 274, wr: "59%", pos: "below" },
      { name: "SOL 15m/4h", dd: Math.max(14, 41.5 + shift), ret: 460, wr: "53%", pos: "above" }
    ];
    const xOf = dd => 48 + (dd / 55) * 442;
    const yOf = ret => 176 - (Math.log10(ret) / Math.log10(600)) * 124;
    const capX = xOf(p.cap);
    const capText = `${p.label.toUpperCase()} CAP (${p.cap}%)`;
    const capPillW = capText.length * 5.8 + 14;
    const capPillX = Math.max(48, Math.min(508 - capPillW, capX - capPillW / 2));
    const poly = pts.map(pt => `${xOf(pt.dd).toFixed(1)},${yOf(pt.ret).toFixed(1)}`).join(" ");

    root.querySelector(".plate-canvas").innerHTML = `
      <svg viewBox="0 0 530 214" role="img" aria-label="Optimizer v2 Pareto frontier showing return versus drawdown by priority">
        <rect width="530" height="214" fill="var(--img-color-chart-bg)"/>
        <!-- Qualified zone -->
        <rect x="48" y="34" width="${Math.max(10, capX - 48)}" height="142" fill="var(--img-color-chart-up-fill)" opacity="0.38"/>
        <line x1="${capX}" y1="26" x2="${capX}" y2="176" stroke="var(--img-color-signal)" stroke-width="1.5" stroke-dasharray="4 3"/>
        <!-- Cap badge parked in dedicated top header band above plot -->
        <rect x="${capPillX.toFixed(1)}" y="8" width="${capPillW.toFixed(1)}" height="17" rx="3" fill="var(--img-color-surface)" stroke="var(--img-color-signal)" stroke-width="1"/>
        <text x="${(capPillX + capPillW / 2).toFixed(1)}" y="19.5" text-anchor="middle" fill="var(--img-color-signal-text)" font-family="var(--img-font-mono)" font-size="8.5" font-weight="600">${capText}</text>
        <!-- Axes -->
        <line x1="48" y1="176" x2="504" y2="176" stroke="var(--img-color-line-strong)"/>
        <line x1="48" y1="34" x2="48" y2="176" stroke="var(--img-color-line-strong)"/>
        <text x="276" y="199" text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="9">${ddMode === "equity" ? "RUNNING EQUITY MAX DD (%)" : "CLOSED MAX DD (%)"}</text>
        <text x="16" y="106" transform="rotate(-90 16 106)" text-anchor="middle" fill="var(--img-color-muted)" font-family="var(--img-font-mono)" font-size="8.5">RETURN (LOG)</text>
        <!-- Light background trials -->
        <circle cx="152" cy="142" r="2.5" fill="var(--img-color-muted)" opacity="0.45"/>
        <circle cx="198" cy="128" r="2.5" fill="var(--img-color-muted)" opacity="0.45"/>
        <circle cx="240" cy="116" r="2.5" fill="var(--img-color-muted)" opacity="0.45"/>
        <circle cx="316" cy="108" r="2.5" fill="var(--img-color-muted)" opacity="0.45"/>
        <circle cx="364" cy="96"  r="2.5" fill="var(--img-color-muted)" opacity="0.45"/>
        <!-- Pareto frontier line -->
        <polyline points="${poly}" fill="none" stroke="var(--img-color-chart-up)" stroke-width="1.8"/>
        ${pts.map((pt, idx) => {
          const cx = xOf(pt.dd), cy = yOf(pt.ret);
          const isWin = idx === p.winner;
          const ok = pt.dd <= p.cap;
          const label = `${pt.name} (+${pt.ret}%)`;
          const lw = label.length * 5.2 + 10;
          let lx = Math.max(52, Math.min(502 - lw, cx - lw / 2));
          if (ok) {
            if (capX - 52 >= lw + 6) lx = Math.min(lx, capX - lw - 6);
            else lx = Math.min(502 - lw, capX + 8);
          } else {
            lx = Math.max(lx, capX + 6);
          }
          const ly = pt.pos === "above" ? cy - 23 : cy + 11;
          return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${isWin ? 7 : 4.5}" fill="${isWin ? "var(--img-color-signal)" : ok ? "var(--img-color-chart-up)" : "var(--img-color-muted)"}" stroke="${isWin ? "var(--img-color-text)" : "none"}" stroke-width="1.5"/>
            <rect x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" width="${lw.toFixed(1)}" height="14" rx="2.5" fill="var(--img-color-chart-bg)" fill-opacity="0.95"/>
            <text x="${(lx + lw / 2).toFixed(1)}" y="${(ly + 10).toFixed(1)}" text-anchor="middle" fill="${isWin ? "var(--img-color-signal-text)" : "var(--img-color-muted)"}" font-family="var(--img-font-mono)" font-size="8.2" font-weight="${isWin ? 700 : 500}">${label}</text>`;
        }).join("")}
      </svg>`;
    const w = pts[p.winner];
    root.querySelector(".plate-readout .note").innerHTML = `<strong>${p.label} priority:</strong> ${p.desc} Selected leader: <strong>${w.name}</strong> (+${w.ret}% return, ${w.dd.toFixed(1)}% ${ddMode === "equity" ? "Running Equity" : "Closed"} DD, ${w.wr} win rate).`;
    root.querySelector(".plate-tags").innerHTML = `<span class="pill pill--good">${ddMode === "equity" ? "Running Equity DD (Default)" : "Closed DD"}</span><span class="pill">Cap ≤ ${p.cap}%</span>`;
    root.querySelectorAll(".seg-btn[data-prio]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.prio === prio)));
    root.querySelectorAll(".seg-btn[data-optdd]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.optdd === ddMode)));
  }

  function bootDiagrams() {
    document.querySelectorAll("[data-plate='msb-mss']").forEach(el => {
      let mode = "msb";
      renderMsbMss(el, mode);
      el.querySelectorAll(".seg-btn[data-mode]").forEach(b => b.addEventListener("click", () => { mode = b.dataset.mode; renderMsbMss(el, mode); }));
    });
    document.querySelectorAll("[data-plate='poi-overlap']").forEach(el => {
      const state = { showFvg: false, mode: "overlap", tested: false };
      renderPoiOverlap(el, state);
      el.querySelectorAll(".seg-btn[data-poimode]").forEach(b => b.addEventListener("click", () => { state.mode = b.dataset.poimode; renderPoiOverlap(el, state); }));
      el.querySelectorAll(".seg-btn[data-showfvg]").forEach(b => b.addEventListener("click", () => { state.showFvg = b.dataset.showfvg === "true"; renderPoiOverlap(el, state); }));
      el.querySelectorAll(".seg-btn[data-tested]").forEach(b => b.addEventListener("click", () => { state.tested = b.dataset.tested === "true"; renderPoiOverlap(el, state); }));
    });
    document.querySelectorAll("[data-plate='sfp-ews']").forEach(el => {
      let noSfp = true, ews = "none";
      renderSfpEws(el, noSfp, ews);
      el.querySelectorAll(".seg-btn[data-nosfp]").forEach(b => b.addEventListener("click", () => { noSfp = b.dataset.nosfp === "true"; renderSfpEws(el, noSfp, ews); }));
      el.querySelectorAll(".seg-btn[data-ews]").forEach(b => b.addEventListener("click", () => { ews = b.dataset.ews; renderSfpEws(el, noSfp, ews); }));
    });
    document.querySelectorAll("[data-plate='gap-fill']").forEach(el => {
      let sc = "normal";
      renderGapFill(el, sc);
      el.querySelectorAll(".seg-btn[data-gap]").forEach(b => b.addEventListener("click", () => { sc = b.dataset.gap; renderGapFill(el, sc); }));
    });
    document.querySelectorAll("[data-plate='dd-live']").forEach(el => {
      let liveOn = true;
      renderDdLive(el, liveOn);
      el.querySelectorAll(".seg-btn[data-live]").forEach(b => b.addEventListener("click", () => { liveOn = b.dataset.live === "true"; renderDdLive(el, liveOn); }));
    });
    document.querySelectorAll("[data-plate='aavwap-handoff']").forEach(el => {
      let step = "handoff";
      renderAavwap(el, step);
      el.querySelectorAll(".seg-btn[data-aavwap]").forEach(b => b.addEventListener("click", () => { step = b.dataset.aavwap; renderAavwap(el, step); }));
    });
    document.querySelectorAll("[data-plate='trend-filter']").forEach(el => {
      let regime = "bull";
      renderTrendFilter(el, regime);
      el.querySelectorAll(".seg-btn[data-tf]").forEach(b => b.addEventListener("click", () => { regime = b.dataset.tf; renderTrendFilter(el, regime); }));
    });
    document.querySelectorAll("[data-plate='ltf-entries']").forEach(el => {
      let mode = "ob", showFvg = true, showDisc = false;
      renderLtfEntries(el, mode, showFvg, showDisc);
      el.querySelectorAll(".seg-btn[data-emode]").forEach(b => b.addEventListener("click", () => { mode = b.dataset.emode; renderLtfEntries(el, mode, showFvg, showDisc); }));
      el.querySelectorAll(".seg-btn[data-efvg]").forEach(b => b.addEventListener("click", () => { showFvg = b.dataset.efvg === "true"; renderLtfEntries(el, mode, showFvg, showDisc); }));
      el.querySelectorAll(".seg-btn[data-edisc]").forEach(b => b.addEventListener("click", () => { showDisc = b.dataset.edisc === "true"; renderLtfEntries(el, mode, showFvg, showDisc); }));
    });
    document.querySelectorAll("[data-plate='exits-partials']").forEach(el => {
      let mode = "split";
      renderExitsPartials(el, mode);
      el.querySelectorAll(".seg-btn[data-exitmode]").forEach(b => b.addEventListener("click", () => { mode = b.dataset.exitmode; renderExitsPartials(el, mode); }));
    });
    document.querySelectorAll("[data-plate='invalidations']").forEach(el => {
      let kind = "supersede";
      renderInvalidations(el, kind);
      el.querySelectorAll(".seg-btn[data-inv]").forEach(b => b.addEventListener("click", () => { kind = b.dataset.inv; renderInvalidations(el, kind); }));
    });
    document.querySelectorAll("[data-plate='position-sizing']").forEach(el => {
      const update = () => renderPositionSizing(el);
      el.querySelectorAll("input").forEach(inp => inp.addEventListener("input", update));
      update();
    });
    document.querySelectorAll("[data-plate='sessions']").forEach(el => {
      let ac = false;
      renderSessions(el, ac);
      el.querySelectorAll(".seg-btn[data-sclose]").forEach(b => b.addEventListener("click", () => { ac = b.dataset.sclose === "true"; renderSessions(el, ac); }));
    });
    document.querySelectorAll("[data-plate='optimizer-frontier']").forEach(el => {
      let prio = "balanced", dd = "equity";
      renderOptimizerFrontier(el, prio, dd);
      el.querySelectorAll(".seg-btn[data-prio]").forEach(b => b.addEventListener("click", () => { prio = b.dataset.prio; renderOptimizerFrontier(el, prio, dd); }));
      el.querySelectorAll(".seg-btn[data-optdd]").forEach(b => b.addEventListener("click", () => { dd = b.dataset.optdd; renderOptimizerFrontier(el, prio, dd); }));
    });
  }

  document.addEventListener("DOMContentLoaded", bootDiagrams);
})();
