// Paste your YouTube links (watch?v=..., youtu.be/..., or shorts/...) here:
const YOUTUBE_LINKS = {
  v1: "https://youtu.be/NOv6eYdqx9E", // The 4D Framework
  v2: "https://youtu.be/Qbbkr6-mufQ", // What Is AI?
  v3: "https://youtu.be/LEwpBJNRV3A", // Why Do We Need to Learn AI Fluency?
};

function extractYouTubeId(url) {
  if (!url) return "";
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : "";
}

function mountYouTubeVideos() {
  const isLocal =
    location.hostname === "localhost" ||
    location.hostname === "127.0.0.1" ||
    location.protocol === "file:";

  Object.entries(YOUTUBE_LINKS).forEach(([slot, url]) => {
    const container = document.querySelector(`[data-yt-slot="${slot}"]`);
    if (!container) return;

    const videoId = extractYouTubeId(url.trim());
    if (videoId) {
      const link = document.createElement("a");
      link.className = "yt-thumb";
      link.href = `https://www.youtube.com/watch?v=${videoId}`;
      link.target = "_blank";
      link.rel = "noopener";
      link.setAttribute("aria-label", "Watch on YouTube (opens in a new tab)");

      const img = document.createElement("img");
      img.src = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
      img.alt = "";
      img.loading = "lazy";
      const fallbackUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
      let fellBack = false;
      const useFallback = () => {
        if (fellBack) return;
        fellBack = true;
        img.src = fallbackUrl;
      };
      img.addEventListener("error", useFallback, { once: true });
      img.addEventListener("load", () => {
        if (img.naturalWidth <= 120) useFallback();
      }, { once: true });

      const play = document.createElement("span");
      play.className = "yt-play";
      play.setAttribute("aria-hidden", "true");

      link.appendChild(img);
      link.appendChild(play);
      container.replaceChildren(link);
    } else if (!isLocal) {
      container.innerHTML = `<div class="video-placeholder"><span>Coming Soon on YouTube</span></div>`;
    }
  });
}

mountYouTubeVideos();

const translations = {
  en: {
    nav_work: "Work",
    nav_services: "Services",
    nav_standard: "QA Standard",
    nav_contact: "Contact",
    nav_cta: "Start a Project",
    hero_badge: "Arabic & Egyptian Localization Studio",
    hero_title: "We build meaning across languages, not word-for-word translations.",
    hero_sub:
      "Syntac Studio helps global AI, EdTech, and SaaS teams reach Arabic audiences through natural video transcreation, culturally adapted UI/UX, and zero-defect RTL quality assurance.",
    hero_cta_work: "Watch Localized Samples",
    hero_cta_audit: "Request a Localization Audit",
    metric_1: "MSA & Egyptian Arabic",
    metric_2: "UI & Motion-Graphics QA",
    metric_3: "Domain-Specialized",
    work_kicker: "Portfolio",
    work_title: "Localized Video Samples",
    sc_kicker: "Showcase project",
    sc_title: "AI Fluency in Egyptian Arabic",
    sc_desc: "A 14-video course being adapted into natural Egyptian Arabic, with a short explanation and a practice exercise for every video. 3 videos are out now.",
    sc_cta: "View the course page",
    sc_attr: "Adapted from Anthropic's AI Fluency course (CC BY-NC-SA 4.0). Not made or endorsed by Anthropic.",
    work_desc:
      "Full-cycle Arabic & Egyptian transcreation: script adaptation, on-screen RTL motion graphics, synced karaoke captions, and natural voiceover.",
    v1_title: "The 4D Framework | AI Fluency in Arabic",
    v1_desc:
      "Breaks down the 4 core AI Fluency skills (Delegation, Description, Discernment, and Diligence) in natural Egyptian Arabic with custom RTL motion graphics and synced captions.",
    v2_title: "What Is AI? | Explained in Arabic",
    v2_desc:
      "Complex technical concepts simplified for everyday Arabic learners through culturally familiar metaphors, balanced pacing, and crisp audio mixing.",
    v3_title: "Why Do We Need to Learn AI Fluency?",
    v3_desc:
      "Explains the three core ways to work with AI (Automation, Augmentation, and Agency), plus an Egyptian Arabic overview of the 4Ds framework.",
    v_attr:
      "Adapted into Egyptian Arabic from Anthropic's AI Fluency course. Not made or endorsed by Anthropic.",
    v_orig: "Original course by Anthropic",
    v_attr_own: "Original content by Syntac Studio. Not part of Anthropic's AI Fluency course.",
    srv_kicker: "Capabilities",
    srv_title: "What Syntac Studio Delivers",
    srv_desc:
      "Precision linguistic craft designed for tech products, learning platforms, and global agencies.",
    s1_title: "EdTech & Video Localization",
    s1_desc:
      "Script transcreation, Arabic voiceover direction, on-screen UI/visual adaptation, and frame-accurate .SRT subtitling.",
    s2_title: "SaaS & UI/UX Localization",
    s2_desc:
      "Clean Arabic product microcopy, help centers, onboarding flows, and terminology glossaries tailored to MENA users.",
    s3_title: "RTL / BiDi Quality Assurance",
    s3_desc:
      "Systematic QA catching mixed-direction punctuation bugs, truncation, awkward machine translation, and tone inconsistencies.",
    s4_title: "Cultural Transcreation",
    s4_desc:
      "Adapting idioms, examples, currencies, and brand voice into Modern Standard Arabic or authentic Egyptian Arabic.",
    std_kicker: "Our Edge",
    std_title: "Built on Structure, Clarity & Real-World Tech Fluency",
    std_desc:
      "Founded by Eman, combining 14+ years of English-language professional experience, Technical Support insight, Project Management discipline, and deep AI domain fluency.",
    chk_1: "Consistent locked-term glossaries for AI, SaaS & EdTech",
    chk_2: "Strict BiDi / RTL punctuation & visual layout verification",
    chk_3: "Human-first pacing: written to be spoken and felt, not stiffly read",
    chk_4: "Ready for direct B2B teams and Global LSP vendor workflows",
    cnt_kicker: "Let's Work Together",
    cnt_title: "Ready to localize for Arabic audiences?",
    cnt_desc:
      "Send a sample script, product URL, or video brief, and get a tailored localization plan or quick RTL audit.",
    cnt_email: "Email Syntac Studio",
    cnt_linkedin: "Connect on LinkedIn",
    cnt_youtube: "Watch on YouTube",
    cnt_instagram: "Follow on Instagram",
    cnt_facebook: "Follow on Facebook",
    cnt_note: "welcome@syntacstudio.com",
    footer_tag: "Arabic & Egyptian Localization Studio",
  },
  ar: {
    nav_work: "الأعمال",
    nav_services: "الخدمات",
    nav_standard: "معايير الجودة",
    nav_contact: "تواصل معنا",
    nav_cta: "ابدأ مشروعك",
    hero_badge: "استوديو توطين للمحتوى العربى والمصرى",
    hero_title: "نبنى المعنى بين اللغات، لا مجرد ترجمة حرفية.",
    hero_sub:
      "يساعد Syntac Studio شركات الذكاء الإصطناعى والتعليم والتقنية على الوصول للجمهور العربى عبر توطين الفيديوهات، تكييف واجهات الاستخدام، ومراجعة جودة الـ RTL بدقة عالية.",
    hero_cta_work: "شاهد نماذج الأعمال",
    hero_cta_audit: "اطلب مراجعة توطين (Audit)",
    metric_1: "فصحى وعامية مصرية",
    metric_2: "مراجعة واجهات وموشن جرافيك",
    metric_3: "تخصص فى التقنية والتعليم",
    work_kicker: "معرض الأعمال",
    work_title: "نماذج فيديوهات موطّنة",
    sc_kicker: "مشروع متكامل",
    sc_title: "كورس AI Fluency بالمصرى",
    sc_desc: "كورس من ١٤ فيديو بنوطّنه بالعامية المصرية، وكل فيديو معاه شرح قصير وتمرين. ٣ فيديوهات نزلوا لحد دلوقتى.",
    sc_cta: "شوف صفحة الكورس",
    sc_attr: "مترجم ومعدّل من كورس AI Fluency بتاع Anthropic (CC BY-NC-SA 4.0)، ومش معمول ولا معتمد من Anthropic.",
    work_desc:
      "توطين متكامل بالعربية والمصرية: صياغة السكريبت، تعريب المشاهد والواجهات على الشاشة، كابشن متزامن، وتعليق صوتى طبيعى.",
    v1_title: "نموذج الـ 4Ds للتعامل مع الذكاء الإصطناعى",
    v1_desc:
      "شرح بالمصرى لأربع مهارات أساسية فى التعامل مع الذكاء الإصطناعى (التفويض، الوصف، التمييز، والمسؤولية) مع موشن جرافيك عربى متناسق وكابشن متزامن.",
    v2_title: "ما هو الذكاء الإصطناعى؟ | شرح مبسط",
    v2_desc:
      "تبسيط المفاهيم التقنية المعقدة للمتعلم العربى باستخدام استعارات قريبة من الواقع وإيقاع صوتى متوازن ومريح.",
    v3_title: "ليه محتاج تتعلم تتعامل مع الذكاء الإصطناعى؟",
    v3_desc:
      "شرح مبسط بالمصرى لطرق التعامل مع الذكاء الإصطناعى (Automation و Augmentation و Agency) مع نظرة شاملة على إطار الـ 4Ds.",
    v_attr:
      "مترجم ومعدّل بالمصرى من كورس AI Fluency بتاع Anthropic، ومش معمول ولا معتمد من Anthropic.",
    v_orig: "الكورس الأصلى من Anthropic",
    v_attr_own: "محتوى أصلى من Syntac Studio، ومش جزء من كورس AI Fluency بتاع Anthropic.",
    srv_kicker: "الخدمات",
    srv_title: "ماذا يقدم Syntac Studio؟",
    srv_desc:
      "صنعة لغوية دقيقة مصممة للمنتجات التقنية والمنصات التعليمية ووكالات الترجمة العالمية.",
    s1_title: "توطين الفيديوهات والمحتوى التعليمى",
    s1_desc:
      "صياغة السكريبت، التوجيه الصوتى بالعربية، تعريب العناصر البصرية على الشاشة، وإعداد ملفات الترجمة .SRT بدقة.",
    s2_title: "توطين التطبيقات وواجهات الاستخدام",
    s2_desc:
      "كتابة نصوص واجهات عربية سلسة، مراكز المساعدة، وتوحيد المصطلحات بما يناسب المستخدم فى الشرق الأوسط.",
    s3_title: "فحص جودة العربية والـ RTL / BiDi",
    s3_desc:
      "مراجعة دقيقة لاكتشاف أخطاء الاتجاه المختلط وعلامات الترقيم، تداخل النصوص، والترجمة الآلية الركيكة.",
    s4_title: "التكييف الثقافى (Transcreation)",
    s4_desc:
      "نقل الأمثلة والعملات وروح العلامة التجارية إلى العربية الفصحى أو المصرية الأصيلة بشكل طبيعى.",
    std_kicker: "ما يميزنا",
    std_title: "وضوح، منهجية، وفهم حقيقى للتقنية",
    std_desc:
      "بقيادة إيمان، بخبرة مهنية تتجاوز 14 عامًا بالإنجليزية، مع خلفية فى الدعم الفنى وإدارة المشاريع وفهم عميق لمجال الذكاء الإصطناعى.",
    chk_1: "قوائم مصطلحات ثابتة ومتسقة لمجالات AI و SaaS و EdTech",
    chk_2: "مراجعة صارمة لاتجاه النص (RTL / BiDi) وتنسيق الشاشة",
    chk_3: "إيقاع إنسانى طبيعى: نصوص تُقال وتُفهم بسلاسة لا كقراءة آلية",
    chk_4: "جاهزية كاملة للعمل مع الشركات المباشرة والوكالات العالمية (LSPs)",
    cnt_kicker: "لنتعاون معًا",
    cnt_title: "جاهز لتوطين منتجك أو محتواك للجمهور العربى؟",
    cnt_desc:
      "أرسل لنا عينة من السكريبت أو رابط المنتج أو الفكرة، وسنجهز لك خطة توطين أو مراجعة سريعة.",
    cnt_email: "راسل Syntac Studio",
    cnt_linkedin: "تواصل عبر LinkedIn",
    cnt_youtube: "شاهد على YouTube",
    cnt_instagram: "تابعنا على Instagram",
    cnt_facebook: "تابعنا على Facebook",
    cnt_note: "welcome@syntacstudio.com",
    footer_tag: "استوديو توطين عربى ومصرى",
  },
};

let currentLang = document.documentElement.lang === "ar" ? "ar" : "en";
const toggleBtn = document.getElementById("langToggle");

function applyLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  toggleBtn.textContent = lang === "ar" ? "English" : "عربي";
}

toggleBtn.addEventListener("click", () => {
  applyLanguage(currentLang === "en" ? "ar" : "en");
});
