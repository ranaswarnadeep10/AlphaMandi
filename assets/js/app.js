    // Backend API base (matches config.js; replace YOUR_USERNAME for PythonAnywhere)
    const API_BASE = window.XYZ_API_URL || (
      ["localhost", "127.0.0.1"].includes(location.hostname)
        ? "http://127.0.0.1:5000/api"
        : "https://YOUR_USERNAME.pythonanywhere.com/api"
    );

    const I18N = {
      en: {
        navDashboard: "Dashboard", navDetail: "Crop Detail", navCompare: "Compare", navAlerts: "Saved Alerts",
        pickCropTitle: "1. Pick Your Crop", pickCropSub: "Select a crop to rank nearby mandis by estimated net profit",
        calcTitle: "2. Adjust Quantity, Transport & District", liveFormula: "Net Profit = (Modal × Qty) − (Dist × Rate × Qty)",
        districtLabel: "District Filter", qtyLabel: "Quantity (Quintals)", rateLabel: "Transport Rate", distAdjLabel: "Distance Offset",
        rankedTableTitle: "3. Ranked Mandis by Net Profit", view30dBtn: "30-Day Trend",
        compareTitle: "Compare Up to 3 Mandis", compareSub: "Side-by-side net profit breakdown for your current quantity & transport rate"
      },
      bn: {
        navDashboard: "ড্যাশবোর্ড", navDetail: "ফসলের বিবরণ", navCompare: "তুলনা করুন", navAlerts: "সংরক্ষিত অ্যালার্ট",
        pickCropTitle: "১. আপনার ফসল বেছে নিন", pickCropSub: "আনুমানিক নিট লাভ অনুযায়ী কাছাকাছি মান্ডি দেখুন",
        calcTitle: "২. পরিমাণ, পরিবহন খরচ ও জেলা ঠিক করুন", liveFormula: "নিট লাভ = (মডাল দর × পরিমাণ) − (দূরত্ব × ভাড়া × পরিমাণ)",
        districtLabel: "জেলা বাছাই", qtyLabel: "পরিমাণ (কুইন্টাল)", rateLabel: "পরিবহন ভাড়া", distAdjLabel: "দূরত্ব পরিবর্তন",
        rankedTableTitle: "৩. নিট লাভ অনুযায়ী সেরা মান্ডি", view30dBtn: "৩০ দিনের চার্ট",
        compareTitle: "সর্বোচ্চ ৩টি মান্ডি তুলনা", compareSub: "আপনার পরিমাণ ও পরিবহন খরচ অনুযায়ী নিট লাভের হিসাব"
      },
      hi: {
        navDashboard: "डैशबोर्ड", navDetail: "फसल विवरण", navCompare: "तुलना करें", navAlerts: "सहेजे गए अलर्ट",
        pickCropTitle: "1. अपनी फसल चुनें", pickCropSub: "अनुमानित शुद्ध लाभ के अनुसार नजदीकी मंडियां देखें",
        calcTitle: "2. मात्रा, परिवहन और जिला चुनें", liveFormula: "शुद्ध लाभ = (मॉडल भाव × मात्रा) − (दूरी × दर × मात्रा)",
        districtLabel: "जिला फ़िल्टर", qtyLabel: "मात्रा (क्विंटल)", rateLabel: "परिवहन दर", distAdjLabel: "दूरी समायोजन",
        rankedTableTitle: "3. शुद्ध लाभ के अनुसार मंडी रैंकिंग", view30dBtn: "30-दिन का ट्रेंड",
        compareTitle: "अधिकतम 3 मंडियों की तुलना", compareSub: "आपकी मात्रा और परिवहन दर के आधार पर शुद्ध लाभ"
      }
    };

    const CROP_META = {
      Rice: { icon: "🌾", bn: "ধান", hi: "धान" }, Wheat: { icon: "🌿", bn: "গম", hi: "गेहूं" },
      Potato: { icon: "🥔", bn: "আলু", hi: "आलू" }, Onion: { icon: "🧅", bn: "পেঁয়াজ", hi: "प्याज" },
      Tomato: { icon: "🍅", bn: "টমেটো", hi: "टमाटर" }, Maize: { icon: "🌽", bn: "ভুট্টা", hi: "मक्का" },
      Mustard: { icon: "🌼", bn: "সরষে", hi: "सरसों" }, Jute: { icon: "🌱", bn: "পাট", hi: "जूट" },
      Brinjal: { icon: "🍆", bn: "বেগুন", hi: "बैंगन" }, Cauliflower: { icon: "🥦", bn: "ফুলকপি", hi: "फूलगोभी" }
    };

    const FALLBACK_CROPS = [
      { id: "1", icon: "🌾", en: "Rice", bn: "ধান", hi: "धान", benchmarkLabel: "30-day avg", benchmark: 2441 },
      { id: "2", icon: "🥔", en: "Potato", bn: "আলু", hi: "आलू", benchmarkLabel: "30-day avg", benchmark: 999 },
      { id: "3", icon: "🧅", en: "Onion", bn: "পেঁয়াজ", hi: "प्याज", benchmarkLabel: "30-day avg", benchmark: 4967 },
      { id: "4", icon: "🌼", en: "Mustard", bn: "সরষে", hi: "सरसों", benchmarkLabel: "30-day avg", benchmark: 6613 },
      { id: "5", icon: "🍅", en: "Tomato", bn: "টমেটো", hi: "टमाटर", benchmarkLabel: "30-day avg", benchmark: 3120 },
      { id: "6", icon: "🌿", en: "Wheat", bn: "গম", hi: "गेहूं", benchmarkLabel: "30-day avg", benchmark: 2610 }
    ];

    const FALLBACK_RECORDS = [
      { id: "1:1", cropId: "1", mandi: "Kalyani APMC", district: "Nadia", variety: "", min: 2440, modal: 2485, max: 2520, changePct: 1.2, distanceKm: 12, history7: [2430, 2440, 2450, 2460, 2470, 2480, 2485] },
      { id: "1:2", cropId: "1", mandi: "Chakdah APMC", district: "Nadia", variety: "", min: 2420, modal: 2465, max: 2500, changePct: 0.8, distanceKm: 18, history7: [2435, 2440, 2445, 2445, 2455, 2460, 2465] },
      { id: "1:3", cropId: "1", mandi: "Bethuadahari APMC", district: "Nadia", variety: "", min: 2430, modal: 2475, max: 2510, changePct: 1.1, distanceKm: 28, history7: [2430, 2440, 2445, 2450, 2460, 2470, 2475] },
      { id: "1:4", cropId: "1", mandi: "Burdwan APMC", district: "Purba Bardhaman", variety: "", min: 2460, modal: 2490, max: 2530, changePct: 1.5, distanceKm: 52, history7: [2430, 2445, 2450, 2465, 2470, 2485, 2490] },
      { id: "1:5", cropId: "1", mandi: "Kandi APMC", district: "Murshidabad", variety: "", min: 2450, modal: 2500, max: 2550, changePct: 1.3, distanceKm: 68, history7: [2440, 2455, 2460, 2475, 2480, 2490, 2500] },
      { id: "2:2", cropId: "2", mandi: "Chakdah APMC", district: "Nadia", variety: "", min: 1080, modal: 1130, max: 1180, changePct: 2.4, distanceKm: 18, history7: [1060, 1080, 1090, 1100, 1110, 1120, 1130] },
      { id: "2:6", cropId: "2", mandi: "Champadanga APMC", district: "Hooghly", variety: "", min: 980, modal: 1040, max: 1090, changePct: 1.8, distanceKm: 44, history7: [990, 1000, 1010, 1020, 1025, 1035, 1040] },
      { id: "2:3", cropId: "2", mandi: "Bethuadahari APMC", district: "Nadia", variety: "", min: 940, modal: 980, max: 1020, changePct: -1.2, distanceKm: 28, history7: [1010, 1005, 995, 990, 985, 982, 980] },
      { id: "3:7", cropId: "3", mandi: "Habra APMC", district: "North 24 Parganas", variety: "", min: 5300, modal: 5500, max: 5700, changePct: 3.2, distanceKm: 34, history7: [5150, 5200, 5280, 5350, 5400, 5460, 5500] },
      { id: "3:8", cropId: "3", mandi: "Bara Bazar Posta APMC", district: "Kolkata", variety: "", min: 4600, modal: 4800, max: 5100, changePct: 1.5, distanceKm: 56, history7: [4650, 4680, 4700, 4730, 4760, 4780, 4800] },
      { id: "4:9", cropId: "4", mandi: "Rampurhat APMC", district: "Birbhum", variety: "", min: 8200, modal: 8550, max: 8900, changePct: 4.1, distanceKm: 118, history7: [8050, 8150, 8220, 8300, 8400, 8480, 8550] },
      { id: "4:10", cropId: "4", mandi: "Nadia APMC", district: "Nadia", variety: "", min: 8000, modal: 8400, max: 8600, changePct: 2.8, distanceKm: 22, history7: [8020, 8100, 8160, 8240, 8300, 8350, 8400] },
      { id: "5:1", cropId: "5", mandi: "Kalyani APMC", district: "Nadia", variety: "", min: 3050, modal: 3280, max: 3500, changePct: 2.9, distanceKm: 12, history7: [3100, 3140, 3170, 3200, 3230, 3260, 3280] },
      { id: "6:4", cropId: "6", mandi: "Burdwan APMC", district: "Purba Bardhaman", variety: "", min: 2580, modal: 2640, max: 2710, changePct: 0.9, distanceKm: 52, history7: [2595, 2605, 2610, 2620, 2628, 2635, 2640] }
    ];

    let CROPS = [];
    let MANDI_RECORDS = [];
    let SERIES = {};
    let DATA_INFO = {};
    let pendingEmail = "";

    const state = {
      page: "dashboard",
      theme: "light",
      lang: "en",
      selectedCrop: null,
      selectedDistrict: "all",
      searchQuery: "",
      quantityQtl: 25,
      transportRate: 2.5,
      distanceOffset: 0,
      sortBy: "netProfit",
      sortDir: "desc",
      pageIndex: 0,
      pageSize: 5,
      compareIds: [],
      dataSaver: false,
      user: null,
      token: null,
      chartVisible: false,
      alerts: []
    };

    try {
      const savedTheme = localStorage.getItem("alphamandi_theme");
      if (savedTheme && ["light", "dark", "sunset"].includes(savedTheme)) state.theme = savedTheme;
      const u = localStorage.getItem("xyzmandi_user"), t = localStorage.getItem("xyzmandi_token");
      if (u && t) { state.user = JSON.parse(u); state.token = t; }
      else { const al = localStorage.getItem("xyzmandi_alerts"); if (al) state.alerts = JSON.parse(al); }
    } catch (e) {}

    function saveState() {
      try {
        localStorage.setItem("alphamandi_theme", state.theme);
        if (state.user && state.token) {
          localStorage.setItem("xyzmandi_user", JSON.stringify(state.user));
          localStorage.setItem("xyzmandi_token", state.token);
          localStorage.removeItem("xyzmandi_alerts");
        } else {
          localStorage.removeItem("xyzmandi_user");
          localStorage.removeItem("xyzmandi_token");
          localStorage.setItem("xyzmandi_alerts", JSON.stringify(state.alerts));
        }
      } catch (e) {}
    }

    async function api(path, { method = "GET", body } = {}) {
      const headers = { "Content-Type": "application/json" };
      if (state.token) headers.Authorization = "Bearer " + state.token;
      let res;
      try {
        res = await fetch(API_BASE + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
      } catch (e) {
        throw new Error("Cannot reach the server. Check your connection and try again.");
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(data.error || res.statusText);
        err.status = res.status; err.data = data;
        throw err;
      }
      return data;
    }

    function buildFallbackSeries(cropId) {
      const cropRows = FALLBACK_RECORDS.filter(r => r.cropId === cropId);
      const avgModal = cropRows.length ? Math.round(cropRows.reduce((s, r) => s + r.modal, 0) / cropRows.length) : 2500;
      const pts = [];
      for (let i = 29; i >= 0; i--) {
        const d = new Date(2026, 11, 1); d.setDate(d.getDate() - i);
        const modal = Math.round(avgModal * (1 - Math.sin(i * 0.42) * 0.035 - i * 0.0008));
        pts.push({ dateLabel: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }), modal, min: Math.round(modal * 0.94), max: Math.round(modal * 1.05) });
      }
      return pts;
    }

    async function loadSnapshot() {
      const isPlaceholderHost = API_BASE.includes("YOUR_USERNAME");
      const isHostedHere = ["localhost", "127.0.0.1"].includes(location.hostname) || (!isPlaceholderHost && location.protocol === "https:");
      if (!isHostedHere) throw new Error("offline-preview");

      const d = await api("/market/snapshot");
      CROPS = d.crops.map(c => {
        const m = CROP_META[c.name] || { icon: "🌾", bn: c.name, hi: c.name };
        const s = d.series[String(c.id)] || [];
        const avg = s.length ? Math.round(s.reduce((t, p) => t + p.modal, 0) / s.length) : 0;
        return { id: String(c.id), icon: m.icon, en: c.name, bn: m.bn, hi: m.hi, benchmarkLabel: "30-day avg", benchmark: avg };
      });
      MANDI_RECORDS = d.records.map(r => ({
        id: `${r.crop_id}:${r.mandi_id}`, cropId: String(r.crop_id), mandi: r.mandi, district: r.district, variety: "",
        min: r.min, modal: r.modal, max: r.max, changePct: r.change_pct, distanceKm: r.distance_km,
        history7: r.history7, priceDate: r.price_date, source: r.source, status: r.status
      }));
      SERIES = {};
      for (const id in d.series) {
        SERIES[id] = d.series[id].map(p => ({
          dateLabel: new Date(p.date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
          modal: p.modal, min: p.min, max: p.max
        }));
      }
      DATA_INFO = { asOf: d.as_of, status: d.status };
      document.getElementById("dataSourceBadge").textContent =
        `${d.status === "DEMO" ? "DEMO DATA" : "Live data"} · West Bengal · ${d.as_of || "Dec 2026"}`;
    }

    function alertFromApi(a) {
      return { id: String(a.id), cropId: String(a.crop_id), mandiId: a.mandi_id ? `${a.crop_id}:${a.mandi_id}` : "", targetPrice: a.target_price, active: a.active };
    }
    function alertBody(a, active) {
      const m = a.mandiId.split(":")[1];
      return { crop_id: Number(a.cropId), mandi_id: m ? Number(m) : null, target_price: a.targetPrice, condition: "above", active };
    }
    async function loadAlerts() {
      if (!state.token) return;
      try { state.alerts = (await api("/alerts")).map(alertFromApi); } catch (e) { showToast(e.message, "warn"); }
      renderAlertsPage();
    }
    async function addAlert(cropId, recId, price) {
      if (!(price > 0)) { showToast("Enter a target price above zero.", "warn"); return; }
      try {
        if (state.token && !state.token.startsWith("preview-")) {
          const m = recId.split(":")[1];
          const a = await api("/alerts", { method: "POST", body: { crop_id: Number(cropId), mandi_id: Number(m), target_price: price, condition: "above" } });
          state.alerts.unshift(alertFromApi(a));
        } else {
          state.alerts.unshift({ id: "a_" + Date.now(), cropId, mandiId: recId, targetPrice: price, active: true });
        }
        saveState(); renderAlertsPage(); showToast("Price alert saved!", "success");
      } catch (e) { showToast(e.message, "warn"); }
    }
    async function toggleAlert(a) {
      try {
        if (state.token && !state.token.startsWith("preview-")) await api(`/alerts/${a.id}`, { method: "PUT", body: alertBody(a, !a.active) });
        a.active = !a.active; saveState(); renderAlertsPage();
      } catch (e) { showToast(e.message, "warn"); }
    }
    async function removeAlert(id) {
      try {
        if (state.token && !state.token.startsWith("preview-")) await api(`/alerts/${id}`, { method: "DELETE" });
        state.alerts = state.alerts.filter(x => x.id !== id); saveState(); renderAlertsPage();
      } catch (e) { showToast(e.message, "warn"); }
    }

    function fmtINR(n) { return "₹" + Math.round(n).toLocaleString("en-IN"); }

    function showToast(msg, tone = "info") {
      const wrap = document.getElementById("toastContainer");
      const el = document.createElement("div");
      const colors = tone === "success" ? "bg-[#1B4332] text-white border-emerald-400"
        : tone === "warn" ? "bg-[#B45309] text-white border-amber-300" : "th-surface border";
      el.className = `pointer-events-auto px-4 py-3 rounded-xl border shadow-lg text-xs font-bold animate-fade-up ${colors}`;
      el.textContent = msg;
      wrap.appendChild(el);
      setTimeout(() => { el.remove(); }, 3000);
    }

    function applyTheme(themeName) {
      state.theme = themeName;
      document.body.setAttribute("data-theme", themeName);
      document.querySelectorAll("[data-theme-btn]").forEach(btn => {
        const active = btn.getAttribute("data-theme-btn") === themeName;
        btn.className = active
          ? "theme-btn px-2 py-1 text-xs font-semibold rounded-md bg-white text-[#1B4332]"
          : "theme-btn px-2 py-1 text-xs font-semibold rounded-md text-white/90 hover:bg-white/15";
      });
      saveState();
      if (state.page === "detail" && state.chartVisible) drawTrendChart(getCrop(state.selectedCrop));
    }

    function getCrop(cropId) { return CROPS.find(c => c.id === cropId) || CROPS[0]; }
    function getCropLabel(crop) { return !crop ? "" : state.lang === "bn" ? crop.bn : state.lang === "hi" ? crop.hi : crop.en; }

    function computeRow(r) {
      const effDist = Math.max(2, r.distanceKm + state.distanceOffset);
      const gross = r.modal * state.quantityQtl;
      const transportCost = Math.round(effDist * state.transportRate * state.quantityQtl);
      return { ...r, effDist, gross, transportCost, netProfit: gross - transportCost };
    }

    function getFilteredRows() {
      const q = state.searchQuery.trim().toLowerCase();
      let rows = MANDI_RECORDS.filter(r => r.cropId === state.selectedCrop);
      if (state.selectedDistrict !== "all") rows = rows.filter(r => r.district === state.selectedDistrict);
      if (q) rows = rows.filter(r => r.mandi.toLowerCase().includes(q) || r.district.toLowerCase().includes(q));
      rows = rows.map(computeRow);
      rows.sort((a, b) => {
        const dir = state.sortDir === "asc" ? 1 : -1;
        if (state.sortBy === "mandi") return a.mandi.localeCompare(b.mandi) * dir;
        if (state.sortBy === "distance") return (a.effDist - b.effDist) * dir;
        return ((a[state.sortBy] || 0) - (b[state.sortBy] || 0)) * dir;
      });
      return rows;
    }

    function sparklineSvg(arr, changePct) {
      if (!arr || arr.length < 2) return "";
      const min = Math.min(...arr), max = Math.max(...arr), span = max - min || 1;
      const pts = arr.map((v, i) => `${((i / (arr.length - 1)) * 72 + 4).toFixed(1)},${(24 - ((v - min) / span) * 18).toFixed(1)}`).join(" ");
      const stroke = changePct > 0 ? "#16A34A" : changePct < 0 ? "#DC2626" : "#6B7280";
      return `<svg width="80" height="28" viewBox="0 0 80 28" aria-hidden="true"><polyline fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${pts}"/></svg>`;
    }

    function trendBadge(changePct) {
      if (changePct > 0) return `<span class="badge-up inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold">▲ +${changePct}%</span>`;
      if (changePct < 0) return `<span class="badge-down inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold">▼ ${changePct}%</span>`;
      return `<span class="badge-flat inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold">— 0.0%</span>`;
    }

    function applyI18n() {
      const dict = I18N[state.lang] || I18N.en;
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
      });
      document.querySelectorAll(".lang-btn").forEach(btn => {
        const active = btn.getAttribute("data-lang") === state.lang;
        btn.className = active ? "lang-btn px-2 py-1 text-xs font-semibold rounded-md bg-white text-[#1B4332]"
          : "lang-btn px-2 py-1 text-xs font-semibold rounded-md text-white/90 hover:bg-white/15";
      });
    }

    function renderCropPicker() {
      document.getElementById("cropPicker").innerHTML = CROPS.map(c => {
        const active = c.id === state.selectedCrop;
        return `
          <button type="button" data-crop="${c.id}" class="crop-pill glow-hover flex items-center gap-2.5 p-3 rounded-xl border text-left ${active ? "crop-pill-active" : "th-surface-alt"}">
            <span class="text-2xl" aria-hidden="true">${c.icon}</span>
            <div class="min-w-0">
              <div class="text-sm font-extrabold truncate">${getCropLabel(c)}</div>
              <div class="text-[11px] ${active ? "text-white/85" : "th-muted"}">${c.benchmarkLabel}: ${fmtINR(c.benchmark)}</div>
            </div>
          </button>
        `;
      }).join("");
    }

    function populateDistricts() {
      const select = document.getElementById("districtSelect");
      const districts = [...new Set(MANDI_RECORDS.filter(r => r.cropId === state.selectedCrop).map(r => r.district))].sort();
      const prev = state.selectedDistrict;
      select.innerHTML = `<option value="all">All Districts (${districts.length})</option>` + districts.map(d => `<option value="${d}">${d}</option>`).join("");
      if (districts.includes(prev)) select.value = prev;
      else { select.value = "all"; state.selectedDistrict = "all"; }
    }

    function renderBestHero(rows) {
      const hero = document.getElementById("bestMandiHero");
      if (!rows.length) { hero.innerHTML = `<div class="text-sm font-semibold">No mandis match the current filter.</div>`; return; }
      const best = [...rows].sort((a, b) => b.netProfit - a.netProfit)[0];
      const crop = getCrop(state.selectedCrop);
      const inCompare = state.compareIds.includes(best.id);
      hero.innerHTML = `
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div class="space-y-1">
            <div class="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-white/95 text-[#1B4332] text-xs font-extrabold">
              <span>🏆 Best Net Profit Mandi</span><span>·</span><span>${crop.icon} ${getCropLabel(crop)}</span>
            </div>
            <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight">${best.mandi} <span class="text-base font-medium opacity-85">(${best.district})</span></h2>
            <p class="text-xs sm:text-sm opacity-90">Modal ${fmtINR(best.modal)}/qtl · ${best.effDist} km away · Gross ${fmtINR(best.gross)} − Transport ${fmtINR(best.transportCost)}</p>
          </div>
          <div class="flex flex-wrap items-center gap-3 sm:gap-4">
            <div class="bg-black/25 border border-white/25 rounded-xl px-4 py-2.5 text-right">
              <div class="text-[11px] uppercase tracking-wider opacity-85 font-bold">Estimated Net Profit</div>
              <div class="text-2xl sm:text-3xl font-extrabold">${fmtINR(best.netProfit)}</div>
            </div>
            <button type="button" data-toggle-compare="${best.id}" class="glow-hover px-4 py-2.5 rounded-xl text-xs font-extrabold ${inCompare ? "bg-white text-[#1B4332]" : "bg-[#B45309] text-white"}">
              ${inCompare ? "✓ In Compare" : "+ Add to Compare"}
            </button>
          </div>
        </div>
      `;
    }

    function renderMandiTable() {
      const rows = getFilteredRows();
      renderBestHero(rows);
      document.getElementById("rowCountBadge").textContent = `${rows.length} mandis`;
      const effSize = state.dataSaver ? 3 : state.pageSize;
      const start = state.pageIndex * effSize;
      const paged = rows.slice(start, start + effSize);
      const tbody = document.getElementById("mandiTableBody");
      const mobile = document.getElementById("mandiMobileCards");

      if (!paged.length) {
        tbody.innerHTML = `<tr><td colspan="10" class="py-8 text-center th-muted font-medium">No mandis match your filter.</td></tr>`;
        mobile.innerHTML = `<div class="p-6 text-center th-muted text-sm">No mandis match your filter.</div>`;
      } else {
        tbody.innerHTML = paged.map(r => {
          const checked = state.compareIds.includes(r.id);
          return `
            <tr class="table-row-hover">
              <td class="py-3 px-4"><input type="checkbox" data-toggle-compare="${r.id}" ${checked ? "checked" : ""} class="w-4 h-4 accent-emerald-700 cursor-pointer" aria-label="Compare ${r.mandi}" /></td>
              <td class="py-3 px-3"><div class="font-bold th-title">${r.mandi}</div><div class="text-xs th-muted">${r.district}</div></td>
              <td class="py-3 px-3 text-right font-medium th-muted">${fmtINR(r.min)}</td>
              <td class="py-3 px-3 text-right font-extrabold th-title">${fmtINR(r.modal)}</td>
              <td class="py-3 px-3 text-right font-medium th-muted">${fmtINR(r.max)}</td>
              <td class="py-3 px-3 text-center">${trendBadge(r.changePct)}</td>
              <td class="py-3 px-3 sparkline-cell text-center">${sparklineSvg(r.history7, r.changePct)}</td>
              <td class="py-3 px-3 text-right th-muted">${r.effDist} km</td>
              <td class="py-3 px-4 text-right"><div class="font-extrabold th-title text-base">${fmtINR(r.netProfit)}</div><div class="text-[11px] th-muted">-${fmtINR(r.transportCost)} trans.</div></td>
              <td class="py-3 px-3 text-center"><button type="button" data-quick-alert="${r.id}" class="glow-hover px-2.5 py-1 rounded-lg text-xs font-bold border th-surface-alt" title="Set price alert">🔔</button></td>
            </tr>
          `;
        }).join("");

        mobile.innerHTML = paged.map(r => {
          const checked = state.compareIds.includes(r.id);
          return `
            <div class="th-surface rounded-xl border p-3.5 shadow-sm space-y-2.5 glow-hover">
              <div class="flex items-start justify-between gap-2">
                <div><div class="font-extrabold th-title text-base">${r.mandi}</div><div class="text-xs th-muted">${r.district} · ${r.effDist} km</div></div>
                ${trendBadge(r.changePct)}
              </div>
              <div class="grid grid-cols-3 gap-2 th-surface-alt rounded-lg p-2 text-center border">
                <div><div class="text-[10px] th-muted uppercase">Min</div><div class="text-xs font-bold">${fmtINR(r.min)}</div></div>
                <div><div class="text-[10px] th-muted uppercase">Modal</div><div class="text-sm font-extrabold th-title">${fmtINR(r.modal)}</div></div>
                <div><div class="text-[10px] th-muted uppercase">Max</div><div class="text-xs font-bold">${fmtINR(r.max)}</div></div>
              </div>
              <div class="flex items-center justify-between pt-1">
                <div><div class="text-[11px] th-muted">Est. Net Profit (${state.quantityQtl} qtl)</div><div class="text-lg font-extrabold th-title">${fmtINR(r.netProfit)}</div></div>
                <div class="flex items-center gap-2">
                  <button type="button" data-quick-alert="${r.id}" class="px-2.5 py-1.5 rounded-lg text-xs font-bold border th-surface-alt">🔔</button>
                  <button type="button" data-toggle-compare="${r.id}" class="px-3 py-1.5 rounded-lg text-xs font-bold ${checked ? "bg-[#1B4332] text-white" : "th-sage-pill"}">${checked ? "✓ Compared" : "+ Compare"}</button>
                </div>
              </div>
            </div>
          `;
        }).join("");
      }

      const end = Math.min(start + effSize, rows.length);
      document.getElementById("windowInfo").textContent = rows.length ? `Showing ${start + 1}–${end} of ${rows.length} (Virtualised)` : "0 results";
      document.getElementById("prevPageBtn").disabled = state.pageIndex === 0;
      document.getElementById("nextPageBtn").disabled = end >= rows.length;
      renderCompareTray();
    }

    function renderCompareTray() {
      const tray = document.getElementById("compareTray");
      const chips = document.getElementById("trayChips");
      document.getElementById("navCompareCount").textContent = `${state.compareIds.length}/3`;
      if (!state.compareIds.length || state.page === "login") { tray.classList.add("hidden"); return; }
      tray.classList.remove("hidden");
      chips.innerHTML = state.compareIds.map(id => {
        const rec = MANDI_RECORDS.find(m => m.id === id);
        if (!rec) return "";
        return `<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/15 text-white text-xs font-bold">${rec.mandi} <button type="button" data-toggle-compare="${id}" class="hover:opacity-75 font-extrabold" aria-label="Remove ${rec.mandi}">×</button></span>`;
      }).join("");
    }

    function toggleCompare(id) {
      const idx = state.compareIds.indexOf(id);
      if (idx >= 0) state.compareIds.splice(idx, 1);
      else {
        if (state.compareIds.length >= 3) { showToast("You can compare up to 3 mandis at once.", "warn"); return; }
        state.compareIds.push(id);
      }
      renderMandiTable();
      if (state.page === "compare") renderComparePage();
    }

    function get30DaySeries(cropId) { return SERIES[cropId] || []; }

    function initLazyChartObserver() {
      const target = document.getElementById("chartLazyWrapper");
      if (!("IntersectionObserver" in window)) { revealChart(); return; }
      const obs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          obs.disconnect();
          if (state.dataSaver) {
            document.getElementById("chartSkeletonText").textContent = "2G Mode: Chart paused to save bandwidth.";
            document.getElementById("manualLoadChartBtn").classList.remove("hidden");
          } else setTimeout(revealChart, 120);
        }
      }, { threshold: 0.1 });
      obs.observe(target);
    }

    function revealChart() {
      state.chartVisible = true;
      document.getElementById("chartSkeleton").classList.add("hidden");
      document.getElementById("chartContainer").classList.remove("hidden");
      drawTrendChart(getCrop(state.selectedCrop));
    }

    function renderCropDetailPage() {
      const crop = getCrop(state.selectedCrop);
      document.getElementById("detailTitle").textContent = `${crop.icon} ${getCropLabel(crop)} — 30-Day Price Trend`;
      document.getElementById("detailMspPill").textContent = `${crop.benchmarkLabel}: ${fmtINR(crop.benchmark)}/qtl`;
      const cropRows = MANDI_RECORDS.filter(r => r.cropId === state.selectedCrop).map(computeRow);
      if (!cropRows.length) return;
      const topMandi = [...cropRows].sort((a, b) => b.modal - a.modal)[0];
      const lowMandi = [...cropRows].sort((a, b) => a.modal - b.modal)[0];
      const avgModal = Math.round(cropRows.reduce((s, r) => s + r.modal, 0) / cropRows.length);

      document.getElementById("detailStatsGrid").innerHTML = `
        <div class="th-surface glow-hover rounded-2xl border p-4 shadow-sm">
          <div class="text-xs font-bold uppercase th-accent-label">Highest Modal Mandi</div>
          <div class="text-xl font-extrabold th-title mt-1">${fmtINR(topMandi.modal)}/qtl</div>
          <div class="text-xs th-muted">${topMandi.mandi} (${topMandi.district})</div>
        </div>
        <div class="th-surface glow-hover rounded-2xl border p-4 shadow-sm">
          <div class="text-xs font-bold uppercase th-accent-label">Lowest Modal Mandi</div>
          <div class="text-xl font-extrabold th-title mt-1">${fmtINR(lowMandi.modal)}/qtl</div>
          <div class="text-xs th-muted">${lowMandi.mandi} (${lowMandi.district})</div>
        </div>
        <div class="th-surface glow-hover rounded-2xl border p-4 shadow-sm">
          <div class="text-xs font-bold uppercase th-accent-label">Market Spread</div>
          <div class="text-xl font-extrabold th-title mt-1">${fmtINR(topMandi.modal - lowMandi.modal)}/qtl</div>
          <div class="text-xs th-muted">Avg across ${cropRows.length} mandis: ${fmtINR(avgModal)}</div>
        </div>
      `;
      state.chartVisible = false;
      document.getElementById("chartSkeleton").classList.remove("hidden");
      document.getElementById("chartContainer").classList.add("hidden");
      document.getElementById("manualLoadChartBtn").classList.add("hidden");
      initLazyChartObserver();
    }

    function drawTrendChart(crop) {
      const svg = document.getElementById("trendSvg");
      const data = get30DaySeries(crop.id);
      if (!data.length) { svg.innerHTML = ""; return; }
      const W = 760, H = 260, padL = 56, padR = 20, padT = 20, padB = 34;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const allVals = data.flatMap(d => [d.min, d.max, crop.benchmark]);
      const minV = Math.floor(Math.min(...allVals) * 0.96), maxV = Math.ceil(Math.max(...allVals) * 1.03), span = maxV - minV || 1;
      const xOf = i => padL + (i / (data.length - 1)) * plotW;
      const yOf = v => padT + plotH - ((v - minV) / span) * plotH;

      const styles = getComputedStyle(document.body);
      const lineStroke = styles.getPropertyValue("--leaf").trim() || "#2D6A4F";
      const areaFill = styles.getPropertyValue("--sage").trim() || "#D8F3DC";
      const mspStroke = styles.getPropertyValue("--soil").trim() || "#7F4F24";
      const gridStroke = styles.getPropertyValue("--border-warm").trim() || "#E3DCCB";
      const labelColor = styles.getPropertyValue("--text-muted").trim() || "#6B7280";

      const linePts = data.map((d, i) => `${xOf(i).toFixed(1)},${yOf(d.modal).toFixed(1)}`).join(" ");
      const areaPts = `${padL},${padT + plotH} ${linePts} ${padL + plotW},${padT + plotH}`;
      const mspY = yOf(crop.benchmark).toFixed(1);

      let grid = "";
      for (let g = 0; g <= 4; g++) {
        const val = Math.round(minV + (span * g) / 4), y = yOf(val).toFixed(1);
        grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${gridStroke}" stroke-width="1"/>`;
        grid += `<text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="11" fill="${labelColor}">₹${val}</text>`;
      }
      const xLabels = [0, 7, 14, 21, data.length - 1].filter(i => data[i]).map(i => `<text x="${xOf(i).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="${labelColor}">${data[i].dateLabel}</text>`).join("");

      svg.innerHTML = `
        ${grid}${xLabels}
        ${state.dataSaver ? "" : `<polygon points="${areaPts}" fill="${areaFill}" opacity="0.55" />`}
        <line x1="${padL}" y1="${mspY}" x2="${W - padR}" y2="${mspY}" stroke="${mspStroke}" stroke-width="2" stroke-dasharray="6,4" />
        <polyline fill="none" stroke="${lineStroke}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${linePts}" />
        <line id="scrubLine" x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" stroke="${lineStroke}" stroke-width="1.5" stroke-dasharray="3,3" visibility="hidden" />
        <circle id="scrubDot" cx="0" cy="0" r="6" fill="${lineStroke}" stroke="#FFFFFF" stroke-width="2" visibility="hidden" />
      `;
      const scrubLine = svg.querySelector("#scrubLine"), scrubDot = svg.querySelector("#scrubDot"), readout = document.getElementById("scrubReadout");
      function handleScrub(clientX) {
        const rect = svg.getBoundingClientRect();
        const clamped = Math.max(padL, Math.min(W - padR, ((clientX - rect.left) / rect.width) * W));
        const idx = Math.round(((clamped - padL) / plotW) * (data.length - 1));
        const pt = data[idx], cx = xOf(idx).toFixed(1), cy = yOf(pt.modal).toFixed(1);
        scrubLine.setAttribute("x1", cx); scrubLine.setAttribute("x2", cx); scrubLine.setAttribute("visibility", "visible");
        scrubDot.setAttribute("cx", cx); scrubDot.setAttribute("cy", cy); scrubDot.setAttribute("visibility", "visible");
        readout.textContent = `${pt.dateLabel}: Modal ${fmtINR(pt.modal)}/qtl (Min ${fmtINR(pt.min)} · Max ${fmtINR(pt.max)})`;
      }
      svg.onmousemove = e => handleScrub(e.clientX);
      svg.ontouchmove = e => { if (e.touches && e.touches[0]) handleScrub(e.touches[0].clientX); };
    }

    function renderComparePage() {
      const container = document.getElementById("compareContent");
      const items = state.compareIds.map(id => MANDI_RECORDS.find(r => r.id === id)).filter(Boolean).map(computeRow);
      if (!items.length) {
        container.innerHTML = `<div class="text-center py-10 space-y-3"><div class="text-4xl">⚖️</div><p class="th-muted font-medium">No mandis selected for comparison yet.</p><button type="button" id="goDashFromCmp" class="glow-hover px-4 py-2 rounded-xl bg-[#1B4332] text-white text-sm font-bold">Pick Mandis from Dashboard</button></div>`;
        const btn = document.getElementById("goDashFromCmp");
        if (btn) btn.onclick = () => switchPage("dashboard");
        return;
      }
      const sorted = [...items].sort((a, b) => b.netProfit - a.netProfit), winner = sorted[0], runnerUp = sorted[1];
      const advantage = runnerUp ? winner.netProfit - runnerUp.netProfit : 0;
      const decisionBanner = `
        <div class="mb-5 rounded-xl th-sage-pill border p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="text-xs font-extrabold uppercase">Recommended Decision</div>
            <div class="text-lg font-extrabold">Sell at ${winner.mandi} (${winner.district})</div>
            <div class="text-xs opacity-90">${runnerUp ? `Earns ${fmtINR(advantage)} more net profit than ${runnerUp.mandi} for ${state.quantityQtl} quintals.` : `Estimated net profit: ${fmtINR(winner.netProfit)} for ${state.quantityQtl} quintals.`}</div>
          </div>
          <div class="text-2xl font-extrabold">${fmtINR(winner.netProfit)}</div>
        </div>
      `;
      const cards = items.map(item => {
        const isWin = item.id === winner.id;
        return `
          <div class="glow-hover rounded-2xl border p-4 space-y-3 ${isWin ? "th-surface ring-2 ring-emerald-500/40" : "th-surface-alt"}">
            <div class="flex items-start justify-between gap-2">
              <div>
                ${isWin ? `<span class="inline-block px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-extrabold uppercase mb-1">Best Choice</span>` : ""}
                <h3 class="text-lg font-extrabold th-title">${item.mandi}</h3>
                <p class="text-xs th-muted">${item.district} · ${getCropLabel(getCrop(item.cropId))}</p>
              </div>
              <button type="button" data-toggle-compare="${item.id}" class="text-xs font-bold text-red-500 hover:underline">Remove</button>
            </div>
            <dl class="space-y-1.5 text-sm border-t pt-3" style="border-color: var(--border-warm);">
              <div class="flex justify-between"><dt class="th-muted">Modal Rate</dt><dd class="font-bold">${fmtINR(item.modal)}/qtl</dd></div>
              <div class="flex justify-between"><dt class="th-muted">Min – Max</dt><dd class="font-medium">${fmtINR(item.min)} – ${fmtINR(item.max)}</dd></div>
              <div class="flex justify-between"><dt class="th-muted">Distance</dt><dd class="font-medium">${item.effDist} km</dd></div>
              <div class="flex justify-between"><dt class="th-muted">Gross Revenue</dt><dd class="font-bold">${fmtINR(item.gross)}</dd></div>
              <div class="flex justify-between"><dt class="th-muted">Transport Cost</dt><dd class="font-bold text-red-500">-${fmtINR(item.transportCost)}</dd></div>
              <div class="flex justify-between border-t pt-2 text-base" style="border-color: var(--border-warm);"><dt class="font-extrabold th-title">Net Profit</dt><dd class="font-extrabold th-title">${fmtINR(item.netProfit)}</dd></div>
            </dl>
          </div>
        `;
      }).join("");
      container.innerHTML = decisionBanner + `<div class="grid grid-cols-1 md:grid-cols-3 gap-4">${cards}</div>`;
    }

    function populateAlertSelectors() {
      const cropSel = document.getElementById("alertCropSelect"), mandiSel = document.getElementById("alertMandiSelect");
      cropSel.innerHTML = CROPS.map(c => `<option value="${c.id}">${c.icon} ${getCropLabel(c)}</option>`).join("");
      const updateMandis = () => {
        mandiSel.innerHTML = MANDI_RECORDS.filter(r => r.cropId === cropSel.value).map(m => `<option value="${m.id}">${m.mandi} (${m.district}) — ${fmtINR(m.modal)}/qtl</option>`).join("");
      };
      cropSel.onchange = updateMandis;
      updateMandis();
    }

    function renderAlertsPage() {
      document.getElementById("navAlertCount").textContent = state.alerts.filter(a => a.active).length;
      const list = document.getElementById("alertsList");
      if (!state.alerts.length) {
        list.innerHTML = `<div class="p-6 text-center th-muted text-sm border border-dashed rounded-xl">No saved alerts yet. Create one on the left!</div>`;
        return;
      }
      list.innerHTML = state.alerts.map(a => {
        const rec = MANDI_RECORDS.find(r => r.id === a.mandiId), crop = getCrop(a.cropId), currentModal = rec ? rec.modal : 0, hit = currentModal >= a.targetPrice;
        return `
          <div class="glow-hover p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${hit ? "border-emerald-500 bg-emerald-500/10" : "th-surface-alt"}">
            <div>
              <div class="flex items-center gap-2">
                <span class="font-extrabold th-title text-sm">${crop.icon} ${getCropLabel(crop)} · ${rec ? rec.mandi : a.mandiId}</span>
                ${hit ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-600 text-white">TARGET HIT</span>` : ""}
              </div>
              <div class="text-xs th-muted mt-0.5">Target: <strong>${fmtINR(a.targetPrice)}/qtl</strong> · Current Modal: <strong>${fmtINR(currentModal)}/qtl</strong></div>
            </div>
            <div class="flex items-center gap-2">
              <button type="button" data-toggle-alert="${a.id}" class="px-2.5 py-1 rounded-lg text-xs font-bold ${a.active ? "th-sage-pill" : "bg-gray-500/20 th-muted"}">${a.active ? "Active" : "Paused"}</button>
              <button type="button" data-del-alert="${a.id}" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-red-500/15 text-red-600 border border-red-500/30">Delete</button>
            </div>
          </div>
        `;
      }).join("");
    }

    function switchPage(pageName) {
      state.page = pageName;
      ["dashboard", "detail", "compare", "alerts", "login"].forEach(p => document.getElementById(`page-${p}`).classList.toggle("hidden", p !== pageName));
      document.querySelectorAll(".nav-tab").forEach(tab => tab.classList.toggle("tab-active", tab.getAttribute("data-page") === pageName));
      renderCompareTray();
      if (pageName === "detail") renderCropDetailPage();
      if (pageName === "compare") renderComparePage();
      if (pageName === "alerts") renderAlertsPage();
    }

    function triggerLoginAnimation(user) {
      const authBtn = document.getElementById("authBtn"), banner = document.getElementById("welcomeBanner");
      document.getElementById("welcomeAvatar").textContent = user.role === "farmer" ? "👨‍🌾" : user.role === "admin" ? "🛡️" : "🚛";
      document.getElementById("welcomeTitle").textContent = `Welcome, ${user.name}!`;
      document.getElementById("welcomeSub").textContent = `Signed in as ${user.role} · Alerts synced.`;
      banner.classList.remove("hidden", "animate-login-banner");
      authBtn.classList.remove("animate-auth-pulse");
      void banner.offsetWidth;
      banner.classList.add("animate-login-banner");
      authBtn.classList.add("animate-auth-pulse");
    }

    function updateAuthUI() {
      const btnLabel = document.getElementById("authBtnLabel"), loggedBox = document.getElementById("loggedInBox"), forms = document.getElementById("authForms");
      if (state.user) {
        const role = state.user.role ? state.user.role.charAt(0).toUpperCase() + state.user.role.slice(1) : "User";
        btnLabel.textContent = `${state.user.name} (${role})`;
        loggedBox.classList.remove("hidden");
        forms.classList.add("hidden");
        document.getElementById("loggedInInfo").textContent = `Signed in as ${state.user.email}`;
      } else {
        btnLabel.textContent = "Sign In";
        loggedBox.classList.add("hidden");
        forms.classList.remove("hidden");
        document.getElementById("welcomeBanner").classList.add("hidden");
      }
    }

    function setDataSaver(enabled) {
      state.dataSaver = enabled;
      state.pageIndex = 0;
      document.body.classList.toggle("data-saver", enabled);
      document.getElementById("dataSaverBtn").setAttribute("aria-pressed", String(enabled));
      document.getElementById("dataSaverLabel").textContent = enabled ? "2G: ON" : "2G: OFF";
      document.getElementById("dataSaverBanner").classList.toggle("hidden", !enabled);
      renderMandiTable();
      if (state.page === "detail") renderCropDetailPage();
      showToast(enabled ? "2G Mode ON: Sparklines, animations & chart auto-load paused." : "2G Mode OFF: Full visuals restored.");
    }

    document.addEventListener("click", e => {
      const themeBtn = e.target.closest("[data-theme-btn]");
      if (themeBtn) { applyTheme(themeBtn.getAttribute("data-theme-btn")); return; }
      const cropBtn = e.target.closest("[data-crop]");
      if (cropBtn) { state.selectedCrop = cropBtn.getAttribute("data-crop"); state.pageIndex = 0; renderCropPicker(); populateDistricts(); renderMandiTable(); if (state.page === "detail") renderCropDetailPage(); return; }
      const navBtn = e.target.closest("[data-page]");
      if (navBtn) { switchPage(navBtn.getAttribute("data-page")); return; }
      const langBtn = e.target.closest("[data-lang]");
      if (langBtn) { state.lang = langBtn.getAttribute("data-lang"); applyI18n(); renderCropPicker(); renderMandiTable(); populateAlertSelectors(); if (state.page === "detail") renderCropDetailPage(); return; }
      const cmpBtn = e.target.closest("[data-toggle-compare]");
      if (cmpBtn) { toggleCompare(cmpBtn.getAttribute("data-toggle-compare")); return; }
      const quickAlert = e.target.closest("[data-quick-alert]");
      if (quickAlert) { const rec = MANDI_RECORDS.find(r => r.id === quickAlert.getAttribute("data-quick-alert")); if (rec) addAlert(rec.cropId, rec.id, Math.round(rec.modal + 50)); return; }
      const togAlert = e.target.closest("[data-toggle-alert]");
      if (togAlert) { const a = state.alerts.find(x => x.id === togAlert.getAttribute("data-toggle-alert")); if (a) toggleAlert(a); return; }
      const delAlert = e.target.closest("[data-del-alert]");
      if (delAlert) { removeAlert(delAlert.getAttribute("data-del-alert")); return; }
      const sortTh = e.target.closest("[data-sort]");
      if (sortTh) {
        const col = sortTh.getAttribute("data-sort");
        if (state.sortBy === col) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
        else { state.sortBy = col; state.sortDir = "desc"; }
        document.querySelectorAll(".sort-ind").forEach(s => { s.textContent = s.getAttribute("data-col") === state.sortBy ? (state.sortDir === "asc" ? "▲" : "▼") : ""; });
        renderMandiTable();
      }
    });

    document.getElementById("districtSelect").onchange = e => { state.selectedDistrict = e.target.value; state.pageIndex = 0; renderMandiTable(); };
    document.getElementById("searchInput").oninput = e => { state.searchQuery = e.target.value; state.pageIndex = 0; renderMandiTable(); };
    document.getElementById("qtySlider").oninput = e => { state.quantityQtl = Number(e.target.value); document.getElementById("qtyReadout").textContent = `${state.quantityQtl} qtl`; renderMandiTable(); if (state.page === "compare") renderComparePage(); };
    document.getElementById("rateSlider").oninput = e => { state.transportRate = Number(e.target.value); document.getElementById("rateReadout").textContent = `₹${state.transportRate.toFixed(1)} /km/qtl`; renderMandiTable(); if (state.page === "compare") renderComparePage(); };
    document.getElementById("distSlider").oninput = e => { state.distanceOffset = Number(e.target.value); document.getElementById("distReadout").textContent = `${state.distanceOffset >= 0 ? "+" : ""}${state.distanceOffset} km`; renderMandiTable(); if (state.page === "compare") renderComparePage(); };
    document.getElementById("prevPageBtn").onclick = () => { if (state.pageIndex > 0) { state.pageIndex--; renderMandiTable(); } };
    document.getElementById("nextPageBtn").onclick = () => { state.pageIndex++; renderMandiTable(); };
    document.getElementById("openDetailQuickBtn").onclick = () => switchPage("detail");
    document.getElementById("trayCompareBtn").onclick = () => switchPage("compare");
    document.getElementById("trayClearBtn").onclick = () => { state.compareIds = []; renderMandiTable(); };
    document.getElementById("clearCompareBtn").onclick = () => { state.compareIds = []; renderComparePage(); renderMandiTable(); };
    document.getElementById("dataSaverBtn").onclick = () => setDataSaver(!state.dataSaver);
    document.getElementById("disable2gQuickBtn").onclick = () => setDataSaver(false);
    document.getElementById("manualLoadChartBtn").onclick = revealChart;
    document.getElementById("dismissWelcomeBtn").onclick = () => document.getElementById("welcomeBanner").classList.add("hidden");

    document.getElementById("alertForm").onsubmit = e => {
      e.preventDefault();
      addAlert(document.getElementById("alertCropSelect").value, document.getElementById("alertMandiSelect").value, Number(document.getElementById("alertTargetInput").value));
    };
    document.getElementById("checkTriggersBtn").onclick = () => {
      const hits = state.alerts.filter(a => { const rec = MANDI_RECORDS.find(r => r.id === a.mandiId); return a.active && rec && rec.modal >= a.targetPrice; });
      if (hits.length) showToast(`${hits.length} price alerts triggered! Check highlighted cards.`, "success");
      else showToast("No active alerts crossed target price yet.");
    };

    // Auth Wiring (Flask Backend + Demo Fallback for Preview)
    function showAuthMsg(html, tone = "error") {
      const box = document.getElementById("auth-message");
      const cls = tone === "info" ? "p-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 th-title" : "p-3 rounded-xl border border-red-500/40 bg-red-500/10 text-red-600";
      box.innerHTML = `<div class="${cls}">${html}</div>`;
    }
    function showAuthView(v) {
      ["login", "register", "otp"].forEach(x => document.getElementById("auth-" + x).classList.toggle("hidden", x !== v));
      document.getElementById("authTabs").classList.toggle("hidden", v === "otp");
      document.getElementById("tabLogin").className = v === "login" ? "py-1.5 rounded-lg text-xs font-extrabold th-surface shadow th-title" : "py-1.5 rounded-lg text-xs font-bold th-muted";
      document.getElementById("tabRegister").className = v === "register" ? "py-1.5 rounded-lg text-xs font-extrabold th-surface shadow th-title" : "py-1.5 rounded-lg text-xs font-bold th-muted";
      document.getElementById("auth-message").innerHTML = "";
    }
    function showOtp(msg) {
      document.getElementById("otpEmailLabel").textContent = pendingEmail;
      showAuthView("otp");
      showAuthMsg(msg, "info");
      document.getElementById("otpInput").focus();
    }
    function setSession(d) {
      state.token = d.token; state.user = d.user;
      saveState(); updateAuthUI();
      switchPage("dashboard");
      triggerLoginAnimation(state.user);
      loadAlerts();
      showToast(`Welcome, ${d.user.name}!`, "success");
    }
    async function guarded(e, fn) {
      e.preventDefault();
      const btn = e.target.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;
      try { await fn(); } catch (err) { showAuthMsg(err.message); }
      if (btn) btn.disabled = false;
    }

    document.getElementById("authBtn").onclick = () => { switchPage("login"); showAuthView("login"); };
    document.getElementById("backFromLoginBtn").onclick = () => switchPage("dashboard");
    document.getElementById("tabLogin").onclick = () => showAuthView("login");
    document.getElementById("tabRegister").onclick = () => showAuthView("register");
    document.getElementById("toggle-pw").onclick = () => {
      const pw = document.getElementById("loginPassword"), btn = document.getElementById("toggle-pw");
      const isHidden = pw.type === "password";
      pw.type = isHidden ? "text" : "password"; btn.textContent = isHidden ? "Hide" : "Show";
    };
    document.getElementById("forgot-pw-link").onclick = () => showAuthMsg("For Demo Accounts, use password <strong>Demo@123</strong>. Select any demo role below to auto-fill.", "info");
    document.querySelectorAll("[data-demo-email]").forEach(btn => {
      btn.onclick = () => {
        const em = btn.getAttribute("data-demo-email");
        showAuthView("login");
        document.getElementById("loginEmail").value = em;
        document.getElementById("loginPassword").value = "Demo@123";
        showAuthMsg(`Populated credentials for <strong>${em}</strong>. Click <strong>Sign In</strong> to authenticate.`, "info");
      };
    });

    document.getElementById("auth-login").onsubmit = e => guarded(e, async () => {
      const email = document.getElementById("loginEmail").value.trim().toLowerCase();
      const password = document.getElementById("loginPassword").value;
      if (!email || !password) throw new Error("Please enter both email address and password.");
      const isPlaceholderHost = API_BASE.includes("YOUR_USERNAME");
      const isHostedHere = ["localhost", "127.0.0.1"].includes(location.hostname) || (!isPlaceholderHost && location.protocol === "https:");
      if (!isHostedHere) {
        const map = { "farmer@xyzmandi.demo": { name: "Demo Farmer", role: "farmer" }, "trader@xyzmandi.demo": { name: "Demo Trader", role: "trader" }, "admin@xyzmandi.demo": { name: "Demo Admin", role: "admin" } };
        const info = map[email] || { name: email.split("@")[0] || "Demo User", role: "farmer" };
        setSession({ token: "preview-demo-token", user: { ...info, email } });
        return;
      }
      try {
        setSession(await api("/auth/login", { method: "POST", body: { email, password } }));
      } catch (err) {
        if (err.data && err.data.needs_otp) { pendingEmail = email; showOtp(err.message); } else throw err;
      }
    });

    document.getElementById("auth-register").onsubmit = e => guarded(e, async () => {
      const email = document.getElementById("regEmail").value.trim();
      await api("/auth/register", { method: "POST", body: { name: document.getElementById("regName").value.trim(), email, password: document.getElementById("regPassword").value, role: document.getElementById("regRole").value } });
      pendingEmail = email.toLowerCase();
      showOtp("Verification code sent. Check your inbox (and spam).");
    });

    document.getElementById("auth-otp").onsubmit = e => guarded(e, async () => {
      setSession(await api("/auth/verify-otp", { method: "POST", body: { email: pendingEmail, otp: document.getElementById("otpInput").value.trim() } }));
    });
    document.getElementById("resendOtp").onclick = async () => {
      try { await api("/auth/resend-otp", { method: "POST", body: { email: pendingEmail } }); showAuthMsg("A new code was sent.", "info"); }
      catch (err) { showAuthMsg(err.message); }
    };
    document.getElementById("otpBack").onclick = () => showAuthView("login");
    document.getElementById("logoutBtn").onclick = async () => {
      try { if (state.token && !state.token.startsWith("preview-")) await api("/auth/logout", { method: "POST" }); } catch (e) {}
      state.user = null; state.token = null; state.alerts = [];
      saveState(); updateAuthUI(); renderAlertsPage(); switchPage("dashboard"); showToast("Signed out.");
    };

    async function initApp() {
      applyTheme(state.theme);
      applyI18n();
      updateAuthUI();
      try {
        await loadSnapshot();
      } catch (e) {
        CROPS = FALLBACK_CROPS;
        MANDI_RECORDS = FALLBACK_RECORDS;
        SERIES = {};
        CROPS.forEach(c => { SERIES[c.id] = buildFallbackSeries(c.id); });
        document.getElementById("dataSourceBadge").textContent = "DEMO DATA · West Bengal (Dec 2026)";
      }
      state.selectedCrop = CROPS[0].id;
      state.compareIds = MANDI_RECORDS.filter(r => r.cropId === state.selectedCrop).slice(0, 2).map(r => r.id);
      renderCropPicker();
      populateDistricts();
      renderMandiTable();
      populateAlertSelectors();
      if (state.token && !state.token.startsWith("preview-")) {
        try { state.user = (await api("/auth/me")).user; saveState(); await loadAlerts(); }
        catch (e) { state.user = null; state.token = null; saveState(); }
      }
      renderAlertsPage();
      updateAuthUI();
    }
    initApp();