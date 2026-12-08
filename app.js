const TRANSLATIONS = {
  en: {
    nav_identity: "Identity",
    nav_flagship: "Flagship",
    nav_atelier: "Atelier",
    nav_sketchbook: "Sketchbook",
    nav_connect: "Connect",
    hero_kicker: "FOLIO I — MEDICINE × CODE × ART",
    hero_name_first: "Mostafa",
    hero_name_last: "Ahmed",
    hero_role:
      "Medical Student (BSNU) & Founder of SYSTOLAR — a faceless visual lab crafting 3D clinical simulators, intelligent study systems, and scientific art.",
    ecg_surge_btn: "Surge",
    hero_cta_primary: "Explore ECG-Master Studio",
    hero_cta_secondary: "Social & Store Links",
    m_installs: "Microsoft Store Installs",
    m_conv: "Store View-to-Install Rate",
    m_rating: "Verified Store Rating",
    m_systems: "Shipped MedTech & Code Systems",
    id_kicker: "FOLIO II — PROPRIETARY IDENTITY & TYPE ATELIER",
    id_title: "Bilingual Craft — Systolar Display v2.0",
    id_sub:
      "Coined global identity uniting Qalam-Gothic Didone Latin with Smooth Cairo Fatimid Arabic—compiled into our custom OpenType & Web font. Type anything below to test it live.",
    surf_dark: "Deep Ink",
    surf_light: "Parchment",
    tester_hint:
      "Tip: type ¤ for the Astrolabe Valve, or any Arabic word for Parallel لا & ◆ dots",
    trule_en: "Qalam-Gothic Didone + Teal ◆ inside A",
    trule_la: "Parallel-Column Fatimid لا & Pure Hollow و",
    trule_dots: "Copper Ruq'ah Double-Dots & ◆ Single Dot",
    flagship_kicker: "FOLIO III — FLAGSHIP APPLICATION",
    flagship_title: "ECG-Master Studio",
    flagship_sub:
      "Interactive 3D Cardiac Dipole & 12-Lead Electrophysiology Simulator — built to turn abstract ECG vectors into living visual intuition.",
    ftab_dipole: "3D Dipole Physics",
    ftab_leads: "12-Lead Live Sync",
    ftab_cases: "48 Clinical Cases",
    flagship_box_title: "Why Clinicians & Students Use It",
    flagship_desc:
      "Instead of memorizing flat static ECG strips, ECG-Master renders a live rotating 3D heart dipole synchronized in real time with all 12 surface leads, 3-plane vectorcardiography, and dynamic pharmacological challenges.",
    flagship_cta_store: "Download on Microsoft Store",
    flagship_cta_more: "View All Builds",
    atelier_kicker: "FOLIO IV — THE SOFTWARE ATELIER",
    atelier_title: "Built Systems & Engineering Works",
    flt_all: "All (8)",
    flt_medtech: "MedTech",
    flt_study: "Study Systems",
    flt_eng: "Engineering",
    p_ecg:
      "Flagship 3D cardiac dipole & 12-lead simulator with 48 cases, EP isochrone mapping, and 76+ Store installs.",
    p_resp:
      'Confidence-calibrated spaced-repetition medical exam engine exposing "lucky guesses" vs true mastery across 6 medical subjects.',
    p_cvs:
      "Interactive cardiovascular hemodynamics, Wiggers diagram, and cardiac cycle visualization simulator.",
    p_prop:
      "Clean offline property and rental ledger software designed for tracking multi-building leases and payments.",
    p_morse:
      "Real-time Morse code audio synthesizer, visual decoder, and progressive rhythmic drill trainer.",
    p_typing:
      "Precision keystroke analytics and speed-drilling desktop workspace built for medical/dev workflows.",
    p_chess:
      "Interactive tactical pattern breakdown and post-game performance explorer.",
    p_habit:
      "Private offline Atomic Habits scoring & 1% compounding progress tracker paired with printable A4 cards.",
    art_kicker: "FOLIO V — THE SKETCHBOOK EXHIBITION",
    art_title: "Visual Studies & Original Art",
    art_sub:
      "Medicine trains precision of observation; painting trains depth, rhythm, and geometry. Click any framed plate to inspect full size.",
    inspect_plate: "Inspect Plate ↗",
    art1_t: "Accretion Horizon",
    art2_t: "Islamic Lattice Chamber",
    art3_t: "Twelve-Point Geometric Star",
    art4_t: "Emerald Stained-Glass Rosette",
    art5_t: "Radial Ink Mandala",
    art6_t: "Amethyst Hexagonal Mandala",
    art7_t: "Octagonal Lotus Study",
    art8_t: "Nocturne Ribbon Monogram",
    man_kicker: "FOLIO VI — MANIFESTO",
    man_title: "Why Faceless Craft?",
    man_p1:
      "I don't build behind a camera—I let the simulations, clean interfaces, medical accuracy, and brushstrokes speak first.",
    man_p2:
      "Whether you're a clinician testing ECG-Master Studio, a fellow builder looking to collaborate, or an educator exploring visual MedTech—welcome to SYSTOLAR.",
    copy_btn: "Copy Handle",
    copied_btn: "Copied!",
    links_kicker: "OFFICIAL CHANNELS & STORE",
    links_title: "Connect With SYSTOLAR",
    coming_soon: "Soon",
  },
  ar: {
    nav_identity: "الهوية",
    nav_flagship: "التطبيق الرئيسي",
    nav_atelier: "المشاريع",
    nav_sketchbook: "المعرض الفني",
    nav_connect: "التواصل",
    hero_kicker: "اللوحة الأولى — طب × برمجة × فن",
    hero_name_first: "مصطفى",
    hero_name_last: "أحمد",
    hero_role:
      "طالب طب بشري (BSNU) ومؤسس سيستولار (SYSTOLAR) — معمل بصري (بدون ظهور) لبناء المحاكيات الطبية ثلاثية الأبعاد وأنظمة المذاكرة الذكية والفن العلمي.",
    ecg_surge_btn: "نبضة",
    hero_cta_primary: "استكشف ECG-Master Studio",
    hero_cta_secondary: "روابط المتجر والمنصات",
    m_installs: "تحميلات متجر مايكروسوفت",
    m_conv: "نسبة التحويل في المتجر",
    m_rating: "تقييم المستخدمين",
    m_systems: "تطبيقات وأنظمة مبنية بالكامل",
    id_kicker: "اللوحة الثانية — الهوية الثنائية وأتيليه الخط الخاص",
    id_title: "سيستولار — خط ثنائي اللغة مبتكر",
    id_sub:
      "علامة مبتكرة تجمع بين خط القلم القوطي اللاتيني والكوفي الفاطمي الناعم، مجمّعة في ملف خط حقيقي v2.0. اكتب أي كلمة بالأسفل لتجربته مباشرة.",
    surf_dark: "كحلي ليلي",
    surf_light: "ورق أرشيفي",
    tester_hint:
      "جرّب كتابة أي كلمة عربية لرؤية الـ (لا) المتوازية والنقطة الألماسية ◆، أو الرمز ¤ لشعار الأسطرلاب",
    trule_en: "خط لاتيني Didone + ألماسة فيروزية داخل A",
    trule_la: "حرف (لا) بعمودين متوازيين + واو صافية",
    trule_dots: "شرطة رقعة نحاسية للنقطتين + ألماسة ◆ للنقطة",
    flagship_kicker: "اللوحة الثالثة — المشروع الرئيسي",
    flagship_title: "ECG-Master Studio",
    flagship_sub:
      "محاكي تفاعلي ثلاثي الأبعاد لثنائي القطب القلبي وتخطيط القلب 12-Lead — لتحويل المتجهات الصعبة إلى حدس بصري حي.",
    ftab_dipole: "ثنائي القطب 3D",
    ftab_leads: "تزامن 12 مسرى",
    ftab_cases: "48 حالة إكلينيكية",
    flagship_box_title: "ليه الأطباء والطلبة بيعتمدوا عليه؟",
    flagship_desc:
      "بدل حفظ ورق رسم القلب الجامد، التطبيق بيرسم قلب 3D حي متزامن لحظياً مع كل الـ 12 مسرى ومتجهات القلب في الـ 3 مستويات وتحديات الأدوية الإكلينيكية.",
    flagship_cta_store: "تحميل من Microsoft Store",
    flagship_cta_more: "تصفح كل المشاريع",
    atelier_kicker: "اللوحة الرابعة — أتيليه البرمجيات",
    atelier_title: "الأدوات والأنظمة البرمجية",
    flt_all: "الكل (8)",
    flt_medtech: "تطبيقات طبية",
    flt_study: "أنظمة مذاكرة",
    flt_eng: "هندسة وأدوات",
    p_ecg:
      "المشروع الرائد: محاكي قلب 3D و12-Lead مع 48 حالة إكلينيكية وأكثر من 76 تحميل على المتجر.",
    p_resp:
      "محرك مذاكرة وتكرار متباعد يقيس الثقة الحقيقية ويكشف التخمين المحظوظ عبر 6 مواد طبية.",
    p_cvs:
      "محاكي تفاعلي لديناميكا الدورة الدموية ومنحنى Wiggers ومراحل نبض القلب.",
    p_prop:
      "برنامج ديسكتوب لإدارة العقارات والإيجارات وحسابات المباني يعمل بالكامل أوفلاين.",
    p_morse: "مولّد ومحلل صوتي لإشارات مورس لتدريب الأذن والإيقاع.",
    p_typing: "بيئة تدريب سرعة ودقة الكتابة على الكيبورد للمبرمجين وطلبة الطب.",
    p_chess: "أداة تحليل أنماط الشطرنج التكتيكية ومراجعة الأخطاء بعد المباريات.",
    p_habit:
      "متتبع عادات أوفلاين بنظام Atomic Habits مع بطاقات طباعة A4 لتثبيت الإنجاز اليومي.",
    art_kicker: "اللوحة الخامسة — المعرض الفني",
    art_title: "دراسات بصرية ولوحات أصلية",
    art_sub:
      "الطب يُعلّم دقة الملاحظة، والرسم يُعلّم العمق والإيقاع والهندسة. اضغط على أي لوحة للتكبير والتنقل.",
    inspect_plate: "تأمل اللوحة ↗",
    art1_t: "أفق الثقب الأسود",
    art2_t: "غرفة المشربية الهندسية",
    art3_t: "النجمة الهندسية الاثني عشرية",
    art4_t: "وردية الزجاج المعشّق",
    art5_t: "ماندالا الخطوط الشعاعية",
    art6_t: "السداسية البنفسجية",
    art7_t: "اللوتس المثمّن",
    art8_t: "دراسة المونوغرام الليلية",
    man_kicker: "اللوحة السادسة — الفلسفة",
    man_title: "لماذا البراند بدون ظهور بالوجه؟",
    man_p1:
      "مش محتاج أقف قدام كاميرا — بخلي المحاكيات الثلاثية، ونظافة الواجهات، والدقة الطبية، واللوحات الفنية هي اللي تتكلم الأول.",
    man_p2:
      "سواء كنت طبيب بتجرب ECG-Master، أو مطور حابب تتعاون، أو مهتم بالتعليم الطبي البصري — أهلاً بيك في SYSTOLAR.",
    copy_btn: "نسخ المعرّف",
    copied_btn: "تم النسخ!",
    links_kicker: "القنوات الرسمية والمتجر",
    links_title: "تواصل مع SYSTOLAR",
    coming_soon: "قريباً",
  },
};

const FLAGSHIP_TABS = {
  dipole: {
    en: {
      title: "Live 3D Myocardial Dipole Electrodynamics",
      body: "Instead of memorizing flat static ECG strips, ECG-Master renders a live rotating 3D heart dipole synchronized in real time with all 12 surface leads, 3-plane vectorcardiography, and dynamic pharmacological challenges.",
    },
    ar: {
      title: "محاكاة حية لثنائي القطب القلبي ثلاثي الأبعاد",
      body: "بدل حفظ ورق رسم القلب الجامد، التطبيق بيرسم قلب 3D حي متزامن لحظياً مع كل الـ 12 مسرى ومتجهات القلب في الـ 3 مستويات وتحديات الأدوية الإكلينيكية.",
    },
  },
  leads: {
    en: {
      title: "Synchronized 12-Lead Surface Telemetry & VCG",
      body: "Inspect limb leads (I, II, III, aVR, aVL, aVF) and precordial leads (V1–V6) updating frame-by-frame alongside Frontal, Horizontal, and Sagittal vector loops—with instant high-DPI PNG & clinical PDF export.",
    },
    ar: {
      title: "تزامن لحظي لكل الـ 12 مسرى ومستويات الـ VCG",
      body: "شاهد مساري الأطراف (I, II, III, aVR, aVL, aVF) والمساري الصدرية (V1–V6) وهي تتشكل لحظياً مع حلقات المتجه القلبي في المستويات الثلاثة، مع إمكانية تصدير تقارير PNG و PDF عالية الدقة.",
    },
  },
  cases: {
    en: {
      title: "48 High-Yield Clinical & Arrhythmia Scenarios",
      body: "From Acute Anterior STEMI and Hyperkalemia to Wolff-Parkinson-White, Brugada Syndrome, and AV Blocks—explore guided diagnostic reasoning, isochrone activation maps, and interactive OSCE drills 100% offline.",
    },
    ar: {
      title: "مكتبة تضم 48 حالة إكلينيكية واضطراب نبض",
      body: "من جلطات الشرايين التاجية الحادة وارتفاع البوتاسيوم إلى متلازمة WPW وبروجادا ودرجات إحصار القلب — مع خرائط التنشيط الكهربائي وتدريبات OSCE تعمل بالكامل بدون إنترنت.",
    },
  },
};

let currentLang = "en";
let activeFlagshipTab = "dipole";
let userEditedTester = false;

function hasArabic(text) {
  return /[\u0600-\u06FF]/.test(text);
}

function updateFlagshipTabContent() {
  const titleEl = document.getElementById("flagshipTabTitle");
  const bodyEl = document.getElementById("flagshipTabBody");
  const data = FLAGSHIP_TABS[activeFlagshipTab]?.[currentLang];
  if (data && titleEl && bodyEl) {
    titleEl.textContent = data.title;
    bodyEl.textContent = data.body;
  }
}

function setLanguage(lang) {
  currentLang = lang === "ar" ? "ar" : "en";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
  updateFlagshipTabContent();
  const toggleBtn = document.getElementById("langToggle");
  if (toggleBtn) {
    toggleBtn.textContent = currentLang === "ar" ? "EN" : "عربي";
  }

  // Update default tester sample when user hasn't typed custom text
  if (!userEditedTester) {
    const sample = currentLang === "ar" ? "سيستولار" : "SYST¤LAR";
    const testerInput = document.getElementById("typeTesterInput");
    const typeStage = document.getElementById("typeStage");
    if (testerInput && typeStage) {
      testerInput.value = sample;
      renderTypeStage(sample);
      document.querySelectorAll(".preset-pill").forEach((p) => {
        p.classList.toggle("active", p.getAttribute("data-text") === sample);
      });
    }
  }
}

function renderTypeStage(val) {
  const stage = document.getElementById("typeStage");
  const input = document.getElementById("typeTesterInput");
  if (!stage) return;
  const text = val && val.trim().length > 0 ? val : currentLang === "ar" ? "سيستولار" : "SYST¤LAR";
  const dir = hasArabic(text) ? "rtl" : "ltr";
  stage.setAttribute("dir", dir);
  stage.textContent = text;
  if (input) input.setAttribute("dir", dir);
}

/* =========================================================
   LIVE 60FPS CLINICAL LEAD-II ECG OSCILLOSCOPE ENGINE
   ========================================================= */
function synthLeadII(phase, surgeBoost) {
  // phase in [0, 1) representing one cardiac cycle
  const g = (mu, sigma, amp) => amp * Math.exp(-0.5 * Math.pow((phase - mu) / sigma, 2));
  const pWave = g(0.16, 0.028, 0.13);
  const qDip = g(0.295, 0.0085, -0.14);
  const rPeak = g(0.32, 0.011, 0.96 * surgeBoost);
  const sDip = g(0.346, 0.010, -0.26 * surgeBoost);
  const tWave = g(0.55, 0.048, 0.28);
  const uWave = g(0.67, 0.025, 0.035);
  return pWave + qDip + rPeak + sDip + tWave + uWave;
}

function initEcgOscilloscope() {
  const canvas = document.getElementById("ecgCanvas");
  if (!canvas) return { triggerSurge: () => {} };
  const ctx = canvas.getContext("2d");
  const readout = document.getElementById("ecgBpmReadout");
  const plateBpm = document.getElementById("plateBpmText");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 560;
  let height = 74;
  let samples = [];
  let cursor = 0;
  let bpm = 72;
  let modeLabel = "NSR";
  let surgeFrames = 0;
  let phase = 0;

  function resize() {
    const parentW = canvas.parentElement ? canvas.parentElement.clientWidth - 24 : 320;
    const rect = canvas.getBoundingClientRect();
    width = Math.max(220, Math.round(Math.min(rect.width || parentW, parentW)));
    height = 74;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Pre-populate crisp complete waveform across entire screen immediately
    samples = new Float32Array(width);
    const pxPerSec = 135;
    const cycleSec = 60 / bpm;
    for (let x = 0; x < width; x++) {
      const ph = ((x / pxPerSec) / cycleSec) % 1;
      samples[x] = synthLeadII(ph, 1.0);
    }
    cursor = Math.floor(width * 0.78);
    phase = ((cursor / pxPerSec) / cycleSec) % 1;
  }

  function updateReadout() {
    if (readout) {
      readout.textContent =
        surgeFrames > 0
          ? "LEAD II · SYSTOLIC SURGE · +22°"
          : `LEAD II · ${bpm} BPM · ${modeLabel}`;
    }
    if (plateBpm) {
      plateBpm.textContent = `LIVE ${bpm} BPM • TAP SEAL`;
    }
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);

    // Clinical ECG millimeter paper grid
    ctx.lineWidth = 0.6;
    ctx.strokeStyle = "rgba(34, 211, 238, 0.065)";
    for (let x = 0; x < width; x += 12) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 12) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(217, 149, 89, 0.13)";
    for (let x = 0; x < width; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }

    const baseline = height * 0.65;
    const ampScale = height * 0.52;
    const gap = 16;

    // Draw phosphor waveform with subtle persistence fade behind cursor
    for (let pass = 0; pass < 2; pass++) {
      ctx.beginPath();
      let started = false;
      for (let x = 0; x < width; x++) {
        const distAhead = (x - cursor + width) % width;
        if (distAhead > 0 && distAhead < gap) {
          started = false;
          continue;
        }
        const y = baseline - samples[x] * ampScale;
        if (!started) {
          ctx.moveTo(x, y);
          started = true;
        } else {
          ctx.lineTo(x, y);
        }
      }
      if (pass === 0) {
        ctx.strokeStyle = surgeFrames > 0 ? "rgba(34, 211, 238, 0.36)" : "rgba(34, 211, 238, 0.22)";
        ctx.lineWidth = 4.5;
        ctx.stroke();
      } else {
        ctx.strokeStyle = surgeFrames > 0 ? "#a5f3fc" : "#22d3ee";
        ctx.lineWidth = 1.85;
        ctx.lineJoin = "round";
        ctx.lineCap = "round";
        ctx.stroke();
      }
    }

    // Glowing clinical sweep head dot
    const cy = baseline - samples[cursor % width] * ampScale;
    const grad = ctx.createRadialGradient(cursor, cy, 0.5, cursor, cy, 9);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.35, "#22d3ee");
    grad.addColorStop(1, "rgba(34, 211, 238, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cursor, cy, 9, 0, Math.PI * 2);
    ctx.fill();
  }

  resize();
  drawFrame();
  window.addEventListener("resize", () => {
    resize();
    drawFrame();
  });

  // Rhythm mode buttons
  const modeBtns = document.querySelectorAll(".ecg-mode-btn[data-bpm]");
  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      bpm = parseInt(btn.getAttribute("data-bpm"), 10) || 72;
      modeLabel = btn.getAttribute("data-mode") === "exertion" ? "EXERTION" : "NSR";
      modeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      updateReadout();
    });
  });

  let lastTs = performance.now();
  function tick(ts) {
    const dt = Math.min(0.05, Math.max(0.004, (ts - lastTs) / 1000));
    lastTs = ts;

    if (!prefersReduced) {
      const pxStep = Math.max(1, Math.round(dt * 135));
      const effBpm = surgeFrames > 0 ? Math.max(bpm, 108) : bpm;
      const phaseStep = (dt / pxStep) * (effBpm / 60);
      const boost = surgeFrames > 0 ? 1.18 : 1.0;

      for (let i = 0; i < pxStep; i++) {
        cursor = (cursor + 1) % width;
        phase = (phase + phaseStep) % 1;
        samples[cursor] = synthLeadII(phase, boost);
      }

      if (surgeFrames > 0) {
        surgeFrames--;
        if (surgeFrames === 0) updateReadout();
      }
      drawFrame();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  return {
    triggerSurge() {
      surgeFrames = 56;
      // Align phase right near QRS so user sees instant crisp spike!
      phase = 0.28;
      updateReadout();
    },
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  if (params.get("lang") === "ar") {
    setLanguage("ar");
  }

  const toggleBtn = document.getElementById("langToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      setLanguage(currentLang === "en" ? "ar" : "en");
    });
  }

  // Live 60fps ECG Oscilloscope
  const ecg = initEcgOscilloscope();

  // Interactive Bilingual Type Tester
  const testerInput = document.getElementById("typeTesterInput");
  const sizeSlider = document.getElementById("typeSizeSlider");
  const sizeVal = document.getElementById("typeSizeVal");
  const typeStage = document.getElementById("typeStage");
  const presetPills = document.querySelectorAll(".preset-pill");

  if (testerInput) {
    testerInput.addEventListener("input", () => {
      userEditedTester = true;
      renderTypeStage(testerInput.value);
      presetPills.forEach((p) => {
        p.classList.toggle("active", p.getAttribute("data-text") === testerInput.value);
      });
    });
  }

  presetPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const text = pill.getAttribute("data-text") || "";
      userEditedTester = true;
      if (testerInput) testerInput.value = text;
      renderTypeStage(text);
      presetPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });

  if (sizeSlider && typeStage && sizeVal) {
    sizeSlider.addEventListener("input", () => {
      const px = `${sizeSlider.value}px`;
      typeStage.style.fontSize = px;
      sizeVal.textContent = px;
    });
  }

  // Dark / Parchment Surface Switcher in Identity Atelier
  const surfaceBtns = document.querySelectorAll(".surface-btn");
  const masterPlate = document.getElementById("masterLockupPlate");
  const masterImg = document.getElementById("masterLockupImg");
  const testerCard = document.getElementById("typeTesterCard");
  surfaceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-surface");
      const isLight = mode === "light";
      surfaceBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (masterPlate) masterPlate.classList.toggle("light-surface", isLight);
      if (testerCard) testerCard.classList.toggle("light-surface", isLight);
      if (masterImg) {
        masterImg.src = isLight
          ? "assets/systolar_bilingual_light.svg"
          : "assets/systolar_bilingual_dark.svg";
      }
    });
  });

  // Flagship Clinical Capability Tabs
  const ftabs = document.querySelectorAll(".ftab");
  ftabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeFlagshipTab = tab.getAttribute("data-ftab") || "dipole";
      ftabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      updateFlagshipTabContent();
    });
  });

  // Project Filter Buttons
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".proj-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      cards.forEach((card) => {
        const match = target === "all" || card.getAttribute("data-cat") === target;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Keyboard-Navigable Museum Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCap");
  const lbCounter = document.getElementById("lightboxCounter");
  const lbClose = document.getElementById("lightboxClose");
  const lbPrev = document.getElementById("lightboxPrev");
  const lbNext = document.getElementById("lightboxNext");
  const artCards = Array.from(document.querySelectorAll(".art-card"));
  let currentArtIndex = 0;

  function openLightbox(idx) {
    if (!artCards.length || !lightbox) return;
    currentArtIndex = (idx + artCards.length) % artCards.length;
    const item = artCards[currentArtIndex];
    lbImg.src = item.getAttribute("data-img") || "";
    const cap =
      currentLang === "ar"
        ? item.getAttribute("data-caption-ar")
        : item.getAttribute("data-caption-en");
    lbCap.textContent = cap || "";
    if (lbCounter) {
      lbCounter.textContent = `${String(currentArtIndex + 1).padStart(2, "0")} / ${String(artCards.length).padStart(2, "0")}`;
    }
    lightbox.hidden = false;
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  artCards.forEach((item, i) => {
    item.addEventListener("click", () => openLightbox(i));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(i);
      }
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => openLightbox(currentArtIndex - 1));
  if (lbNext) lbNext.addEventListener("click", () => openLightbox(currentArtIndex + 1));
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    let touchStartX = 0;
    lightbox.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          openLightbox(dx < 0 ? currentArtIndex + 1 : currentArtIndex - 1);
        }
      },
      { passive: true }
    );
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentArtIndex - 1);
    if (e.key === "ArrowRight") openLightbox(currentArtIndex + 1);
  });

  // Copy handle button
  const copyBtn = document.getElementById("copyHandleBtn");
  const handleEl = document.getElementById("brandHandle");
  if (copyBtn && handleEl) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(handleEl.textContent.trim());
        copyBtn.textContent = TRANSLATIONS[currentLang].copied_btn;
        setTimeout(() => {
          copyBtn.textContent = TRANSLATIONS[currentLang].copy_btn;
        }, 1600);
      } catch (_) {
        copyBtn.textContent = handleEl.textContent.trim();
      }
    });
  }

  // Scroll Progress Bar + Navbar Scrolled State
  const progressBar = document.getElementById("scrollProgress");
  const navbar = document.querySelector(".navbar");
  if (progressBar || navbar) {
    let ticking = false;
    const updateScrollUI = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressBar) {
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }
      if (navbar) {
        navbar.classList.toggle("scrolled", scrollTop > 18);
      }
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateScrollUI);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateScrollUI();
  }

  // Interactive Kinetic Astrolabe Pulse Surge (synced with live ECG Canvas!)
  const navTrigger = document.getElementById("navValveTrigger");
  const heroTrigger = document.getElementById("heroValveTrigger");
  const ecgSurgeBtn = document.getElementById("ecgSurgeBtn");
  let surgeTimer = null;

  function triggerCardiacSurge() {
    const valves = document.querySelectorAll(".kinetic-valve");
    valves.forEach((v) => {
      v.classList.remove("surging");
      void v.getBoundingClientRect();
      v.classList.add("surging");
    });
    document.body.classList.add("ecg-surge");
    ecg.triggerSurge();
    if (surgeTimer) clearTimeout(surgeTimer);
    surgeTimer = setTimeout(() => {
      valves.forEach((v) => v.classList.remove("surging"));
      document.body.classList.remove("ecg-surge");
    }, 950);
  }

  if (navTrigger) {
    navTrigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      triggerCardiacSurge();
    });
    navTrigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerCardiacSurge();
      }
    });
  }
  if (heroTrigger) heroTrigger.addEventListener("click", triggerCardiacSurge);
  if (ecgSurgeBtn) ecgSurgeBtn.addEventListener("click", triggerCardiacSurge);

  // Subtle Scroll Reveal Choreography (graceful fallback for tall viewports)
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if (!prefersReduced && "IntersectionObserver" in window && reveals.length) {
    document.documentElement.classList.add("js-reveal-armed");
    const revealNowInView = () => {
      const vh = window.innerHeight || 900;
      reveals.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh + 120) el.classList.add("is-visible");
      });
    };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "120px 0px", threshold: 0.02 }
    );
    reveals.forEach((el) => io.observe(el));
    revealNowInView();
    window.addEventListener("scroll", revealNowInView, { passive: true });
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Subtle Damped 3D Tilt on Desktop Fine-Pointer Devices
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!prefersReduced && finePointer) {
    document.querySelectorAll(".plate-frame, .flagship-card, .museum-plate").forEach((el) => {
      const isPlate = el.classList.contains("museum-plate");
      const rxMax = isPlate ? 2.4 : 3.0;
      const ryMax = isPlate ? 2.8 : 3.8;
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(960px) rotateX(${(-ny * rxMax).toFixed(2)}deg) rotateY(${(nx * ryMax).toFixed(2)}deg)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }
});
