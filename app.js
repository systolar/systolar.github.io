const TRANSLATIONS = {
  en: {
    nav_identity: "Identity",
    nav_flagship: "Flagship",
    nav_microlab: "Micro-Lab 3D",
    nav_universities: "Universities",
    nav_atelier: "Atelier",
    nav_codex: "Brand Codex",
    nav_connect: "Connect",
    hero_kicker: "FOLIO I — MEDICINE × CODE × ART",
    hero_name_first: "Mostafa",
    hero_name_last: "Ahmed",
    hero_role:
      "Medical Student (BSNU) & Founder of SYSTOLAR™ — a faceless visual lab crafting 3D clinical simulators, intelligent study systems, and scientific art.",
    ecg_surge_btn: "Surge",
    hero_cta_primary: "Explore ECG-Master Studio™",
    hero_cta_secondary: "Social & Store Links",
    m_installs: "Microsoft Store Installs",
    m_conv: "Store View-to-Install Rate",
    m_rating: "Verified Store Rating",
    m_systems: "Shipped MedTech & Code Systems",
    id_kicker: "FOLIO II — PROPRIETARY IDENTITY & TYPE ATELIER",
    id_title: "Bilingual Craft — Systolar Display™ v2.0",
    id_sub:
      "Coined global identity uniting Qalam-Gothic Didone Latin with Smooth Cairo Fatimid Arabic—compiled into our custom OpenType & Web font. Type anything below to test it live.",
    surf_dark: "Deep Ink",
    surf_light: "Parchment",
    tester_hint:
      "Tip: type ¤ for the Astrolabe Valve, or any Arabic word for Parallel لا & ◆ dots",
    trule_en: "Qalam-Gothic Didone + Teal ◆ inside A",
    trule_la: "Parallel-Column Fatimid لا & Pure Hollow و",
    trule_dots: "Copper Ruq'ah Double-Dots & ◆ Single Dot",
    flagship_kicker: "FOLIO III — FLAGSHIP APPLICATIONS",
    flagship_title: "Micro-Lab 3D, ECG-Master Studio™ & AqarDesk",
    flagship_sub:
      "Three native Windows desktop suites engineered by SYSTOLAR™ Studio — 3D clinical microbiology & OSPE simulation, 3D cardiac electrophysiology, and offline commercial property accounting.",
    micro_kicker: "v5.2 UNIVERSITY TEACHING EDITION · PURE C99 + OPENGL 3.3 CORE",
    micro_name: "SYSTOLAR™ Micro-Lab 3D v5.2",
    mtab_lab: "10 Teaching Labs",
    mtab_optics: "Beta-Hemolysis & Kohler",
    mtab_hospital: "CAP PDF & OSPE",
    micro_box_title: "10-Session University Teaching Lab & Authentic Aseptic 3D Bench",
    micro_desc:
      "Adopt across an entire semester with 10 Guided University Practical Labs (LAB-01 to LAB-10), Instructor Lecture-Hall Projector Demo Mode, strict Flame → Cool → Dip → Streak aseptic loop physics, backlit golden-amber Beta-hemolysis, Kohler 100x photomicrographs, dual CLSI M100 + EUCAST v14.0 breakpoints, CAP/ISO-15189 Vector PDF 1.4 dossiers, 1280×720 certificates, and built-in Proctor OSPE + LMS CSV.",
    micro_cta_store: "Download Free on Microsoft Store",
    micro_cta_page: "Product Specs & FAQ →",
    micro_cta_uni: "For Universities",
    micro_cta_manual: "Manual (12-Page PDF)",
    ftab_dipole: "3D EP Map & Dipole",
    ftab_leads: "Side-by-Side & ICU",
    ftab_cases: "72 Clinical Cases",
    flagship_box_title: "Why Clinicians & Students Use It",
    flagship_desc:
      "Instead of memorizing flat static ECG strips, ECG-Master v4.1 renders a live rotating 3D heart dipole & 5–105 ms EP activation map synchronized with all 12 leads, side-by-side differential compare, ICU ACLS simulation, and 72 clinical cases.",
    flagship_cta_store: "Download on Microsoft Store",
    flagship_cta_exe: "Direct Installer (.exe v4.1)",
    aqar_kicker: "NEW COMMERCIAL RELEASE · WINDOWS 10 & 11",
    aqar_name: "AqarDesk (عقار ديسك) v6.0",
    atab_overview: "Portfolio & NOI",
    atab_reports: "PDF & Tafqeet",
    atab_privacy: "Offline & Water",
    aqar_box_title: "Private-Banking Clarity for Real Estate Portfolios",
    aqar_desc:
      "Built for landlords and property management offices replacing scattered spreadsheets and paper receipt books. Track multi-building rent rolls, partial payments, lease expirations, and 6-month Net Operating Income (NOI) in a serene Windows 11 workspace.",
    aqar_cta_store: "Try Free 15 Days on Microsoft Store",
    aqar_cta_trailer: "Watch Official Trailer",
    atelier_kicker: "FOLIO IV — THE SOFTWARE ATELIER",
    atelier_title: "Built Systems & Engineering Works",
    flt_all: "All (9)",
    flt_medtech: "MedTech",
    flt_study: "Study Systems",
    flt_eng: "Engineering",
    p_micro:
      "Flagship v5.2 University Teaching Edition: 10-Session Guided Practical Curriculum (LAB-01–LAB-10), Lecture-Hall Projector Demo Mode, backlit Beta-hemolysis & Kohler 100x optics, strict aseptic loop physics, 48 pathogens, 16 media, 9 stains, CLSI + EUCAST v14.0, CAP/ISO-15189 Vector PDF 1.4 dossiers, 1280×720 certs & Proctor OSPE.",
    p_ecg:
      "Flagship v4.1 3D cardiac dipole & 12-lead simulator with 72 cases, EP isochrone map, side-by-side compare, and ICU ACLS mode.",
    p_resp:
      'Confidence-calibrated spaced-repetition medical exam engine exposing "lucky guesses" vs true mastery across 6 medical subjects.',
    p_cvs:
      "Interactive cardiovascular hemodynamics, Wiggers diagram, and cardiac cycle visualization simulator.",
    p_prop:
      "Commercial offline property accounting suite with rent rolls, shared water billing, audit-grade PDF statements with Arabic/English Tafqeet, and 4-sheet Excel export.",
    p_morse:
      "Real-time Morse code audio synthesizer, visual decoder, and progressive rhythmic drill trainer.",
    p_typing:
      "Precision keystroke analytics and speed-drilling desktop workspace built for medical/dev workflows.",
    p_chess:
      "Interactive tactical pattern breakdown and post-game performance explorer.",
    p_habit:
      "Private offline Atomic Habits scoring & 1% compounding progress tracker paired with printable A4 cards.",
    codex_kicker: "FOLIO V — THE SYSTOLAR BRAND CODEX",
    codex_title: "Why SYSTOLAR™? Architecture & Visual Proof",
    codex_sub:
      "Every choice inside SYSTOLAR—from the coined name and +22° cardiac axis to the 60-tick astrolabe seal and dual calligraphy—follows one geometric logic.",
    etym1_p:
      "Ventricular contraction—the mechanical surge along the +22° depolarization axis that drives human life.",
    etym2_p:
      "Parallel hardware nodes pulsing in lockstep—the core mathematics powering real-time 3D cardiac simulation and AI.",
    etym3_p:
      "Classical brass astrolabes and Renaissance anatomical codices—precision instrumentation translated into software.",
    dtab_halo: "60-Tick Halo",
    dtab_blades: "Mitral Aperture",
    dtab_dipole: "+22° Dipole",
    dtab_script: "Dual Calligraphy",
    pig1_t: "Deep Ink Navy",
    pig1_d: "Authority & Nocturnal Canvas",
    pig2_t: "Archival Cream",
    pig2_d: "Renaissance Parchment Ground",
    pig3_t: "Burnished Copper",
    pig3_d: "Brass Instruments & Craft",
    pig4_t: "Physiology Teal",
    pig4_d: "Live Bioelectric Vector",
    brand_plates_k: "OFFICIAL BRAND PLATES · TAP ANY PLATE TO INSPECT",
    inspect_plate: "Inspect Plate ↗",
    bp1_t: "Modern Da Vinci Heart Codex",
    bp2_t: "Astrolabe Valve Emblem",
    bp3_t: "Bilingual Master Lockup",
    bp4_t: "Systolar Display v2.0 Sheet",
    bp5_t: "ECG-Master v4.1 3D Engine",
    bp6_t: "Parchment Master Lockup",
    man_kicker: "FOLIO VI — MANIFESTO",
    man_title: "Why Faceless Craft?",
    man_p1:
      "I don't build behind a camera—I let the simulations, clean interfaces, medical accuracy, and brushstrokes speak first.",
    man_p2:
      "Whether you're a clinician testing ECG-Master Studio, a fellow builder looking to collaborate, or an educator exploring visual MedTech—welcome to SYSTOLAR.",
    copy_btn: "Copy Handle",
    copied_btn: "Copied!",
    links_kicker: "OFFICIAL CHANNELS & STORE",
    links_title: "Connect With SYSTOLAR™",
    coming_soon: "Soon",
  },
  ar: {
    nav_identity: "الهوية",
    nav_flagship: "التطبيق الرئيسي",
    nav_microlab: "Micro-Lab 3D\u200E",
    nav_universities: "للجامعات",
    nav_atelier: "المشاريع",
    nav_codex: "قصة الهوية",
    nav_connect: "التواصل",
    hero_kicker: "اللوحة الأولى — طب × برمجة × فن",
    hero_name_first: "مصطفى",
    hero_name_last: "أحمد",
    hero_role:
      "طالب طب بشري (BSNU) ومؤسس سيستولار™ (SYSTOLAR™\u200E) — معمل بصري (بدون ظهور) لبناء المحاكيات الطبية ثلاثية الأبعاد وأنظمة المذاكرة الذكية والفن العلمي.",
    ecg_surge_btn: "نبضة",
    hero_cta_primary: "استكشف ECG-Master Studio™\u200E",
    hero_cta_secondary: "روابط المتجر والمنصات",
    m_installs: "تحميلات متجر مايكروسوفت",
    m_conv: "نسبة التحويل في المتجر",
    m_rating: "تقييم المستخدمين",
    m_systems: "تطبيقات وأنظمة مبنية بالكامل",
    id_kicker: "اللوحة الثانية — الهوية الثنائية وأتيليه الخط الخاص",
    id_title: "سيستولار™ — خط ثنائي اللغة مبتكر v2.0",
    id_sub:
      "علامة مبتكرة تجمع بين خط القلم القوطي اللاتيني والكوفي الفاطمي الناعم، مجمّعة في ملف خط حقيقي v2.0. اكتب أي كلمة بالأسفل لتجربته مباشرة.",
    surf_dark: "كحلي ليلي",
    surf_light: "ورق أرشيفي",
    tester_hint:
      "جرّب كتابة أي كلمة عربية لرؤية الـ (لا) المتوازية والنقطة الألماسية ◆، أو الرمز ¤ لشعار الأسطرلاب",
    trule_en: "خط لاتيني Didone + ألماسة فيروزية داخل A",
    trule_la: "حرف (لا) بعمودين متوازيين + واو صافية",
    trule_dots: "شرطة رقعة نحاسية للنقطتين + ألماسة ◆ للنقطة",
    flagship_kicker: "اللوحة الثالثة — التطبيقات الرئيسية",
    flagship_title: "Micro-Lab 3D\u200E و ECG-Master Studio™\u200E و AqarDesk\u200E",
    flagship_sub:
      "ثلاثة تطبيقات مكتبية أصلية لنظام ويندوز من تطوير SYSTOLAR™ Studio — معمل الميكروبيولوجيا الإكلينيكية ثلاثي الأبعاد، محاكي كهرباء القلب 3D، ومحاسبة وإدارة العقارات التجارية أوفلاين.",
    micro_kicker: "الإصدار الجامعي التدريسي v5.2 · PURE C99 + OPENGL 3.3 CORE",
    micro_name: "معمل الميكروبيولوجيا ثلاثي الأبعاد — SYSTOLAR™ Micro-Lab 3D v5.2",
    mtab_lab: "10 سكاشن عملية",
    mtab_optics: "Beta-Hemolysis وKohler",
    mtab_hospital: "تقارير CAP وOSPE",
    micro_box_title: "منهج جامعي من 10 سكاشن عملية ومعمل 3D بواقعية بصرية وفيزيائية فائقة",
    micro_desc:
      "منصة تدريس عملية متكاملة طوال الفصل الدراسي تضم 10 سكاشن موجهة (LAB-01 إلى LAB-10)، وضع الشرح بالبروجكتور، فيزياء تعقيم صارمة للإبرة (إحماء ← تبريد ← غمس ← تخطيط)، تحلل Beta-Hemolysis ذهبي مضاء خلفياً وعدسات Kohler 100x، كاليبر CLSI M100 وEUCAST v14.0، وتقارير مستشفى CAP PDF 1.4 وشهادات 1280×720 مع امتحانات OSPE المراقبة أوفلاين.",
    micro_cta_store: "تحميل مجاني من Microsoft Store",
    micro_cta_page: "صفحة المواصفات الكاملة ←",
    micro_cta_uni: "ملف الجامعات",
    micro_cta_manual: "المانيوال (12 صفحة PDF)",
    ftab_dipole: "خريطة 3D EP وثنائي القطب",
    ftab_leads: "مقارنة الحالات والطوارئ",
    ftab_cases: "72 حالة إكلينيكية",
    flagship_box_title: "ليه الأطباء والطلبة بيعتمدوا عليه؟",
    flagship_desc:
      "بدل حفظ ورق رسم القلب الجامد، الإصدار 4.1 بيرسم قلب 3D حي بخريطة تنشيط 5–105ms متزامن مع الـ 12 مسرى، وشاشة مقارنة جنبًا إلى جنب، ومحاكاة إنعاش الطوارئ ACLS عبر 72 حالة إكلينيكية.",
    flagship_cta_store: "تحميل من Microsoft Store",
    flagship_cta_exe: "تحميل مباشر للويندوز (.exe v4.1)",
    aqar_kicker: "إصدار تجاري جديد · لويندوز 10 و 11",
    aqar_name: "عقار ديسك — AqarDesk v6.0",
    atab_overview: "المحفظة وصافي الدخل",
    atab_reports: "كشف المالك والتفقيط",
    atab_privacy: "المياه والخصوصية",
    aqar_box_title: "محاسبة عقارية تجارية بمستوى مكاتب المراجعة",
    aqar_desc:
      "صُمم لأصحاب العمارات ومكاتب إدارة الأملاك ليغنيهم عن شيتات الإكسل المتعبة ودفاتر الإيصالات الورقية — متابعة شاملة للوحدات، التحصيل والدفعات الجزئية، تنبيهات تجديد العقود، وصافي الدخل التشغيلي (NOI) بوضوح تام.",
    aqar_cta_store: "جرّبه مجاناً 15 يوم على Microsoft Store",
    aqar_cta_trailer: "شاهد التريلر الرسمي",
    atelier_kicker: "اللوحة الرابعة — أتيليه البرمجيات",
    atelier_title: "الأدوات والأنظمة البرمجية",
    flt_all: "الكل (9)",
    flt_medtech: "تطبيقات طبية",
    flt_study: "أنظمة مذاكرة",
    flt_eng: "هندسة وأدوات",
    p_micro:
      "الإصدار الجامعي التدريسي v5.2: منهج عملي من 10 سكاشن (LAB-01–LAB-10)، وضع الشرح بالبروجكتور، تحلل Beta-Hemolysis مضاء خلفياً وعدسات Kohler 100x، فيزياء تعقيم صارمة للإبرة، 48 ميكروب، 16 ميديا، 9 صبغات، CLSI + EUCAST v14.0، وتقارير CAP PDF 1.4 وشهادات 1280×720 — مجاني 100%.",
    p_ecg:
      "المشروع الرائد v4.1: محاكي قلب 3D وخريطة EP ومقارنة تفريقية وإنعاش ACLS عبر 72 حالة إكلينيكية.",
    p_resp:
      "محرك مذاكرة وتكرار متباعد يقيس الثقة الحقيقية ويكشف التخمين المحظوظ عبر 6 مواد طبية.",
    p_cvs:
      "محاكي تفاعلي لديناميكا الدورة الدموية ومنحنى Wiggers ومراحل نبض القلب.",
    p_prop:
      "برنامج محاسبة وإدارة عقارات تجاري أوفلاين (عقار ديسك v6.0) بتحصيل الإيجارات وتوزيع فاتورة المياه وكشف حساب المالك وسندات القبض المفقطة PDF وتصدير Excel.",
    p_morse: "مولّد ومحلل صوتي لإشارات مورس لتدريب الأذن والإيقاع.",
    p_typing: "بيئة تدريب سرعة ودقة الكتابة على الكيبورد للمبرمجين وطلبة الطب.",
    p_chess: "أداة تحليل أنماط الشطرنج التكتيكية ومراجعة الأخطاء بعد المباريات.",
    p_habit:
      "متتبع عادات أوفلاين بنظام Atomic Habits مع بطاقات طباعة A4 لتثبيت الإنجاز اليومي.",
    codex_kicker: "اللوحة الخامسة — كوديكس هوية سيستولار",
    codex_title: "ليه اخترنا SYSTOLAR™\u200E؟ قصة الاسم والشعار والألوان",
    codex_sub:
      "كل تفصيلة في سيستولار — من نحت الاسم ومحور القلب +22° إلى الأسطرلاب ذي الـ 60 شرطة والخط الثنائي — مبنية على منطق هندسي وعلمي واحد.",
    etym1_p:
      "طور الانقباض البطيني (Systole) — اندفاع الكهرباء والدم على محور +22° الذي يبعث النبض في الجسد.",
    etym2_p:
      "معمارية الحوسبة المتوازية (Systolic Arrays) — عقد معالجة تنبض بتزامن تام لتشغيل المحاكيات والذكاء البصري.",
    etym3_p:
      "الأسطرلاب النحاسي الكلاسيكي ومخطوطات التشريح — دقة الآلات الفلكية والطبية مترجمة إلى تصميم برمجي.",
    dtab_halo: "إطار الـ 60 شرطة",
    dtab_blades: "الصمام ثلاثي الشفرات",
    dtab_dipole: "متجه القلب +22°",
    dtab_script: "الخط العربي واللاتيني",
    pig1_t: "كحلي الحبر العميق",
    pig1_d: "هيبة المختبر واللوحات الليلية",
    pig2_t: "ورق أرشيفي عتيق",
    pig2_d: "خلفية المخطوطات الطبية",
    pig3_t: "النحاس المصقول",
    pig3_d: "آلات الأسطرلاب وشرطة الرقعة",
    pig4_t: "فيروز الفسيولوجيا",
    pig4_d: "نبض الكهرباء الحيوي",
    brand_plates_k: "اللوحات البصرية الرسمية للبراند · اضغط للتكبير",
    inspect_plate: "تأمل اللوحة ↗",
    bp1_t: "مخطوطة القلب التشريحية",
    bp2_t: "شعار الأسطرلاب القلبي",
    bp3_t: "القفل الثنائي للعلامة",
    bp4_t: "لوحة عينة خط سيستولار v2.0",
    bp5_t: "محاكي ECG-Master v4.1",
    bp6_t: "الختم الأرشيفي الفاتح",
    man_kicker: "اللوحة السادسة — الفلسفة",
    man_title: "لماذا البراند بدون ظهور بالوجه؟",
    man_p1:
      "مش محتاج أقف قدام كاميرا — بخلي المحاكيات الثلاثية، ونظافة الواجهات، والدقة الطبية، واللوحات الفنية هي اللي تتكلم الأول.",
    man_p2:
      "سواء كنت طبيب بتجرب ECG-Master، أو مطور حابب تتعاون، أو مهتم بالتعليم الطبي البصري — أهلاً بيك في SYSTOLAR.",
    copy_btn: "نسخ المعرّف",
    copied_btn: "تم النسخ!",
    links_kicker: "القنوات الرسمية والمتجر",
    links_title: "تواصل مع SYSTOLAR™\u200E",
    coming_soon: "قريباً",
  },
};

const FLAGSHIP_TABS = {
  dipole: {
    en: {
      title: "Live 3D Myocardial Dipole & 5–105 ms EP Isochrone Map",
      body: "Instead of memorizing flat static ECG strips, ECG-Master v4.1 renders a rotating 3D heart dipole with 5–105 ms EP activation isochrones, Purkinje impulse beads, culprit coronary arteries (LAD/LCx/RCA), and 3-plane vectorcardiography.",
    },
    ar: {
      title: "قلب ثلاثي الأبعاد بخريطة التنشيط الزمني EP 5–105ms",
      body: "بدل حفظ ورق رسم القلب الجامد، الإصدار 4.1 بيعرض قلب 3D بخريطة تساوي الزمن الكهربائي وخطوط كنتور 15ms وحبيبات النبض والشرايين التاجية المسؤولة عن الجلطة في الزمن الحقيقي.",
    },
  },
  leads: {
    en: {
      title: "Side-by-Side Differential Compare & Emergency ICU ACLS",
      body: "Compare Case A vs Case B side-by-side with Look-Alike Mimic auto-pairing and live delta metrics—plus a 4-channel ICU Monitor with CPR, Defib 200J, Adenosine AV pause, and TCP pacing.",
    },
    ar: {
      title: "مقارنة الحالات جنبًا إلى جنب ومحاكاة إنعاش الطوارئ ICU",
      body: "قارن أي حالتين متشابهتين جنبًا إلى جنب مع كشف التشخيص التفريقي المشابه، وجرب غرفة الإنعاش بأربع قنوات مراقبة مع الصدمات الكهربائية والأدينوزين وجهاز تنظيم الضربات.",
    },
  },
  cases: {
    en: {
      title: "72 Verified Clinical Scenarios, 10-Station OSCE & PDF Export",
      body: "From De Winter, Wellens A/B, Sgarbossa, Aslanger, and STEMI/OMI territories to Hyperkalemia, Brugada, Torsades, and Pacemaker failures—with animated textbook callouts and vector PDF exports.",
    },
    ar: {
      title: "72 حالة إكلينيكية موثّقة واختبار OSCE وتصدير PDF",
      body: "من De Winter وWellens وSgarbossa وAslanger واحتشاء البطين الأيمن إلى اختلال البوتاسيوم وبروجادا وأعطال منظم النبض — مع شروحات مصوّرة وتصدير تقارير PDF وPNG.",
    },
  },
};

const DISSECTOR_PARTS = {
  halo: {
    en: {
      tag: "LAYER I · HOROLOGICAL BEZEL",
      title: "60-Tick Astrolabe Halo & ECG Triad Nodes",
      desc: "Sixty temporal divisions echo classical brass astrolabes and precision chronograph dials, anchored at 120° triad vertices by luminous Physiology Teal telemetry leads.",
    },
    ar: {
      tag: "الطبقة الأولى · الإطار الفلكي",
      title: "هالة الـ 60 شرطة وثلاثي أقطاب ECG",
      desc: "ستون شرطة زمنية مستوحاة من الأسطرلاب النحاسي والساعات الطبية الدقيقة، تتوزع عليها ثلاث نقاط فيروزية بزاوية 120° تمثل مثلث أقطاب تخطيط القلب.",
    },
  },
  blades: {
    en: {
      tag: "LAYER II · BIOMECHANICAL CORE",
      title: "Three-Blade Mitral & Aperture Shutter",
      desc: "Three burnished copper blades interlock simultaneously as a biological cardiac valve leaflet system and an optical camera/lens diaphragm.",
    },
    ar: {
      tag: "الطبقة الثانية · القلب الميكانيكي",
      title: "الصمام ثلاثي الشفرات وعدسة البصريات",
      desc: "ثلاث شفرات من النحاس المصقول تتشابك لتمثل في وقت واحد وريقات الصمام القلبي الثلاثي وحدقة العدسة البصرية للمعمل.",
    },
  },
  dipole: {
    en: {
      tag: "LAYER III · BIOELECTRIC AXIS",
      title: "+22° Ventricular Depolarization Dipole Crystal",
      desc: "A dual-faceted Physiology Teal diamond tilted at +22°—honoring normal cardiac electrical axis—anchors the center of the valve and replaces dots across the Arabic script.",
    },
    ar: {
      tag: "الطبقة الثالثة · المحور الكهربائي",
      title: "ألماسة ثنائي القطب القلبي بزاوية +22°",
      desc: "منشور فيروزي مائل بزاوية +22° يطابق محور زوال الاستقطاب الطبيعي للقلب، ويمتد شكلها الألماسي ليكون النقطة الوحيدة في الخط العربي المبتكر.",
    },
  },
  script: {
    en: {
      tag: "LAYER IV · BILINGUAL CALLIGRAPHY",
      title: "Qalam-Gothic Didone & Parallel Fatimid لا",
      desc: "Latin uppercase with diamond-apex 'A' locks symmetrically alongside smooth Fatimid Arabic defined by strictly parallel vertical لا columns and copper Ruq'ah double-dot strokes.",
    },
    ar: {
      tag: "الطبقة الرابعة · هندسة الخط الثنائي",
      title: "خط Didone اللاتيني وحرف (لا) الفاطمي المتوازي",
      desc: "توازن بصري تام بين الحرف اللاتيني المنحوت والخط العربي بعمودي (لا) المتوازيين تمامًا مع الواو المفرّغة وشرطة الرقعة النحاسية للنقطتين.",
    },
  },
};

const AQARDESK_TABS = {
  overview: {
    en: {
      title: "Private-Banking Clarity for Real Estate Portfolios",
      body: "Built for landlords and property management offices replacing scattered spreadsheets and paper receipt books. Track multi-building rent rolls, partial payments, lease expirations, and 6-month Net Operating Income (NOI) in a serene Windows 11 workspace.",
    },
    ar: {
      title: "محاسبة عقارية تجارية بمستوى مكاتب المراجعة",
      body: "صُمم لأصحاب العمارات ومكاتب إدارة الأملاك ليغنيهم عن شيتات الإكسل المتعبة ودفاتر الإيصالات الورقية — متابعة شاملة للوحدات، التحصيل والدفعات الجزئية، تنبيهات تجديد العقود، وصافي الدخل التشغيلي (NOI) بوضوح تام.",
    },
  },
  reports: {
    en: {
      title: "Audit-Grade PDF Statements, Official Receipts & 4-Sheet Excel",
      body: "Generate formal Monthly Owner Financial Statements, commercial Rent Receipts with grammatical English & Arabic amount-in-words (Tafqeet), Deposit Settlements, Lease Summaries stamped with your office letterhead, plus formatted 4-sheet .xlsx workbooks.",
    },
    ar: {
      title: "كشف حساب مالك وسند قبض بالتفقيط + Excel من 4 شيتات",
      body: "إصدار فوري لكشف المالك الشهري وسند قبض الإيجار الرسمي بتفقيط عربي وإنجليزي سليم وتصفية التأمين وملخص العقد بترويسة مكتبك وخانات التوقيع والختم، بالإضافة إلى تصدير دفتر المحفظة إلى ملف Excel من 4 شيتات.",
    },
  },
  privacy: {
    en: {
      title: "Shared Water Billing & 100% Local Offline Privacy",
      body: "Split shared building water bills by meter readings or unit shares, send 1-click WhatsApp receipt summaries, and keep every tenant record and financial figure 100% local on your own PC — one-time purchase with a 15-day Microsoft Store free trial.",
    },
    ar: {
      title: "توزيع فاتورة المياه وخصوصية 100% بدون سحابة ولا اشتراك",
      body: "سجّل قراءات العدادات وقسّم فاتورة المياه المشتركة على الشقق تلقائياً مع إرسال الإيصال عبر واتساب، مع حفظ جميع بياناتك محلياً على جهازك فقط — دفع مرة واحدة بدون اشتراكات شهرية مع تجربة مجانية 15 يوم.",
    },
  },
};

const MICROLAB_TABS = {
  lab: {
    img: "assets/microlab_bench.jpg",
    en: {
      title: "10-Session University Teaching Lab & Authentic Aseptic 3D Bench",
      body: "Teach weekly hands-on microbiology with 10 Guided Practical Labs (LAB-01 to LAB-10) and Instructor Lecture-Hall Projector Demo Mode across 3 clinical benches — enforcing strict Flame → Cool → Dip → Streak aseptic loop physics (hot-dip & empty-streak guards), dual-cone Bunsen flame, Kimwipe box, micropipette, gooseneck sink faucet with rinse particles, and 16 selective media.",
    },
    ar: {
      title: "منهج جامعي من 10 سكاشن عملية ومعمل 3D بواقعية بصرية وفيزيائية فائقة",
      body: "قدّم سكاشن عملية أسبوعية عبر 10 وحدات موجهة (LAB-01 إلى LAB-10) ووضع الشرح بقاعات المحاضرات على البروجكتور عبر 3 بنشات كاملة — بفيزياء تعقيم صارمة للإبرة (إحماء ← تبريد ← غمس ← تخطيط بدون أخذ عينة تلقائي)، لهب بنزن مزدوج المخروط، حوض صبغة بماء متدفق، و16 وسطاً غذائياً.",
    },
  },
  optics: {
    img: "assets/microlab_optics.jpg",
    en: {
      title: "Backlit Golden-Amber Beta-Hemolysis, Kohler 100x Optics & CLSI/EUCAST",
      body: "Hold 5% Sheep Blood Agar up to overhead light ([V]) to reveal unmistakable glowing golden-amber Beta-hemolysis vs bruise-green Alpha halos — inspect warm Kohler-lit 100x photomicrographs (intracellular PMNs, capsules, Clue cells, 365nm UV AFB, darkfield spirochetes, 25°C/37°C motility) and measure Kirby-Bauer/E-Test zones with live CLSI M100 Ed34 <-> EUCAST v14.0 breakpoints.",
    },
    ar: {
      title: "تحلل Beta-Hemolysis المضاء خلفياً وعدسات Kohler 100x وكاليبر CLSI/EUCAST",
      body: "ارفع طبق الدم للضوء ([V]) لرؤية هالات Beta-Hemolysis الذهبية الشفافة بوضوح تام، وافحص الشرائح بإضاءة Kohler 100x (خلايا PMN والولبيات Darkfield و365nm UV AFB والحركة الحية 25°/37°)، مع كاليبر رقمي بالتبديل الفوري بين CLSI M100 Ed34 وEUCAST v14.0.",
    },
  },
  hospital: {
    img: "assets/microlab_diagnostics.jpg",
    en: {
      title: "CAP/ISO-15189 Vector PDF 1.4 Dossiers, 1280×720 Certs & Proctor OSPE",
      body: "Export executive Pure-C99 Vector PDF 1.4 Lab Worksheets & OSPE Dossiers (with geometric Astrolabe emblem, Biochemical Sign-Out Table, vector 6-disk Antibiogram bars, PubMed PMIDs & Faculty Sign-Off), print-ready HTML reports, and 1280×720 Certificate PNGs — plus built-in Instructor Proctor Lock, deterministic UNIV-XXXX circuits, VERIFY-XXXXXXXX seals, and Canvas/Moodle/Blackboard CSV.",
    },
    ar: {
      title: "تقارير مستشفى CAP/ISO-15189 PDF 1.4 وشهادات 1280×720 وامتحانات OSPE",
      body: "تصدير فوري لملفات PDF 1.4 متجهة بمستوى المستشفيات (شعار SYSTOLAR، جدول الكيمياء الحيوية، رسوم Antibiogram البيانية وتوقيع المشرف) وتقارير HTML للطباعة وشهادات 1280×720 — مع وضع المراقبة Proctor Lock ومسارات UNIV-XXXX وختم VERIFY-XXXXXXXX وملفات درجات Canvas وMoodle وBlackboard.",
    },
  },
};

let currentLang = "en";
let activeMicroTab = "lab";
let activeFlagshipTab = "dipole";
let activeAqarTab = "overview";
let activeDissectorPart = "halo";
let userEditedTester = false;

function updateMicroTabContent() {
  const titleEl = document.getElementById("microTabTitle");
  const bodyEl = document.getElementById("microTabBody");
  const entry = MICROLAB_TABS[activeMicroTab];
  const data = entry?.[currentLang];
  if (data && titleEl && bodyEl) {
    titleEl.textContent = data.title;
    bodyEl.textContent = data.body;
  }
  const previewImg = document.getElementById("microLabPreviewImg");
  if (previewImg && entry?.img) {
    previewImg.src = entry.img;
  }
}

function updateDissectorContent() {
  const tagEl = document.getElementById("dissectorTag");
  const titleEl = document.getElementById("dissectorTitle");
  const descEl = document.getElementById("dissectorDesc");
  const data = DISSECTOR_PARTS[activeDissectorPart]?.[currentLang];
  if (data && tagEl && titleEl && descEl) {
    tagEl.textContent = data.tag;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
  }
}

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

function updateAqarTabContent() {
  const titleEl = document.getElementById("aqarTabTitle");
  const bodyEl = document.getElementById("aqarTabBody");
  const data = AQARDESK_TABS[activeAqarTab]?.[currentLang];
  if (data && titleEl && bodyEl) {
    titleEl.textContent = data.title;
    bodyEl.textContent = data.body;
  }
  const previewImg = document.getElementById("aqarDeskPreviewImg");
  if (previewImg) {
    previewImg.src =
      currentLang === "ar"
        ? "assets/aqardesk_dashboard_ar.png"
        : "assets/aqardesk_dashboard_en.png";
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
  updateMicroTabContent();
  updateFlagshipTabContent();
  updateAqarTabContent();
  updateDissectorContent();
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

  // Flagship Clinical Capability Tabs (SYSTOLAR Micro-Lab 3D)
  const mtabs = document.querySelectorAll(".ftab[data-mtab]");
  mtabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeMicroTab = tab.getAttribute("data-mtab") || "lab";
      mtabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      updateMicroTabContent();
    });
  });

  // Flagship Clinical Capability Tabs (ECG-Master)
  const ftabs = document.querySelectorAll(".ftab[data-ftab]");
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

  // Co-Flagship Commercial Capability Tabs (AqarDesk)
  const atabs = document.querySelectorAll(".ftab[data-atab]");
  atabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeAqarTab = tab.getAttribute("data-atab") || "overview";
      atabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      updateAqarTabContent();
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

  // Interactive Kinetic Astrolabe Pulse Surge (synced with live ECG Canvas + Cinema Particles!)
  const navTrigger = document.getElementById("navValveTrigger");
  const heroTrigger = document.getElementById("heroValveTrigger");
  const ecgSurgeBtn = document.getElementById("ecgSurgeBtn");
  let surgeTimer = null;

  // Ambient 60fps Cinema Canvas + Astrolabe Shockwave Engine
  const cinemaApi = (() => {
    const c = document.getElementById("cinemaCanvas");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!c || reduced) return { shockwave: () => {} };
    const cctx = c.getContext("2d");
    let cw = window.innerWidth;
    let ch = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const pts = Array.from({ length: 34 }, () => ({
      x: Math.random() * cw,
      y: Math.random() * ch,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      r: 1.1 + Math.random() * 1.8,
      teal: Math.random() > 0.45,
    }));
    const waves = [];

    const resizeC = () => {
      cw = window.innerWidth;
      ch = window.innerHeight;
      c.width = Math.round(cw * dpr);
      c.height = Math.round(ch * dpr);
      cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeC();
    window.addEventListener("resize", resizeC);

    function frame() {
      cctx.clearRect(0, 0, cw, ch);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x = (p.x + p.vx + cw) % cw;
        p.y = (p.y + p.vy + ch) % ch;
        cctx.fillStyle = p.teal ? "rgba(14, 116, 144, 0.24)" : "rgba(184, 107, 53, 0.22)";
        cctx.beginPath();
        cctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        cctx.fill();
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            cctx.strokeStyle = `rgba(14, 116, 144, ${((1 - dist / 135) * 0.08).toFixed(3)})`;
            cctx.lineWidth = 0.8;
            cctx.beginPath();
            cctx.moveTo(p.x, p.y);
            cctx.lineTo(q.x, q.y);
            cctx.stroke();
          }
        }
      }
      for (let w = waves.length - 1; w >= 0; w--) {
        const rv = waves[w];
        rv.r += 7.5;
        rv.a *= 0.96;
        if (rv.a < 0.015 || rv.r > Math.max(cw, ch)) {
          waves.splice(w, 1);
          continue;
        }
        cctx.strokeStyle = `rgba(34, 211, 238, ${rv.a.toFixed(3)})`;
        cctx.lineWidth = 2;
        cctx.beginPath();
        cctx.arc(rv.x, rv.y, rv.r, 0, Math.PI * 2);
        cctx.stroke();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return {
      shockwave(x, y) {
        waves.push({ x: x ?? cw * 0.5, y: y ?? ch * 0.3, r: 24, a: 0.55 });
      },
    };
  })();

  function triggerCardiacSurge(evt) {
    const valves = document.querySelectorAll(".kinetic-valve");
    valves.forEach((v) => {
      v.classList.remove("surging");
      void v.getBoundingClientRect();
      v.classList.add("surging");
    });
    document.body.classList.add("ecg-surge");
    ecg.triggerSurge();
    if (evt && typeof evt.clientX === "number" && evt.clientX > 0) {
      cinemaApi.shockwave(evt.clientX, evt.clientY);
    } else {
      cinemaApi.shockwave();
    }
    if (surgeTimer) clearTimeout(surgeTimer);
    surgeTimer = setTimeout(() => {
      valves.forEach((v) => v.classList.remove("surging"));
      document.body.classList.remove("ecg-surge");
    }, 950);
  }

  // Opening Cinematic Curtain + Replay Button
  const curtain = document.getElementById("cinemaCurtain");
  const replayCinemaBtn = document.getElementById("replayCinemaBtn");
  const instantMode = params.get("instant") === "1";
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let curtainHideTimer = null;
  function dismissCurtain() {
    if (!curtain) return;
    curtain.classList.add("is-done");
    if (curtainHideTimer) clearTimeout(curtainHideTimer);
    curtainHideTimer = setTimeout(() => {
      curtain.hidden = true;
    }, 680);
  }
  if (curtain) {
    if (instantMode || prefersReduced) {
      curtain.classList.add("is-done");
      curtain.hidden = true;
    } else {
      setTimeout(dismissCurtain, 1250);
    }
  }
  if (replayCinemaBtn && curtain) {
    replayCinemaBtn.addEventListener("click", () => {
      if (curtainHideTimer) clearTimeout(curtainHideTimer);
      curtain.hidden = false;
      curtain.classList.remove("is-done");
      const trace = curtain.querySelector(".curtain-trace");
      if (trace) {
        trace.style.animation = "none";
        void trace.getBoundingClientRect();
        trace.style.animation = "";
      }
      setTimeout(dismissCurtain, 1350);
    });
  }

  // Interactive Astrolabe Dissector Tabs
  const dissectorTabs = document.querySelectorAll(".dtab[data-part]");
  const dissectorVisual = document.querySelector(".dissector-visual");
  dissectorTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDissectorPart = btn.getAttribute("data-part") || "halo";
      dissectorTabs.forEach((b) => b.classList.toggle("active", b === btn));
      updateDissectorContent();
      if (dissectorVisual) {
        dissectorVisual.classList.remove("pulse-hit");
        void dissectorVisual.getBoundingClientRect();
        dissectorVisual.classList.add("pulse-hit");
        setTimeout(() => dissectorVisual.classList.remove("pulse-hit"), 450);
      }
    });
  });

  // Archival Pigment Vault Click-to-Copy
  document.querySelectorAll(".pigment-card[data-hex]").forEach((card) => {
    const codeEl = card.querySelector("code");
    const hex = card.getAttribute("data-hex") || "";
    card.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(hex);
      } catch (_) {}
      if (codeEl) {
        codeEl.textContent = currentLang === "ar" ? "تم النسخ ✓" : "COPIED ✓";
        setTimeout(() => {
          codeEl.textContent = hex;
        }, 1200);
      }
    });
  });

  // Animated Proof KPI Counter Roll-up
  if (!prefersReduced && !instantMode) {
    document.querySelectorAll(".metric-val[data-count]").forEach((el) => {
      const target = parseFloat(el.getAttribute("data-count") || "0");
      const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      const pad = parseInt(el.getAttribute("data-pad") || "0", 10);
      const suffix = el.getAttribute("data-suffix") || "";
      const start = performance.now();
      const dur = 1100;
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        let txt = (target * eased).toFixed(decimals);
        if (pad > 0 && decimals === 0) txt = String(Math.round(target * eased)).padStart(pad, "0");
        el.textContent = `${txt}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  if (navTrigger) {
    navTrigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      triggerCardiacSurge(e);
    });
    navTrigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerCardiacSurge(e);
      }
    });
  }
  if (heroTrigger) heroTrigger.addEventListener("click", triggerCardiacSurge);
  if (ecgSurgeBtn) ecgSurgeBtn.addEventListener("click", triggerCardiacSurge);

  // Subtle Scroll Reveal Choreography (graceful fallback for tall viewports)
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

  // Desktop Cursor Aura, Specular Card Glare, Magnetic CTAs & Damped 3D Tilt
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const aura = document.getElementById("cursorAura");
  if (!prefersReduced && finePointer) {
    if (aura) {
      window.addEventListener(
        "mousemove",
        (e) => {
          aura.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        },
        { passive: true }
      );
    }
    document.querySelectorAll(".cinema-sheen-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(1)}px`);
        card.style.setProperty("--my", `${(e.clientY - r.top).toFixed(1)}px`);
      });
    });
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.14;
        const dy = (e.clientY - r.top - r.height / 2) * 0.18;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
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
