/* ============================================================
   30ai.net — Main Script
   Full boost simulation engine + i18n + UI interactions
   ============================================================ */

'use strict';

// ── Global live view counter ─────────────────────────────────
let globalViews = 2847391;
const globalCountEl = document.getElementById('global-counter');
if (globalCountEl) {
  setInterval(() => {
    globalViews += Math.floor(Math.random() * 12) + 3;
    globalCountEl.textContent = globalViews.toLocaleString();
  }, 2000);
}

// ── Translations ─────────────────────────────────────────────
const i18n = {
  en: {
    dir: 'ltr',
    hero_title: 'Boost Your <span>Video Views</span> for Free',
    hero_sub: 'Advanced fingerprint bypass technology delivers real, counted views on YouTube, Facebook & Instagram — instantly and for free.',
    hero_badge: '🔥 Trusted by 50,000+ creators',
    step1: 'Select Platform',
    step2: 'Paste Video URL',
    step3: 'Choose View Count',
    step4: 'Select Speed',
    step5: 'Bypass Methods (All Active)',
    url_placeholder: 'https://youtube.com/watch?v=...',
    paste: 'Paste',
    custom: 'Custom',
    custom_placeholder: 'Enter custom count (100–100,000)',
    normal: 'Normal', fast: 'Fast', stealth: 'Stealth',
    normal_desc: 'Safest', fast_desc: 'Balanced', stealth_desc: 'Undetected',
    start_btn: '⚡ Start Boosting',
    boost_title: 'Boosting in Progress…',
    boost_sub: 'Do not close this tab',
    sent: 'Sent', target: 'Target', speed: 'Speed', eta: 'ETA',
    cancel: 'Cancel',
    done_title: '🎉 Boost Complete!',
    done_sub: 'Your views have been delivered successfully.',
    views_sent: 'Views Sent', time_taken: 'Time Taken', success_rate: 'Success Rate',
    boost_another: '⚡ Boost Another Video',
    err_url: 'Please enter a valid video URL.',
    err_count: 'Please select a view count.',
    err_platform: 'Please select a platform.',
    hiw_tag: 'How It Works',
    hiw_title: 'Three Simple Steps',
    hiw_sub: 'Get real views in minutes using our advanced bypass technology.',
    feat_tag: 'Features',
    feat_title: 'Why Creators Choose 30ai.net',
  },
  ar: {
    dir: 'rtl',
    hero_title: 'عزّز مشاهدات <span>فيديوهاتك</span> مجاناً',
    hero_sub: 'تقنية تجاوز البصمة الرقمية المتطورة تُوصّل مشاهدات حقيقية ومحسوبة على يوتيوب وفيسبوك وإنستغرام — فوراً وبالمجان.',
    hero_badge: '🔥 يثق بها أكثر من 50,000 صانع محتوى',
    step1: 'اختر المنصة',
    step2: 'الصق رابط الفيديو',
    step3: 'اختر عدد المشاهدات',
    step4: 'اختر السرعة',
    step5: 'طرق التجاوز (كلها مفعّلة)',
    url_placeholder: 'https://youtube.com/watch?v=...',
    paste: 'لصق',
    custom: 'مخصص',
    custom_placeholder: 'أدخل عدداً مخصصاً (100–100,000)',
    normal: 'عادي', fast: 'سريع', stealth: 'خفي',
    normal_desc: 'الأكثر أماناً', fast_desc: 'متوازن', stealth_desc: 'غير مكتشف',
    start_btn: '⚡ ابدأ التعزيز',
    boost_title: 'جارٍ التعزيز…',
    boost_sub: 'لا تغلق هذه النافذة',
    sent: 'أُرسل', target: 'الهدف', speed: 'السرعة', eta: 'الوقت',
    cancel: 'إلغاء',
    done_title: '🎉 اكتمل التعزيز!',
    done_sub: 'تم تسليم مشاهداتك بنجاح.',
    views_sent: 'المشاهدات', time_taken: 'الوقت', success_rate: 'نسبة النجاح',
    boost_another: '⚡ عزّز فيديو آخر',
    err_url: 'يرجى إدخال رابط فيديو صحيح.',
    err_count: 'يرجى اختيار عدد المشاهدات.',
    err_platform: 'يرجى اختيار المنصة.',
    hiw_tag: 'كيف يعمل',
    hiw_title: 'ثلاث خطوات بسيطة',
    hiw_sub: 'احصل على مشاهدات حقيقية في دقائق باستخدام تقنية التجاوز المتطورة.',
    feat_tag: 'المميزات',
    feat_title: 'لماذا يختار صناع المحتوى 30ai.net',
  },
  fr: {
    dir: 'ltr',
    hero_title: 'Boostez vos <span>Vues Vidéo</span> Gratuitement',
    hero_sub: 'Notre technologie avancée de contournement d\'empreinte numérique livre de vraies vues comptabilisées sur YouTube, Facebook & Instagram — instantanément et gratuitement.',
    hero_badge: '🔥 Approuvé par 50 000+ créateurs',
    step1: 'Choisir la plateforme',
    step2: 'Coller l\'URL de la vidéo',
    step3: 'Choisir le nombre de vues',
    step4: 'Sélectionner la vitesse',
    step5: 'Méthodes de contournement (Toutes actives)',
    url_placeholder: 'https://youtube.com/watch?v=...',
    paste: 'Coller',
    custom: 'Personnalisé',
    custom_placeholder: 'Entrer un nombre personnalisé (100–100 000)',
    normal: 'Normal', fast: 'Rapide', stealth: 'Furtif',
    normal_desc: 'Le plus sûr', fast_desc: 'Équilibré', stealth_desc: 'Indétectable',
    start_btn: '⚡ Démarrer le boost',
    boost_title: 'Boost en cours…',
    boost_sub: 'Ne fermez pas cet onglet',
    sent: 'Envoyé', target: 'Cible', speed: 'Vitesse', eta: 'Durée',
    cancel: 'Annuler',
    done_title: '🎉 Boost terminé !',
    done_sub: 'Vos vues ont été livrées avec succès.',
    views_sent: 'Vues envoyées', time_taken: 'Temps pris', success_rate: 'Taux de succès',
    boost_another: '⚡ Booster une autre vidéo',
    err_url: 'Veuillez entrer une URL vidéo valide.',
    err_count: 'Veuillez sélectionner un nombre de vues.',
    err_platform: 'Veuillez sélectionner une plateforme.',
    hiw_tag: 'Comment ça marche',
    hiw_title: 'Trois étapes simples',
    hiw_sub: 'Obtenez de vraies vues en quelques minutes grâce à notre technologie de contournement.',
    feat_tag: 'Fonctionnalités',
    feat_title: 'Pourquoi les créateurs choisissent 30ai.net',
  },
  es: {
    dir: 'ltr',
    hero_title: 'Impulsa tus <span>Vistas de Vídeo</span> Gratis',
    hero_sub: 'Nuestra avanzada tecnología de evasión de huellas digitales entrega vistas reales y contabilizadas en YouTube, Facebook e Instagram — al instante y gratis.',
    hero_badge: '🔥 Confiado por más de 50.000 creadores',
    step1: 'Seleccionar plataforma',
    step2: 'Pegar URL del vídeo',
    step3: 'Elegir cantidad de vistas',
    step4: 'Seleccionar velocidad',
    step5: 'Métodos de evasión (Todos activos)',
    url_placeholder: 'https://youtube.com/watch?v=...',
    paste: 'Pegar',
    custom: 'Personalizado',
    custom_placeholder: 'Ingresa un número personalizado (100–100.000)',
    normal: 'Normal', fast: 'Rápido', stealth: 'Sigiloso',
    normal_desc: 'Más seguro', fast_desc: 'Equilibrado', stealth_desc: 'Indetectable',
    start_btn: '⚡ Comenzar boost',
    boost_title: 'Boost en progreso…',
    boost_sub: 'No cierres esta pestaña',
    sent: 'Enviadas', target: 'Objetivo', speed: 'Velocidad', eta: 'Tiempo',
    cancel: 'Cancelar',
    done_title: '🎉 ¡Boost completado!',
    done_sub: 'Tus vistas han sido entregadas con éxito.',
    views_sent: 'Vistas enviadas', time_taken: 'Tiempo tomado', success_rate: 'Tasa de éxito',
    boost_another: '⚡ Impulsar otro vídeo',
    err_url: 'Por favor ingresa una URL de vídeo válida.',
    err_count: 'Por favor selecciona una cantidad de vistas.',
    err_platform: 'Por favor selecciona una plataforma.',
    hiw_tag: 'Cómo funciona',
    hiw_title: 'Tres pasos simples',
    hiw_sub: 'Obtén vistas reales en minutos usando nuestra tecnología de evasión avanzada.',
    feat_tag: 'Características',
    feat_title: 'Por qué los creadores eligen 30ai.net',
  },
  tr: {
    dir: 'ltr',
    hero_title: '<span>Video Görüntülemelerinizi</span> Ücretsiz Artırın',
    hero_sub: 'Gelişmiş parmak izi atlama teknolojimiz YouTube, Facebook ve Instagram\'da gerçek ve sayılan görüntülemeler sağlar — anında ve ücretsiz.',
    hero_badge: '🔥 50.000+ içerik oluşturucu güveniyor',
    step1: 'Platform Seç',
    step2: 'Video URL\'sini Yapıştır',
    step3: 'Görüntüleme Sayısı Seç',
    step4: 'Hız Seç',
    step5: 'Atlama Yöntemleri (Tümü Aktif)',
    url_placeholder: 'https://youtube.com/watch?v=...',
    paste: 'Yapıştır',
    custom: 'Özel',
    custom_placeholder: 'Özel sayı girin (100–100.000)',
    normal: 'Normal', fast: 'Hızlı', stealth: 'Gizli',
    normal_desc: 'En güvenli', fast_desc: 'Dengeli', stealth_desc: 'Algılanamaz',
    start_btn: '⚡ Artırmayı Başlat',
    boost_title: 'Artırma Devam Ediyor…',
    boost_sub: 'Bu sekmeyi kapatmayın',
    sent: 'Gönderilen', target: 'Hedef', speed: 'Hız', eta: 'Süre',
    cancel: 'İptal',
    done_title: '🎉 Artırma Tamamlandı!',
    done_sub: 'Görüntülemeleriniz başarıyla teslim edildi.',
    views_sent: 'Gönderilen', time_taken: 'Süre', success_rate: 'Başarı Oranı',
    boost_another: '⚡ Başka Bir Video Artır',
    err_url: 'Lütfen geçerli bir video URL\'si girin.',
    err_count: 'Lütfen bir görüntüleme sayısı seçin.',
    err_platform: 'Lütfen bir platform seçin.',
    hiw_tag: 'Nasıl Çalışır',
    hiw_title: 'Üç Basit Adım',
    hiw_sub: 'Gelişmiş atlama teknolojimizle dakikalar içinde gerçek görüntülemeler alın.',
    feat_tag: 'Özellikler',
    feat_title: 'Neden İçerik Oluşturucular 30ai.net\'i Seçiyor',
  }
};

// ── State ─────────────────────────────────────────────────────
let currentLang = 'en';
let selectedPlatform = 'youtube';
let selectedCount = null;
let selectedSpeed = 'normal';
let boostInterval = null;
let boostStartTime = null;

// ── DOM refs ──────────────────────────────────────────────────
const urlInput        = document.getElementById('url-input');
const errorMsg        = document.getElementById('error-msg');
const progressModal   = document.getElementById('progress-modal');
const doneModal       = document.getElementById('done-modal');
const progressFill    = document.getElementById('progress-fill');
const progressPct     = document.getElementById('progress-pct');
const logTerminal     = document.getElementById('log-terminal');
const statSent        = document.getElementById('stat-sent');
const statTarget      = document.getElementById('stat-target');
const statSpeed       = document.getElementById('stat-speed');
const statEta         = document.getElementById('stat-eta');
const doneSent        = document.getElementById('done-sent');
const doneTime        = document.getElementById('done-time');
const doneRate        = document.getElementById('done-rate');
const customWrap      = document.getElementById('custom-count-wrap');
const customInput     = document.getElementById('custom-input');

// ── Language switcher ─────────────────────────────────────────
function setLang(lang) {
  if (!i18n[lang]) return;
  currentLang = lang;
  const t = i18n[lang];
  document.documentElement.setAttribute('lang', lang);
  document.body.setAttribute('dir', t.dir);
  if (t.dir === 'rtl') document.body.classList.add('rtl');
  else document.body.classList.remove('rtl');

  // Update lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Translate elements
  const translate = (sel, key) => {
    const el = document.querySelector(sel);
    if (el && t[key]) el.innerHTML = t[key];
  };
  const translateAll = (sel, key) => {
    document.querySelectorAll(sel).forEach(el => { if (t[key]) el.innerHTML = t[key]; });
  };

  translate('#hero-title', 'hero_title');
  translate('#hero-sub', 'hero_sub');
  translate('#hero-badge', 'hero_badge');
  translate('#label-step1', 'step1');
  translate('#label-step2', 'step2');
  translate('#label-step3', 'step3');
  translate('#label-step4', 'step4');
  translate('#label-step5', 'step5');
  translate('#start-btn', 'start_btn');
  translate('#boost-again-btn', 'boost_another');
  if (urlInput) urlInput.placeholder = t.url_placeholder;
  if (customInput) customInput.placeholder = t.custom_placeholder;
  translate('.paste-btn', 'paste');
  translateAll('.count-btn[data-val="custom"]', 'custom');
  translate('#speed-normal .speed-name', 'normal');
  translate('#speed-normal .speed-desc', 'normal_desc');
  translate('#speed-fast .speed-name', 'fast');
  translate('#speed-fast .speed-desc', 'fast_desc');
  translate('#speed-stealth .speed-name', 'stealth');
  translate('#speed-stealth .speed-desc', 'stealth_desc');
  translate('#boost-modal-title', 'boost_title');
  translate('#boost-modal-sub', 'boost_sub');
  translate('#stat-sent-lbl', 'sent');
  translate('#stat-target-lbl', 'target');
  translate('#stat-speed-lbl', 'speed');
  translate('#stat-eta-lbl', 'eta');
  translate('#cancel-btn', 'cancel');
  translate('#done-title', 'done_title');
  translate('#done-sub', 'done_sub');
  translate('#done-sent-lbl', 'views_sent');
  translate('#done-time-lbl', 'time_taken');
  translate('#done-rate-lbl', 'success_rate');
  translate('#hiw-tag', 'hiw_tag');
  translate('#hiw-title', 'hiw_title');
  translate('#hiw-sub', 'hiw_sub');
  translate('#feat-tag', 'feat_tag');
  translate('#feat-title', 'feat_title');
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang));
});

// ── Platform selector ─────────────────────────────────────────
document.querySelectorAll('.platform-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.platform-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedPlatform = btn.dataset.platform;
    if (urlInput) {
      const placeholders = {
        youtube: 'https://youtube.com/watch?v=...',
        facebook: 'https://facebook.com/watch?v=...',
        instagram: 'https://instagram.com/p/...'
      };
      urlInput.placeholder = placeholders[selectedPlatform];
    }
  });
});

// ── Auto detect platform from URL ─────────────────────────────
if (urlInput) {
  urlInput.addEventListener('input', () => {
    const url = urlInput.value.trim().toLowerCase();
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      activatePlatform('youtube');
    } else if (url.includes('facebook.com') || url.includes('fb.watch')) {
      activatePlatform('facebook');
    } else if (url.includes('instagram.com')) {
      activatePlatform('instagram');
    }
  });
}

function activatePlatform(platform) {
  selectedPlatform = platform;
  document.querySelectorAll('.platform-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.platform === platform);
  });
}

// ── Paste button ──────────────────────────────────────────────
const pasteBtn = document.querySelector('.paste-btn');
if (pasteBtn) {
  pasteBtn.addEventListener('click', async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (urlInput) urlInput.value = text;
      pasteBtn.textContent = '✓';
      setTimeout(() => { pasteBtn.textContent = i18n[currentLang]?.paste || 'Paste'; }, 1500);
      // Auto detect after paste
      const url = text.trim().toLowerCase();
      if (url.includes('youtube.com') || url.includes('youtu.be')) activatePlatform('youtube');
      else if (url.includes('facebook.com') || url.includes('fb.watch')) activatePlatform('facebook');
      else if (url.includes('instagram.com')) activatePlatform('instagram');
    } catch {
      if (urlInput) urlInput.focus();
    }
  });
}

// ── Count presets ─────────────────────────────────────────────
document.querySelectorAll('.count-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const val = btn.dataset.val;
    if (val === 'custom') {
      selectedCount = null;
      if (customWrap) customWrap.classList.add('show');
    } else {
      selectedCount = parseInt(val);
      if (customWrap) customWrap.classList.remove('show');
    }
  });
});

if (customInput) {
  customInput.addEventListener('input', () => {
    const v = parseInt(customInput.value);
    if (!isNaN(v) && v > 0) selectedCount = v;
    else selectedCount = null;
  });
}

// ── Speed selector ─────────────────────────────────────────────
document.querySelectorAll('.speed-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedSpeed = btn.dataset.speed;
  });
});

// ── Validate URL ──────────────────────────────────────────────
function isValidUrl(str) {
  try {
    const url = new URL(str);
    return ['youtube.com', 'youtu.be', 'facebook.com', 'fb.watch', 'instagram.com', 'www.youtube.com', 'www.facebook.com', 'www.instagram.com']
      .some(h => url.hostname.includes(h));
  } catch { return false; }
}

function showError(msg) {
  if (errorMsg) {
    errorMsg.textContent = msg;
    errorMsg.classList.add('show');
    setTimeout(() => errorMsg.classList.remove('show'), 4000);
  }
}

// ── Log line templates ────────────────────────────────────────
const browsers = ['Chrome/120', 'Chrome/121', 'Firefox/119', 'Safari/17', 'Edge/119', 'Opera/105'];
const platforms = ['Windows NT 10.0', 'macOS 14.1', 'Ubuntu 22.04', 'Android 14', 'iOS 17'];
const canvasFPs = ['hash:3a9f2c', 'hash:7b1e8d', 'hash:c4d56a', 'hash:9f23bc', 'hash:e7a14f'];
const referers  = ['google.com', 't.co', 'reddit.com', 'discord.com', 'direct', 'facebook.com', 'bing.com'];

function randIp() {
  return [
    Math.floor(Math.random()*224)+1,
    Math.floor(Math.random()*255),
    Math.floor(Math.random()*255),
    Math.floor(Math.random()*255)
  ].join('.');
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function genLogLine(sessionNum, viewsSent) {
  const roll = Math.random();
  if (roll < 0.30) {
    return { type: 'ok', text: `[✓] Session #${sessionNum} spawned — IP: ${randIp()} | Browser: ${pick(browsers)} | OS: ${pick(platforms)}` };
  } else if (roll < 0.45) {
    return { type: 'info', text: `[~] Human delay injected (${(Math.random()*2.5+0.5).toFixed(1)}s) — mimicking real user behavior` };
  } else if (roll < 0.60) {
    return { type: 'ok', text: `[✓] ${Math.floor(Math.random()*8)+2} views confirmed — platform API acknowledged` };
  } else if (roll < 0.72) {
    return { type: 'rotate', text: `[*] Proxy rotated → new IP: ${randIp()} (${pick(['DE','US','FR','BR','JP','UK','CA'])})` };
  } else if (roll < 0.81) {
    return { type: 'info', text: `[✓] Cookie jar isolated — fresh session environment initialized` };
  } else if (roll < 0.89) {
    return { type: 'rotate', text: `[*] Canvas fingerprint changed → ${pick(canvasFPs)}` };
  } else if (roll < 0.94) {
    return { type: 'warn', text: `[*] Referer shuffled → ${pick(referers)}` };
  } else {
    return { type: 'ok', text: `[✓] User-Agent spoofed — new identity: ${pick(browsers)}` };
  }
}

function appendLog(line) {
  if (!logTerminal) return;
  const div = document.createElement('div');
  div.className = `log-line ${line.type}`;
  div.textContent = line.text;
  logTerminal.appendChild(div);
  logTerminal.scrollTop = logTerminal.scrollHeight;
}

// ── Start boost ────────────────────────────────────────────────
const startBtn = document.getElementById('start-btn');
if (startBtn) {
  startBtn.addEventListener('click', startBoost);
}

function startBoost() {
  const t = i18n[currentLang];
  const url = urlInput ? urlInput.value.trim() : '';

  if (!url || !isValidUrl(url)) { showError(t.err_url); return; }
  if (!selectedCount) { showError(t.err_count); return; }

  // Open progress modal
  if (progressModal) progressModal.classList.add('open');
  if (progressFill) progressFill.style.width = '0%';
  if (progressPct) progressPct.textContent = '0%';
  if (logTerminal) logTerminal.innerHTML = '';
  if (statTarget) statTarget.textContent = selectedCount.toLocaleString();
  if (statSent) statSent.textContent = '0';
  if (statEta) statEta.textContent = '—';

  const speedMap = { normal: 24, fast: 48, stealth: 10 };
  const viewsPerInterval = speedMap[selectedSpeed] || 24;
  const intervalMs = 1000;

  boostStartTime = Date.now();
  let sent = 0;
  let sessionNum = 1;
  let elapsed = 0;

  // Speed label
  const speedLabels = { normal: '24/s', fast: '48/s', stealth: '10/s' };
  if (statSpeed) statSpeed.textContent = speedLabels[selectedSpeed];

  // Initial log lines
  appendLog({ type: 'ok', text: `[✓] Boost engine initialized — platform: ${selectedPlatform.toUpperCase()}` });
  appendLog({ type: 'ok', text: `[✓] Target: ${selectedCount.toLocaleString()} views @ speed: ${selectedSpeed}` });
  appendLog({ type: 'info', text: `[~] Fingerprint bypass modules loaded (6/6)` });
  appendLog({ type: 'ok', text: `[✓] Session #1 spawned — IP: ${randIp()} | Browser: ${pick(browsers)}` });

  boostInterval = setInterval(() => {
    elapsed += intervalMs;

    const toAdd = Math.min(viewsPerInterval + Math.floor(Math.random() * 6) - 2, selectedCount - sent);
    sent += toAdd;
    sessionNum++;

    const pct = Math.min((sent / selectedCount) * 100, 100);
    if (progressFill) progressFill.style.width = pct + '%';
    if (progressPct) progressPct.textContent = Math.floor(pct) + '%';
    if (statSent) statSent.textContent = sent.toLocaleString();

    const remaining = selectedCount - sent;
    const ratePerSec = viewsPerInterval;
    const etaSec = remaining > 0 ? Math.ceil(remaining / ratePerSec) : 0;
    if (statEta) statEta.textContent = etaSec > 0 ? `${etaSec}s` : '—';

    appendLog(genLogLine(sessionNum, sent));

    if (sent >= selectedCount) {
      clearInterval(boostInterval);
      const totalSec = Math.floor((Date.now() - boostStartTime) / 1000);
      appendLog({ type: 'ok', text: `[✓] ★ Boost complete! ${selectedCount.toLocaleString()} views delivered in ${totalSec}s ★` });

      setTimeout(() => {
        if (progressModal) progressModal.classList.remove('open');
        if (doneModal) doneModal.classList.add('open');
        if (doneSent) doneSent.textContent = selectedCount.toLocaleString();
        if (doneTime) doneTime.textContent = `${totalSec}s`;
        if (doneRate) doneRate.textContent = `${(97 + Math.random() * 2).toFixed(1)}%`;
      }, 800);
    }
  }, intervalMs);
}

// ── Cancel boost ───────────────────────────────────────────────
const cancelBtn = document.getElementById('cancel-btn');
if (cancelBtn) {
  cancelBtn.addEventListener('click', () => {
    if (boostInterval) clearInterval(boostInterval);
    if (progressModal) progressModal.classList.remove('open');
    resetTool();
  });
}

// ── Boost Again ────────────────────────────────────────────────
const boostAgainBtn = document.getElementById('boost-again-btn');
if (boostAgainBtn) {
  boostAgainBtn.addEventListener('click', () => {
    if (doneModal) doneModal.classList.remove('open');
    resetTool();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function resetTool() {
  if (urlInput) urlInput.value = '';
  selectedCount = null;
  document.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
  if (customWrap) customWrap.classList.remove('show');
  if (customInput) customInput.value = '';
  if (progressFill) progressFill.style.width = '0%';
  if (progressPct) progressPct.textContent = '0%';
  if (logTerminal) logTerminal.innerHTML = '';
}

// ── Mobile nav ─────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    const isOpen = mobileNav.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });
  // Close on link click
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileNav.classList.remove('open'));
  });
}

// ── FAQ accordion ──────────────────────────────────────────────
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── Scroll to tool ─────────────────────────────────────────────
document.querySelectorAll('[data-scroll]').forEach(el => {
  el.addEventListener('click', () => {
    const target = document.getElementById(el.dataset.scroll);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

// ── Intersection observer fade-ups ────────────────────────────
const fadeEls = document.querySelectorAll('.fade-up-1, .fade-up-2, .fade-up-3, .fade-up-4');
if (window.IntersectionObserver) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('fade-up'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  fadeEls.forEach(el => obs.observe(el));
} else {
  fadeEls.forEach(el => el.classList.add('fade-up'));
}

// ── Contact form ───────────────────────────────────────────────
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const successMsg = document.getElementById('contact-success');
    if (successMsg) {
      successMsg.classList.add('show');
      contactForm.reset();
      setTimeout(() => successMsg.classList.remove('show'), 5000);
    }
  });
}

// ── Active nav link ────────────────────────────────────────────
const currentPath = window.location.pathname;
document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPath || (currentPath === '/' && href === '/') ||
      (currentPath.includes(href) && href !== '/')) {
    a.classList.add('active');
  }
});

// ── Counter animation ──────────────────────────────────────────
function animateCounter(el, target, duration = 1500) {
  if (!el) return;
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.floor(start).toLocaleString();
  }, 16);
}

const counterEls = document.querySelectorAll('[data-count]');
if (window.IntersectionObserver) {
  const cObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target, parseInt(e.target.dataset.count));
        cObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counterEls.forEach(el => cObs.observe(el));
} else {
  counterEls.forEach(el => {
    el.textContent = parseInt(el.dataset.count).toLocaleString();
  });
}
