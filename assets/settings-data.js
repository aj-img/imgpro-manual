/* IMG v3.1.1 User Manual — Canonical Settings Dataset
   Verified directly against final main sources:
   - IMGPRO v3.1-focus.txt (SHA-256 cb93ca1c..., IMG PRO - V3.1.1, 113 inputs across 10 sections; live Pro v3.1.1, Core & Lite v3.1)
   - IMGBASIC v3.0.txt (tier 1 Basic)
   - AAVWAP v2.8.txt (Pro companion)
   - TRENDFILTER v2.1.txt (Pro companion) */

window.IMG_MANUAL_DATA = {
  pages: [
    { title: "Manual Home", href: "/", tag: "Overview", desc: "Suite map, tier switcher, and what changed in v3.1.1 + Optimizer v2." },
    { title: "1. Start Here", href: "/start", tag: "Setup", desc: "Add invite-only scripts, pick HTF/LTF pairs, and choose among all 10 Visual Themes." },
    { title: "2. Core Concepts", href: "/concepts", tag: "Visual Guides", desc: "Interactive diagrams for MSB/MSS, POIs, SFP vs Early Warning, Entries, Split Exits, Supersede/Invalidations, Position Sizing, and Sessions." },
    { title: "3. Settings Mirror", href: "/settings", tag: "1:1 TV Mirror", desc: "All 10 TradingView settings sections with per-tier defaults, v3.1.1 rules, and direct links to visual guides." },
    { title: "4. Backtester & Execution", href: "/backtester", tag: "Pro", desc: "Dual Max DD (Equity vs Closed), gap fills, pending-limit supersede, fees, Sharpe/Sortino, Trade Command HUD." },
    { title: "5. Alerts & Webhooks", href: "/webhooks", tag: "Lite+", desc: "TradingView alerts, Live Trading Mode start date, cancel-before-entry ordering, full v3.1.1 payload examples." },
    { title: "Webhook Payload Examples (v3.1.1)", href: "/webhooks#payload-examples", tag: "Webhooks", desc: "Copyable Standard & Discord examples for Limit/Market setups, Market Entry, Limit Entry Hit, Entry Invalidated, Breakeven SL, Partial/Full TP & SL, Fluid Exit, Session Close." },
    { title: "6. IMG Optimizer v2", href: "/optimizer", tag: "Pro", desc: "v3.1.1 parity, 5-priority Pareto TPE search, Running Equity vs Closed DD, Guided vs Custom runs, Locked Parameters, Trade Ledger CSV, AI/Manual apply." },
    { title: "7A. Auto Anchored VWAP v2.8", href: "/aavwap", tag: "Pro Companion", desc: "Bias shifts, First & Handoff anchors, Handoff Aggression, 6 alerts." },
    { title: "7B. Trend Filter v2.1", href: "/trend-filter", tag: "Pro Companion", desc: "Short (D) + Long (W) dual-anchor filter, BB boxes, breach alerts." },
    { title: "8. Tier Comparison Matrix", href: "/tiers", tag: "All Tiers", desc: "Filterable breakdown across Basic v3.0, Lite v3.1, Core v3.1, Pro v3.1.1, Optimizer v2 & Companions." },
    { title: "9. v3.1.1 Release Notes", href: "/changelog", tag: "v3.1.1", desc: "v3.1.1 MSS Order Block lifecycle fix, updated Pro defaults (MSB, Max Risk 0%, Risk/Trade 2%), full v3.1 changes, and template migration." }
  ],

  /* Main suite: Pro (4), Core (3), Lite (2), Basic v3.0 (1) — exact 10-section TradingView order */
  imgSettings: [
    /* ---------- 1. CORE & APPEARANCE ---------- */
    {
      id: "htf-structure", group: "1. Core & Appearance", minTier: 1,
      name: "HTF Structure", control: "12h (720)",
      defaults: { basic: "12h (720)", lite: "12h (720)", core: "12h (720)", pro: "12h (720)" },
      options: "Any TradingView timeframe >= chart TF",
      desc: "Higher timeframe used to compute market structure, Order Blocks, Breakers, FVGs, and internal liquidity. Your active chart timeframe acts as the Lower Timeframe (LTF) for setups and alerts.",
      note: "Three checks run at load: HTF must be >= your chart timeframe, evenly divisible by your chart timeframe, and no larger than a 750x ratio (12h on 1m is 720x and valid; 1D on 1m is 1440x and errors).",
      link: "/start#timeframes", linkLabel: "Guide: HTF / LTF timeframe rules →"
    },
    {
      id: "htf-break-type", group: "1. Core & Appearance", minTier: 4, v311: true,
      name: "HTF Break", control: "MSB",
      defaults: { basic: "MSB (fixed)", lite: "MSB (fixed)", core: "MSB (fixed)", pro: "MSB" },
      options: "MSB · First Opposite Pivot (MSS) · Closest Opposite Pivot (MSS) · Closest Pivot (MSS)",
      desc: "Controls how the active HTF structure break line moves. MSB (v3.1.1 default on all tiers) holds the original break extreme. First Opposite Pivot (MSS) moves the break line to the first opposite HTF pivot inside structure; Closest Opposite Pivot keeps stepping tighter; Closest Pivot tightens both sides of the range.",
      note: "In v3.1.1, MSS pivot tightenings move the active break line only—they skip OB search, emit no Breakers, and leave the existing Order Block printing untouched until structure actually breaks. On an actual break, stale OB zones clear (after checking prior-OB Breaker promotion) before accepting a fresh OB, and continuation breaks reject stale previous-pivot OBs.",
      link: "/concepts#msb-mss", linkLabel: "Visual guide: MSB vs. MSS →"
    },
    {
      id: "hide-historical", group: "1. Core & Appearance", minTier: 1,
      name: "Hide Historical", control: "OFF",
      defaults: { basic: "OFF", lite: "OFF", core: "OFF", pro: "OFF" },
      options: "Checkbox (true / false)",
      desc: "Shows only the current HTF market structure, its active POIs, and setups inside that range. Leave OFF to inspect past ranges and historical backtest setups.",
      note: "Pair with Highlight Active Trades Only (ON by default) if you want historical zones muted without hiding them completely."
    },
    {
      id: "range-50", group: "1. Core & Appearance", minTier: 1,
      name: "Range 50% Line", control: "ON",
      defaults: { basic: "ON", lite: "ON", core: "ON", pro: "ON" },
      options: "Checkbox (true / false)",
      desc: "Draws a dashed midpoint line across the current HTF range (labelled EQ 50% at the right edge when Structure & Liq Tags is on), dividing the range into premium (upper half) and discount (lower half).",
      note: "Pairs directly with Entries & Filters > Prem/Disc % when filtering longs to discount and shorts to premium.",
      link: "/concepts#ltf-entries", linkLabel: "Visual guide: Premium / Discount 50% →"
    },
    {
      id: "equal-pivots", group: "1. Core & Appearance", minTier: 3,
      name: "Allow Equal Highs/Lows", control: "ON",
      defaults: { core: "ON", pro: "ON" },
      options: "Checkbox (true / false)",
      desc: "Allows up to three consecutive equal highs or equal lows to qualify as a valid pivot (for example, 100 · 103 · 103 · 100 marks bar 3 as a pivot).",
      note: "Default ON in final v3.1 so double/triple highs and lows register as real pivots on tick-bound markets.",
      link: "/concepts#msb-mss", linkLabel: "Visual guide: HTF Pivots & Structure →"
    },
    {
      id: "hide-same-tf", group: "1. Core & Appearance", minTier: 2,
      name: "Hide if Chart TF = HTF", control: "OFF",
      defaults: { lite: "OFF", core: "OFF", pro: "OFF" },
      options: "Checkbox (true / false)",
      desc: "Suppresses signal drawings when your active chart timeframe matches your selected HTF Structure timeframe.",
      note: "Display-only toggle: trade accounting, backtester metrics, and TradingView alerts continue running in the background."
    },
    {
      id: "alerts-level", group: "1. Core & Appearance", minTier: 2,
      name: "Alerts", control: "Valid Signals",
      defaults: { lite: "Valid Signals", core: "Valid Signals", pro: "Valid Signals" },
      options: "None · Valid Signals · All",
      desc: "Controls which events emit TradingView alert() messages. Valid Signals sends actionable trade events only (valid setups, fills, invalidations/supersedes, partial & full exits, breakeven moves). All adds SFPs and skipped setups.",
      note: "Create one TradingView alert on 'Any alert() function call'. v3.1 dispatches at most once per confirmed bar (#190) and guarantees cancel-before-entry ordering when a pending limit is superseded.",
      link: "/webhooks#events", linkLabel: "Guide: Alert Events & Webhooks →"
    },
    {
      id: "visual-theme", group: "1. Core & Appearance", minTier: 1, v31: true,
      name: "Visual Theme & Chart Surface", control: "IMG Instrument Pro · Dark",
      defaults: { basic: "Terminal Focus (Basic v3.0)", lite: "IMG Instrument Pro · Dark", core: "IMG Instrument Pro · Dark", pro: "IMG Instrument Pro · Dark" },
      options: "6 modern themes (IMG Instrument Pro, IMG Instrument, Price-First Minimal, Signature Institutional, Quant Desk, Architectural Layers) + 4 legacy (Terminal Focus, Terminal Dark, Paper Light, Classic) · Chart Surface: Dark / Light",
      desc: "Switches the entire chart palette, POI styling, HUD layout, and tearsheet typography in one click. Chart Surface adapts all 6 modern themes to Dark or Light TradingView backgrounds automatically.",
      note: "Basic v3.0 includes the 4 legacy themes (Terminal Focus default). Pick Classic if you want the manual colour pickers in Section 10 to drive colours directly.",
      link: "/start#themes", linkLabel: "Guide: All 10 Visual Themes →"
    },
    {
      id: "active-overlays", group: "1. Core & Appearance", minTier: 1, v31: true,
      name: "Highlight Active Trades Only · Fade Historical · Structure & Liq Tags · Label Active POIs · Edge Offset", control: "All ON · Offset 16",
      defaults: { basic: "Label POIs ON · Fade ON (16 bars)", lite: "All ON · Offset 16", core: "All ON · Offset 16", pro: "All ON · Offset 16" },
      options: "Checkboxes + Edge Offset 2–100 bars (modern themes)",
      desc: "Highlight Active Trades Only fades finished trades so open and pending setups stand out. Fade Historical mutes ended structure/POI drawings. Structure & Liq Tags adds non-overlapping right-edge HTF HIGH / EQ 50% / HTF LOW and BSL/SSL pills. Label Active POIs prints right-docked labels with plain-English hover tooltips.",
      note: "Edge Offset (default 16 bars) sets how far right of the live candle active POI and structure pills dock.",
      link: "/start#themes", linkLabel: "Guide: Themes & Chart Overlays →"
    },
    {
      id: "trade-command-hud", group: "1. Core & Appearance", minTier: 4, v31: true,
      name: "Trade Command HUD", control: "ON",
      defaults: { pro: "ON" },
      options: "Checkbox (active in modern themes & Terminal Focus)",
      desc: "Multi-position live status HUD that docks automatically to the corner opposite the Backtest Dashboard. Lists all open positions with live Open P&L / R, resting pending limit orders, HTF range context, and LIVE FROM / SIMULATED status.",
      note: "All 4 HUD layouts (including Quant Desk docked strip and Instrument layouts) show the LIVE FROM yy-MM-dd HH:mm footer when Live Trading Mode is active.",
      link: "/backtester#trade-panel", linkLabel: "Guide: Trade Command HUD →"
    },
    {
      id: "rr-boxes", group: "1. Core & Appearance", minTier: 2, v31: true,
      name: "Live Trade Levels & R:R · Last N RR Boxes", control: "ON · Last 3",
      defaults: { lite: "ON · 3", core: "ON · 3", pro: "ON · 3" },
      options: "Checkbox + Last N RR Boxes (1 to 10, default 3)",
      desc: "Draws borderless stepped Risk/Reward boxes for the most recent N trades along with right-axis Entry, Stop, and TP levels. Automatically merges equal-price TPs and steps across partial exits into balance exits.",
      note: "Open trades always get priority over historical closed trades inside the N-box window so live positions never disappear.",
      link: "/concepts#exits-partials", linkLabel: "Visual guide: Stepped R:R & Partial Exits →"
    },

    /* ---------- 2. BACKTEST & DASHBOARD ---------- */
    {
      id: "disable-backtester", group: "2. Backtest & Dashboard", minTier: 4, v31: true,
      name: "Disable Backtester · Table Size · Dashboard Detail · Position", control: "Enabled · Small · Detailed · Top Right",
      defaults: { pro: "Disable OFF (active) · Small · Detailed · Top Right" },
      options: "Table Size: Tiny/Small/Normal/Auto · Detail: Compact/Detailed · Position: Top/Bottom Left/Right",
      desc: "Backtester is ON by default in final v3.1 with Detailed 4-column/modern tearsheet showing Net P&L, Equity, highlighted Max DD (Equity) above unhighlighted Max DD (Closed), Profit Factor, Win Rate, Sharpe, and Sortino. Checking Disable Backtester hides the table and sizes trades from fixed Initial Capital (unless Live Trading Mode is on).",
      note: "Top Context Pill sits at top-centre to stay clear of TradingView's top-left OHLC bar and bottom-left logo.",
      link: "/backtester#drawdown", linkLabel: "Visual guide: Dual Max DD & Dashboard →"
    },
    {
      id: "custom-start-date", group: "2. Backtest & Dashboard", minTier: 4,
      name: "Custom Start Date", control: "OFF",
      defaults: { pro: "OFF" },
      options: "Checkbox + Date/Time picker (active when Backtester is enabled)",
      desc: "Starts backtest trade accounting and compounding from a specific historical date while HTF structure still loads from earlier chart bars.",
      note: "For live trading or webhooks, use Section 8 > Live Trading Mode instead—it works whether the backtest table is on or off and stamps LIVE FROM on the Trade Command HUD.",
      link: "/webhooks#live-mode", linkLabel: "Guide: Live Trading Mode vs. Custom Start →"
    },
    {
      id: "risk-free-rate", group: "2. Backtest & Dashboard", minTier: 4, v31: true,
      name: "Risk-Free Rate %", control: "2.0%",
      defaults: { pro: "2.0" },
      options: "Number (% annual)",
      desc: "Annual hurdle rate subtracted from daily mark-to-market returns when computing the Sharpe and Sortino ratios.",
      note: "v3.1 scales annualisation properly across multi-day chart bars (365 days/year for crypto, 252 trading days/year for non-crypto).",
      link: "/backtester#partials", linkLabel: "Guide: Sharpe & Sortino math →"
    },

    /* ---------- 3. HTF POINTS OF INTEREST (POIs) ---------- */
    {
      id: "poi-1-ob", group: "3. HTF Points of Interest (POIs)", minTier: 1, v31: true, v311: true,
      name: "POI 1 (OB) (+ Extend)", control: "Order Blocks · Extend OFF",
      defaults: { basic: "Order Blocks", lite: "Order Blocks", core: "Order Blocks · Extend OFF", pro: "Order Blocks · Extend OFF" },
      options: "Basic/Lite/Core: None · Order Blocks | Pro: + OB+FVG | Extend: Core+",
      desc: "Plots HTF Order Blocks—or on Pro, only the zone where an HTF Order Block overlaps an active HTF Fair Value Gap (OB+FVG). Extend (Core/Pro) keeps untested zones alive across structure resets until tapped.",
      note: "OB+FVG overlaps track against all active HTF FVGs even if POI 3: Fair Value Gaps is unchecked. In v3.1.1, MSS pivot tightenings leave the existing Order Block printing untouched until structure actually breaks.",
      link: "/concepts#pois", linkLabel: "Visual guide: Order Blocks & OB+FVG →"
    },
    {
      id: "poi-2-breaker", group: "3. HTF Points of Interest (POIs)", minTier: 1, v31: true, v311: true,
      name: "POI 2 (Breaker) (+ Extend)", control: "Breakers · Extend OFF (Basic: None)",
      defaults: { basic: "None", lite: "Breakers", core: "Breakers · Extend OFF", pro: "Breakers · Extend OFF" },
      options: "Basic/Lite/Core: None · Breakers | Pro: + BR+FVG | Extend: Core+",
      desc: "Plots HTF Breakers (failed Order Blocks after structure flips) or Pro's BR+FVG overlap zone. Extend (Core/Pro) keeps untested Breakers projected until tested.",
      note: "BR+FVG overlaps track independently of POI 3 display. In v3.1.1, Breakers promote only on an actual HTF structure break—never on an MSS opposite-pivot tightening.",
      link: "/concepts#pois", linkLabel: "Visual guide: Breakers & BR+FVG →"
    },
    {
      id: "poi-3-fvg", group: "3. HTF Points of Interest (POIs)", minTier: 2,
      name: "POI 3: Fair Value Gaps (FVGs) (+ Extend)", control: "ON · Extend OFF",
      defaults: { lite: "ON", core: "ON · Extend OFF", pro: "ON · Extend OFF" },
      options: "Checkbox (Lite+) · Extend checkbox (Core+)",
      desc: "Plots HTF Fair Value Gaps regardless of current market structure direction. Invalidated once an HTF candle closes through the gap. Extend (Core/Pro) keeps untouched FVGs across structure resets.",
      note: "Unchecking POI 3 hides standalone FVG boxes and stops standalone FVG setups, while OB+FVG and BR+FVG overlaps keep tracking active HTF FVGs internally.",
      link: "/concepts#pois", linkLabel: "Visual guide: FVGs & Overlap Tracking →"
    },
    {
      id: "internal-pivots", group: "3. HTF Points of Interest (POIs)", minTier: 3,
      name: "Internal HTF Pivots", control: "OFF",
      defaults: { core: "OFF", pro: "OFF" },
      options: "Checkbox (true / false)",
      desc: "Draws horizontal liquidity lines (with BSL/SSL tags when Structure & Liq Tags is on) for untested HTF pivots inside the active range.",
      note: "Even when hidden visually, internal HTF pivots still drive HTF Liquidity Setups whenever enabled in Section 4.",
      link: "/concepts#sfp-ews", linkLabel: "Visual guide: Internal Liquidity Sweeps →"
    },
    {
      id: "htf-close-poi", group: "3. HTF Points of Interest (POIs)", minTier: 4,
      name: "HTF Close Invalidates OBs/BRKRs", control: "OFF",
      defaults: { pro: "OFF" },
      options: "Checkbox (true / false)",
      desc: "Invalidates HTF Order Blocks and Breakers as soon as an HTF candle closes beyond them (matching FVG invalidation) rather than waiting for the wider HTF range to flip.",
      note: "Leave OFF to keep OBs and Breakers valid for the life of their HTF structural range.",
      link: "/concepts#pois", linkLabel: "Visual guide: POI Invalidation Rules →"
    },

    /* ---------- 4. TRADE SETUPS (HTF & LTF) ---------- */
    {
      id: "old-high-low-sfp", group: "4. Trade Setups (HTF & LTF)", minTier: 4, v31: true,
      name: "Old Untested Highs/Lows", control: "ON",
      defaults: { pro: "ON" },
      options: "Checkbox (true / false)",
      desc: "Uses prior untested HTF swing highs and lows from earlier ranges as valid sweep targets for HTF-LTF setups.",
      note: "Default ON in final v3.1 to catch major stop runs around prior swing highs/lows.",
      link: "/concepts#setups", linkLabel: "Guide: Setup Families →"
    },
    {
      id: "range-extreme-setups", group: "4. Trade Setups (HTF & LTF)", minTier: 2,
      name: "Range Extreme Setups (+ Range Extreme SFPs)", control: "ON · SFPs ON",
      defaults: { lite: "ON · SFPs ON", core: "ON · SFPs ON", pro: "ON · SFPs ON" },
      options: "Setups checkbox + SFP marker checkbox",
      desc: "Fires an HTF-LTF setup when HTF price prints a Swing Failure Pattern at the active Range High or Range Low followed by an LTF structure break. Works both with and against structure bias.",
      note: "No SFP Required does NOT apply to Range Extremes—closing beyond a Range Extreme breaks HTF structure instead of sweeping it.",
      link: "/concepts#setups", linkLabel: "Guide: Range Extreme Setups →"
    },
    {
      id: "htf-ltf-liquidity", group: "4. Trade Setups (HTF & LTF)", minTier: 3,
      name: "HTF Liquidity Setups (+ HTF Liquidity SFPs)", control: "At POIs · SFPs ON",
      defaults: { core: "At POIs · SFPs ON", pro: "At POIs · SFPs ON" },
      options: "Core: None · At POIs | Pro: None · At POIs · All · All - With Structure",
      desc: "Fires setups when price sweeps an internal HTF liquidity pivot followed by an LTF structure break. At POIs restricts setups to enabled HTF POIs in the POI's direction; All allows both directions; All - With Structure aligns strictly with current HTF bias.",
      note: "Keep HTF Liquidity SFPs checked to see confirmed liquidity sweeps before LTF confirmation completes.",
      link: "/concepts#sfp-ews", linkLabel: "Visual guide: Liquidity Sweeps & SFPs →"
    },
    {
      id: "early-warning", group: "4. Trade Setups (HTF & LTF)", minTier: 4, v31: true,
      name: "Early Warning", control: "None",
      defaults: { pro: "None" },
      options: "None · LTF Structure Break · LTF FVG",
      desc: "Controls when HTF-LTF setups arm. None (v3.1 default) waits for the HTF candle to close. LTF Structure Break or LTF FVG arms mid-HTF bar as soon as price sweeps a level and shifts on the LTF.",
      note: "With Early Warning = None and No SFP Required = ON, v3.1 waits for HTF close and retires the broken pivot right after so duplicate H4–M15 alerts never fire.",
      link: "/concepts#sfp-ews", linkLabel: "Visual guide: No SFP vs. Early Warning →"
    },
    {
      id: "ltf-setups", group: "4. Trade Setups (HTF & LTF)", minTier: 2,
      name: "LTF Setups at POIs (+ LTF SFPs)", control: "None · SFPs OFF",
      defaults: { lite: "None · SFPs OFF", core: "None · SFPs OFF", pro: "None · SFPs OFF" },
      options: "Lite/Core: None · At HTF POIs | Pro: + Inside Confirmed Signal",
      desc: "Generates LTF-LTF setups when an LTF sweep + LTF break occurs inside an enabled HTF POI (OB, Breaker, FVG, or overlap). On Pro, Inside Confirmed Signal restricts LTF entries to stack only inside an already confirmed HTF-LTF setup.",
      note: "Great for scaling into HTF zones on lower timeframes when HTF Liquidity Setups alone are too sparse.",
      link: "/concepts#setups", linkLabel: "Guide: LTF Setups at HTF POIs →"
    },

    /* ---------- 5. ENTRIES & FILTERS ---------- */
    {
      id: "ltf-break-type", group: "5. Entries & Filters", minTier: 4,
      name: "LTF Break Type", control: "Breaker: High/Low",
      defaults: { lite: "MSB (fixed)", core: "MSB (fixed)", pro: "Breaker: High/Low" },
      options: "MSB: Market Structure Break · MSS: Market Structure Shift · CP: Closest Pivot · Breaker: High/Low · Breaker: Close · First: Breaker or MSS",
      desc: "Defines which LTF level price must close through to confirm a setup. MSB uses the first opposite pivot left of the sweep; MSS uses the closest opposite pivot left or right; Breaker High/Low or Close uses the last opposing candle before the sweep; First: Breaker or MSS triggers on whichever breaks first.",
      note: "Breaker modes confirm faster with tighter stops; MSB is slower and filters out shallow swings.",
      link: "/concepts#ltf-entries", linkLabel: "Visual guide: LTF Break Types & Entries →"
    },
    {
      id: "do-not-require-sfp", group: "5. Entries & Filters", minTier: 4, v31: true,
      name: "No SFP Required", control: "ON",
      defaults: { pro: "ON" },
      options: "Checkbox (true / false)",
      desc: "Applies to LTF-LTF setups at HTF POIs and HTF-LTF setups at Liquidity Levels (not Range Extremes). When ON, a candle can CLOSE beyond the liquidity pivot—not just wick back inside—and still trigger once LTF structure breaks.",
      note: "When paired with Early Warning = None, the indicator still waits for HTF close and then retires the broken pivot so it never triggers twice.",
      link: "/concepts#sfp-ews", linkLabel: "Visual guide: No SFP Required vs. Early Warning →"
    },
    {
      id: "ltf-entry-mode", group: "5. Entries & Filters", minTier: 2, v31: true,
      name: "Entry Mode", control: "Pro: OB · Core: Breaker · Lite: MSB Level",
      defaults: { lite: "MSB Level", core: "Breaker", pro: "OB" },
      options: "Lite: MSB Level · Market Entry On Signal | Core: + Breaker | Pro: + OB",
      desc: "Places the order at the LTF MSB Breakout Line, immediately at market close on confirmation, at the LTF Breaker, or at the LTF Order Block that caused the break.",
      note: "v3.1 fills gapped limits at bar open, or cancels as 'Stop Loss Hit Before Entry' if a bar opens past your stop.",
      link: "/concepts#ltf-entries", linkLabel: "Visual guide: Entry Modes & Filters →"
    },
    {
      id: "require-fvg", group: "5. Entries & Filters", minTier: 4,
      name: "Require FVG", control: "OFF",
      defaults: { pro: "OFF" },
      options: "Checkbox (true / false)",
      desc: "Requires an LTF Fair Value Gap inside the setup box or on the breakout bar before marking the signal valid. Confirmation can shift by 1–2 bars while checking the breakout bar.",
      note: "Setups missing an FVG are treated as skipped/invalid—they do not trigger Valid Signals alerts or Valid Opposite Signal exits.",
      link: "/concepts#ltf-entries", linkLabel: "Visual guide: Require FVG & Entry Filters →"
    },
    {
      id: "max-trade-risk", group: "5. Entries & Filters", minTier: 3, v311: true,
      name: "Max Risk %", control: "0% (Unlimited)",
      defaults: { core: "5%", pro: "0% (Unlimited)" },
      options: "Number (% distance from entry to stop; 0 = unlimited)",
      desc: "Skips setups whose price distance from entry to stop loss exceeds this percentage, protecting you from oversized wick stops.",
      note: "Pro v3.1.1 defaults to 0 (unlimited) so wide swing stops are not filtered out by default; live Core v3.1 on TradingView still defaults to 5%. Measures stop-distance %, not account risk %. Account risk per trade lives in Section 8 > Risk / Trade.",
      link: "/concepts#position-sizing", linkLabel: "Visual guide: Stop Distance & Position Sizing →"
    },
    {
      id: "premium-discount", group: "5. Entries & Filters", minTier: 4,
      name: "Prem/Disc %", control: "0 (Anywhere)",
      defaults: { pro: "0" },
      options: "0 to 50 (%)",
      desc: "Restricts longs to the bottom X% of the current HTF range and shorts to the top X%. Use 0 for anywhere in the range, 50 for discount/premium halves, or 38.2 for outer OTE zones.",
      note: "Keep Section 1 > Range 50% Line ON when using 50% filtering so you see the exact midpoint on screen.",
      link: "/concepts#ltf-entries", linkLabel: "Visual guide: Premium / Discount Filter →"
    },
    {
      id: "max-open-positions", group: "5. Entries & Filters", minTier: 4, v31: true,
      name: "Max Longs / Max Shorts", control: "1 / 1",
      defaults: { pro: "1 Long / 1 Short" },
      options: "Integer per side",
      desc: "Caps concurrent open positions per direction. Set to 1/1 for single-position trading or raise them to allow stacking across multiple signals.",
      note: "New v3.1 execution rule: stale unfilled pending limit orders are superseded automatically ('Replaced by Newer Long/Short Setup') when a fresher same-direction setup prints—with cancel-before-entry webhook ordering. Filled positions and same-bar-filling limits are never superseded.",
      link: "/concepts#invalidations", linkLabel: "Visual guide: Pending-Limit Supersede →"
    },

    /* ---------- 6. EXITS & TAKE PROFITS ---------- */
    {
      id: "partial-exits", group: "6. Exits & Take Profits", minTier: 2, v31: true,
      name: "1st / 2nd / 3rd Partial % At R:R", control: "0% at 0 R:R",
      defaults: { lite: "At R:R = 0 (Signal-only)", core: "At R:R = 0 (Signal-only)", pro: "0% at 0 R:R (all 3)" },
      options: "Lite/Core: 1st R:R target (100% when > 0; 0 = signal-only) | Pro: 3 partials (% + R:R)",
      desc: "Fixed Risk:Reward take-profit targets. Can be used alone or combined with Exit at Untested HTF POI, Exit at Range Extreme, Opposite Signal Exit, or Session Close. Without Opposite Signal or Session exit, total enabled partials must reach 100%.",
      note: "v3.1 (#312): On Pro, a partial with % > 0 and R:R = 0 is skipped with an orange top-centre banner instead of stopping bar 0. On Lite/Core, leaving R:R = 0 runs signal-only mode with zero errors.",
      link: "/concepts#exits-partials", linkLabel: "Visual guide: Stepped R:R & Split Exits →"
    },
    {
      id: "exit-opposite", group: "6. Exits & Take Profits", minTier: 3, v31: true,
      name: "Opposite Signal Exit", control: "Pro: Valid opposite signals only · Core: Any",
      defaults: { core: "Any opposite signal", pro: "Valid opposite signals only" },
      options: "Core: None · Any opposite signal | Pro: + Valid opposite signals only",
      desc: "Closes the remaining open balance at bar close when an opposing signal prints. Always trumps any unhit partial targets if it fires first.",
      note: "Pro defaults to Valid opposite signals only in final v3.1 (Core defaults to Any opposite signal).",
      link: "/concepts#exits-partials", linkLabel: "Visual guide: Opposite Signal Exits →"
    },
    {
      id: "exit-htf-poi", group: "6. Exits & Take Profits", minTier: 4, v31: true,
      name: "Exit at Untested HTF POI", control: "Off",
      defaults: { pro: "Off" },
      options: "Off · 25% · 33% · 50% · 75% · 100% (Balance)",
      desc: "Independent v3.1 partial dropdown: takes the chosen % off when price reaches the closest untested opposing HTF POI (OB, Breaker, FVG, or overlap) or internal liquidity level. 100% (Balance) closes all remaining units.",
      note: "Sorted closest-to-furthest alongside R:R partials and Range Extreme exits. Selecting 33% uses exact 100/3% math with dust promotion so 3 equal thirds close out to zero with no leftover units. Tested POIs are always excluded.",
      link: "/concepts#exits-partials", linkLabel: "Visual guide: Split POI & Range Exits →"
    },
    {
      id: "exit-range-extreme", group: "6. Exits & Take Profits", minTier: 4, v31: true,
      name: "Exit at Range Extreme", control: "Off",
      defaults: { pro: "Off" },
      options: "Off · 25% · 33% · 50% · 75% · 100% (Balance)",
      desc: "Independent v3.1 partial dropdown split out from HTF POI exits: takes the chosen % off at the opposite untested HTF Range Extreme (or furthest sweep beyond a tested extreme). Combine freely with R:R partials and Exit at Untested HTF POI.",
      note: "Opposite Signal Exit still closes any remaining balance if it triggers first. Without Opposite Signal or Session exit, total enabled partials must reach 100%.",
      link: "/concepts#exits-partials", linkLabel: "Visual guide: Split POI & Range Exits →"
    },

    /* ---------- 7. UNENTERED TRADE INVALIDATIONS ---------- */
    {
      id: "unentered-invalidations", group: "7. Unentered Trade Invalidations", minTier: 4,
      name: "Opposite HTF SFP · Confirmed Opposite Setup · HTF MS Break · Signal Pivot Outside MS", control: "All OFF",
      defaults: { pro: "All 4 OFF" },
      options: "4 independent checkboxes",
      desc: "Cancels resting unfilled limit orders before entry if opposing HTF structure, an opposite HTF SFP, or an opposite setup prints—or rejects setups whose pivot sits outside the MS range.",
      note: "Cancelled limits draw a grey circle (when Show Fills & Invalidations is on) and emit an 'Entry Invalidated' alert with the exact reason.",
      link: "/concepts#invalidations", linkLabel: "Visual guide: Pending-Limit Invalidations →"
    },

    /* ---------- 8. RISK MANAGEMENT & POSITION SIZING ---------- */
    {
      id: "capital-lot-risk", group: "8. Risk Management & Position Sizing", minTier: 2, v311: true,
      name: "Capital · Lot Size · Risk Mode · Risk / Trade", control: "$10,000 · Lot 1 · % Of Capital · 2%",
      defaults: { lite: "$10,000 · Lot 1 · % Of Capital · 1%", core: "$10,000 · Lot 1 · % Of Capital · 1%", pro: "$10,000 · Lot 1 · % Of Capital · 2%" },
      options: "Risk Mode: % Of Capital (Lite+) · Fixed $ Value (Pro)",
      desc: "Sizes every trade directly from your risk budget, entry-to-stop distance, fees, and leverage cap. Lot Size converts units into contract lots inside alerts when set > 1.",
      note: "Pro v3.1.1 defaults Risk / Trade to 2% (live Lite and Core v3.1 on TradingView still default to 1%). Per-trade Net Profit % calculates against live account capital (not post-margin available capital).",
      link: "/concepts#position-sizing", linkLabel: "Visual guide: Position Sizing & Risk Math →"
    },
    {
      id: "fees-lev-sl", group: "8. Risk Management & Position Sizing", minTier: 2, v31: true,
      name: "Maker Fee % · Taker Fee % · SL Ticks · Max Leverage · Taker Fee for Pos & TPs", control: "0% / 0% · 1 tick · 100x · OFF",
      defaults: { lite: "0% / 0% · 1 tick · 100x · OFF", core: "0% / 0% · 1 tick · 100x · OFF", pro: "0% / 0% · 1 tick · 100x · OFF" },
      options: "Maker %, Taker %, SL Ticks (int), Max Leverage (min 1, default 100x), Taker-for-TPs checkbox",
      desc: "Maker Fee applies to limit entries and limit TPs; Taker Fee applies to market entries, stops, fluid exits, and session closes. SL Ticks buffers your stop beyond the sweep extreme. Max Leverage caps total notional exposure.",
      note: "Position sizing always includes the entry fee and market stop-exit fee at the stop price so a normal stop-out stays inside your risk budget (excluding slippage and gaps).",
      link: "/concepts#position-sizing", linkLabel: "Visual guide: Fees, Leverage & Stop Buffer →"
    },
    {
      id: "portfolio-risk", group: "8. Risk Management & Position Sizing", minTier: 4,
      name: "Size from Equity (PV)", control: "OFF (Available Capital)",
      defaults: { pro: "OFF" },
      options: "Checkbox (true / false)",
      desc: "OFF sizes new positions from Available Capital (realised net capital minus margin locked in open trades). ON sizes from total mark-to-market Portfolio Equity (realised capital plus directional unrealised P&L).",
      note: "Active whenever dynamic capital tracking runs (backtester enabled OR Pro Live Trading Mode enabled).",
      link: "/concepts#position-sizing", linkLabel: "Visual guide: Available Capital vs. Equity →"
    },
    {
      id: "sl-to-entry", group: "8. Risk Management & Position Sizing", minTier: 4, v31: true,
      name: "Move SL to BE at R:R · Use Breaker for SL", control: "BE at 2R · Breaker SL OFF",
      defaults: { basic: "Breaker SL OFF", lite: "Breaker SL OFF", core: "Breaker SL OFF", pro: "BE at 2R · Breaker SL OFF" },
      options: "Move SL to BE: 0–100 (0 = off, Pro) · Use Breaker for SL: checkbox (All)",
      desc: "Move SL to BE automatically shifts an open trade's stop to entry price once price moves +nR in your favour on a bar after entry (v3.1 default: 2R). Use Breaker for SL places the initial stop behind the LTF Breaker instead of the sweep extreme.",
      note: "Breakeven moves draw a diamond marker, flip Trade Command HUD protection to ENTRY OR BETTER, and send a 'Stop Loss Adjusted to Entry' alert.",
      link: "/concepts#position-sizing", linkLabel: "Visual guide: Move SL to BE & Breaker SL →"
    },
    {
      id: "live-trading-mode", group: "8. Risk Management & Position Sizing", minTier: 2, v31: true,
      name: "Live Trading Mode + Start Date/Time", control: "OFF · 2026-01-01 00:00 UTC",
      defaults: { lite: "OFF", core: "OFF", pro: "OFF" },
      options: "Checkbox + Date/Time picker",
      desc: "Starts trade signals, webhook alerts, and (on Pro) dynamic compounding position sizing from your chosen timestamp onward, while HTF structure, POIs, and liquidity still build from full chart history.",
      note: "Always enable this for live webhook bots so prior chart history never shifts your live capital or sizing. All 4 Trade Command HUD layouts display LIVE FROM yy-MM-dd HH:mm.",
      link: "/webhooks#live-mode", linkLabel: "Guide: Live Trading Mode & Webhooks →"
    },

    /* ---------- 9. SESSIONS ---------- */
    {
      id: "sessions-days", group: "9. Sessions", minTier: 4, v31: true,
      name: "Trade Days · Timezone · Session 1 & 2 · Auto Close Positions at Session End", control: "1234567 · UTC · Sessions OFF · Auto Close OFF",
      defaults: { pro: "Days 1234567 · UTC · S1/S2 0600-1700 (OFF) · Auto Close OFF" },
      options: "Days string (1=Sun … 7=Sat) · 30 UTC offsets · 2 session windows · Auto Close checkbox",
      desc: "Limits trading to chosen days of the week and up to two intraday session windows in your selected timezone. Default '1234567' trades all 7 days.",
      note: "v3.1 looks one scheduled bar ahead so unfilled limit orders always cancel at session end even when Auto Close Positions at Session End is OFF, and enforces day filtering accurately on daily charts.",
      link: "/concepts#sessions", linkLabel: "Visual guide: Sessions & Day Filtering →"
    },

    /* ---------- 10. DRAWINGS & CLASSIC COLORS ---------- */
    {
      id: "style-boxes", group: "10. Drawings & Classic Colors", minTier: 1,
      name: "Show Fills & Invalidations · Show Skipped Setups · Extend Setup Boxes · Classic Colors · Line Width · Setup Box Opacity · Watermark · ZS EMAs (retired)", control: "Fills ON · Skipped ON · Pill ON",
      defaults: { basic: "Lines & OB/Breaker colours · Line Width 1 · ZS EMAs active", lite: "Fills ON · Skipped ON · Line Width 1 · Opacity 10 · Pill ON", core: "Fills ON · Skipped ON · Line Width 1 · Opacity 10 · Pill ON", pro: "Fills ON · Skipped ON · Line Width 1 · Opacity 10 · Pill ON" },
      options: "Checkboxes, Classic colour pickers, Line Width 1–10, Setup Box Opacity 0–100, Top Context Pill / Watermark",
      desc: "Basic chart styling controls: fill/invalidation circle markers, skipped setup triangles, setup box extension, top-centre context pill / classic watermark, and Classic-theme colour pickers.",
      note: "Display ZS EMAs is retired and disabled in v3.1 (kept only so saved TradingView template IDs stay aligned). In IMG Basic v3.0, Display ZS EMAs remains active and draws 26/50/100 HTF EMAs."
    }
  ],

  /* Pro Companion 1: Auto Anchored VWAP v2.8 */
  aavwapSettings: [
    {
      id: "av-type", group: "Type Options", minTier: 4,
      name: "Type & Band Type", control: "VWAP · ohlc4",
      defaults: { pro: "VWAP · ohlc4" },
      options: "Type: VWAP · SMA | Band Type: ohlc4 · High/Low · Lines",
      desc: "Use VWAP on assets with reliable volume (crypto, futures, equities). Switch to SMA on volume-less charts like DXY or forex indices. Band Type plots OHLC4-to-Low (bullish) / OHLC4-to-High (bearish), full High/Low bands, or single OHLC4 lines.",
      note: "Handoff tags evaluate against OHLC4."
    },
    {
      id: "av-anchor", group: "Anchor Options", minTier: 4,
      name: "Anchors: 1. Period · 2. Timeframe · Session Breaks", control: "W · Chart · Breaks ON",
      defaults: { pro: "Period: W · Timeframe: Chart ('') · Session Breaks: ON" },
      options: "Any anchor period · Optional fixed timeframe lock · Vertical break shading",
      desc: "Anchor Period sets the higher-period range whose high/low breaches flip bias and reset anchors (Weekly by default). Setting 2. Timeframe locks anchor calculation to one specific timeframe so anchors stay identical when you change chart timeframes.",
      note: "Leave 2. Timeframe blank ('Chart') if you want anchors to recalculate natively on each timeframe you view."
    },
    {
      id: "av-handoffs", group: "Auto Anchor and Handoffs", minTier: 4,
      name: "First Anchor · Handoff Anchors · Handoff Aggression · Handoff Only During Trend", control: "First OFF · Handoffs ON · Aggr 2 · Trend ON",
      defaults: { pro: "First OFF · Handoffs ON · Aggression 2 · Trend Only ON" },
      options: "Checkboxes · Aggression integer (0 = normal, >0 = more aggressive) · Bull/Bear/Neutral/Past colours + Transparency",
      desc: "First Anchor keeps the initial post-bias-shift VWAP visible. Handoff Anchors step forward each time price tags the active band and breaks the trigger extreme—anchoring to the closest pivot that tagged the band (or the last tag bar if no pivot formed). Higher Handoff Aggression increases step sensitivity; lower it on scalping timeframes.",
      note: "Handoff Only During Trend prevents handoff resets during choppy counter-trend bounces."
    },
    {
      id: "av-session", group: "Session Anchors", minTier: 4,
      name: "Current Session Anchor · Previous Session Anchor · Display Labels", control: "All ON",
      defaults: { pro: "Current ON · Previous ON · Labels ON" },
      options: "3 checkboxes · Session Anchors Colour · Transparency (default 5)",
      desc: "Overlays rolling VWAP/SMA anchors from the current and previous Anchor Period open alongside the dynamic handoff anchors.",
      note: "Helpful for seeing whether price is trading above or below the current Weekly or Daily VWAP."
    },
    {
      id: "av-horiz", group: "Horizontals", minTier: 4,
      name: "VWAP Bands as Levels · Unbroken Session H/L · Session Open · Previous Open", control: "All OFF · 4 sessions · dotted",
      defaults: { pro: "Extensions OFF · Unbroken H/L OFF (4) · Open OFF · Prev Open OFF · Historical ON" },
      options: "Checkboxes, session count (min 1), colours, line style (solid/dashed/dotted), width 1–5",
      desc: "Projects horizontal price levels for VWAP bands, unbroken highs/lows from the last N anchor periods, and current/previous session opens.",
      note: "Turn on Unbroken Session Highs and Lows when combining AAVWAP with IMG Pro liquidity sweeps."
    },
    {
      id: "av-debug", group: "Debug Options", minTier: 4,
      name: "VWAP Ranges (Bias Shift Levels) · Anchor Point Arrows · Handoff Trigger Levels", control: "All OFF",
      defaults: { pro: "All OFF" },
      options: "3 diagnostic overlay checkboxes",
      desc: "Reveals the exact internal levels AAVWAP watches: the breach range that shifts bias, arrows marking every anchor origin bar, and the highs/lows price had to close through to confirm each handoff.",
      note: "Turn these on briefly when learning how Handoff Aggression changes anchor placement."
    },
    {
      id: "av-alerts", group: "Alerts", minTier: 4,
      name: "Built-in AAVWAP Alerts (6 triggers)", control: "Bias · Handoff · Price at Handoff ON",
      defaults: { pro: "Bias Change ON · New Handoff ON · Price at Handoff ON · First/Session/Prev OFF" },
      options: "6 checkboxes + single 'Auto Anchored VWAP Alerts' alertcondition",
      desc: "Fires once-per-bar alerts on Change in Bias, New Handoff, or when price crosses the OHLC4 of the Handoff, First, Current Session, or Previous Session VWAP/SMA.",
      note: "Create one TradingView alert using 'Any alert() function call' (or the 'Auto Anchored VWAP Alerts' condition) to receive every enabled trigger."
    }
  ],

  /* Pro Companion 2: Trend Filter v2.1 */
  trendFilterSettings: [
    {
      id: "tf-anchor", group: "Anchor Options", minTier: 4,
      name: "Type & Band Type", control: "VWAP · Lines",
      defaults: { pro: "VWAP · Lines" },
      options: "Type: VWAP · SMA | Band Type: ohlc4 · High/Low · Lines",
      desc: "Selects VWAP for volume-backed symbols or SMA for volume-less instruments (such as DXY). Lines plots OHLC4 anchor curves; ohlc4 and High/Low draw shaded directional bands.",
      note: "Band Transparency (default 7) and Line Width (default 2) live under VWAP Style Options."
    },
    {
      id: "tf-short", group: "Short Anchor", minTier: 4,
      name: "Short Anchor Lookback & Overlays", control: "ON · D (Daily)",
      defaults: { pro: "Enabled · D · Current/Prev/Prev H-L ON · Breaks OFF · Labels OFF" },
      options: "Enable toggle · Lookback Period · Current Session · Previous Session · Previous H/L · Session Breaks · Display Labels",
      desc: "Fast regime anchor (Daily by default). Plots the current and previous period VWAPs plus previous period high/low anchors to gauge short-term directional control.",
      note: "Drop to 4h or 1h for scalping; keep D when pairing with 4h/12h IMG Pro swing charts."
    },
    {
      id: "tf-long", group: "Long Anchor", minTier: 4,
      name: "Long Anchor Lookback & Overlays", control: "ON · W (Weekly)",
      defaults: { pro: "Enabled · W · Current/Prev/Prev H-L ON · Breaks ON · Labels ON" },
      options: "Enable toggle · Lookback Period · Current Session · Previous Session · Previous H/L · Session Breaks · Display Labels",
      desc: "Higher-timeframe bias anchor (Weekly by default). Sets the macro regime boundary and drives all horizontal session levels in the Horizontals group.",
      note: "When both Short and Long anchors agree with price, Trend Filter signals a directional trend."
    },
    {
      id: "tf-signals", group: "Signals", minTier: 4,
      name: "Signals Mode & Draw BB Boxes", control: "All · BB Boxes ON",
      defaults: { pro: "Signals: All · Draw BB Boxes: ON" },
      options: "Signals: All · Trends · None | Bull/Bear/Neutral colours | Draw BB Boxes checkbox",
      desc: "Highlights market regime transitions. All shows bullish, bearish, and neutral (chop) states; Trends shows only directional alignment and suppresses neutral signals; None plots anchors only. Draw BB Boxes marks breakout-box confirmation zones.",
      note: "Trend Filter also exposes 3 TradingView alert conditions: Either Period H/L Breach, Period One H/L Breach, and Period Two H/L Breach, plus confirmed-bar alert() messages."
    },
    {
      id: "tf-horiz", group: "Horizontals (Long Anchor Timeframe only)", minTier: 4,
      name: "Unbroken Session H/L · Session Open · Previous Open", control: "Unbroken H/L ON (4) · Open ON",
      defaults: { pro: "Unbroken H/L ON (4) · Session Open ON · Prev Open OFF · Dotted · Historical ON" },
      options: "Unbroken count (min 1), colours, Style (solid/dashed/dotted), Width 1–5, Historical OHLs toggle",
      desc: "Draws key reference levels anchored exclusively to your Long Anchor timeframe (Weekly by default): unbroken session highs/lows, current session open, and optional previous open.",
      note: "Because these reference the Long Anchor period, they stay consistent as you move across LTF execution charts."
    }
  ]
};
