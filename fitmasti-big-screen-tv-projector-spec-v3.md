# FitMasti — Dedicated "Play on Big Screen (TV & School Projector)" Page & Auto-Detect Settings Guide Spec

**Target Product:** FitMasti (`https://keertijanm.github.io/fitmasti/`)  
**Architecture Approach:** Option 1 — Dedicated Setup & Launch Page (`play-on-tv.html`) + Device Brand Auto-Detection (Direct Phone Settings Path) + Phone/Laptop AI Tracking + Native Mirroring + Widescreen & Classroom Mode  
**Target Audience:** Indian Households (32"–43"+ Smart TVs) & Schools / Classrooms (Laptop + Projector, Smart Boards, Teacher Phone + Projector)

---

## 1. Product Architecture & Key Design Decisions

### Why Direct Phone Settings Path + Brand Auto-Detection Works Best
1. **Eliminates Quick Panel Confusion:** Many Indian Android users (especially on Samsung Galaxy M/A/F series and customized Android skins) do not see the **Smart View / Cast** icon in their top swipe-down Quick Panel because it is hidden by default.
2. **Consistent Settings Path Per Brand:** Inside the phone's **Settings** app, the menu path is predictable and permanent. By auto-detecting the user's phone brand via `navigator.userAgent` (Samsung, Redmi/Xiaomi/Poco, Realme/Oppo/OnePlus, Vivo/iQOO, Motorola/Stock Android, iPhone/iPad), FitMasti immediately shows the exact Settings navigation path for their specific phone.
3. **Guaranteed Fallback (`Google Home` + Wired HDMI):** For budget devices where OEM screen mirroring is disabled in firmware (some Samsung M/A series models), the page provides a clear 1-tap fallback to **Google Home → Cast my screen**, plus an offline **USB-C to HDMI** option for schools.
4. **Zero TV/Projector Hardware Bottlenecks:** Budget Indian Smart TVs (typically 1.5–2 GB RAM) and older school PCs struggle with browser-based AI pose tracking. Running MediaPipe exclusively on the user's smartphone or teacher's laptop guarantees smooth 30+ FPS tracking while the TV/Projector acts purely as a mirrored display.

---

## 2. Device Brand Auto-Detection Matrix (Phone Settings Paths)

When a user opens `play-on-tv.html` on a mobile device, `tv-setup.js` automatically detects the device brand and highlights their exact **Settings** path:

| Detected Brand (`navigator.userAgent`) | Exact Settings Navigation Path Shown to User |
| :--- | :--- |
| **Samsung** (`samsung`, `sm-`) | **Settings** → **Connected devices** → **Smart View** |
| **Redmi / Xiaomi / Poco** (`xiaomi`, `redmi`, `poco`, `mi `) | **Settings** → **Connection & sharing** → **Cast** |
| **Realme / Oppo / OnePlus** (`realme`, `oppo`, `oneplus`, `cph`, `rmx`) | **Settings** → **Connection & sharing** → **Screencast** |
| **Vivo / iQOO** (`vivo`, `iqoo`) | **Settings** → **Bluetooth & devices** → **Smart Mirroring** |
| **Motorola / Pixel / Stock Android** (`moto`, `pixel`, `nokia`) | **Settings** → **Connected devices** → **Connection preferences** → **Cast** |
| **Other Android Phones** (Fallback) | **Settings** → Search **"Cast"** or **"Smart View"** in the top Settings search bar |
| **iPhone / iPad** (`iphone`, `ipad`, `ipod`) | Swipe down from top-right (Control Center) → **Screen Mirroring** |

### Universal Fallback Note (Shown Below the Settings Path):
* **English:** *"Don't see it in Settings (common on some Samsung M/A series)? Open the **Google Home** app → Tap your TV → Tap **Cast my screen**."*
* **Hinglish:** *"Agar Settings mein na dikhe (jaise kuch Samsung M/A series phone mein), toh **Google Home** app kholein → Apna TV chunein → **Cast my screen** dabaye."*

---

## 3. Three Supported Hardware Setups

### Setup 1: Home TV (Phone Camera + Smart TV)
* **Best For:** Living rooms with 32"–43"+ Android TV, Google TV, Samsung, or LG Smart TVs.
* **User Flow:**
  1. Connect phone and Smart TV to the same Wi-Fi.
  2. Follow the auto-detected **Phone Settings** path (e.g., `Settings → Connected devices → Smart View` on Samsung) and select the TV.
  3. Prop the phone against a water bottle or books at waist-to-chest height (6–7 ft away) facing the play area.
  4. Tap **Activate Big Screen Mode & Open Games**.

### Setup 2: School Setup A (Laptop + Classroom Projector / Smart Board)
* **Best For:** Classrooms where the teacher has a laptop with a working webcam connected to a projector or interactive smart board.
* **User Flow:**
  1. Connect the laptop to the projector/smart board via **HDMI / VGA cable**.
  2. Press **`Windows Key + P`** (or `Cmd + F1` on Mac) and select **Duplicate / Mirror**.
  3. Place the open laptop on the front desk/podium facing the students and tilt the lid so the webcam sees the front row.
  4. Tick **Classroom Group Mode** and click **Activate Big Screen Mode & Open Games**.

### Setup 3: School Setup B (Teacher's Phone Camera + Classroom Projector / Smart Board)
* **Best For:** Schools where classroom desktop/laptop PCs do **not** have a webcam, or where a wireless projector / Android Smart Board is mounted on the wall/ceiling.
* **User Flow:**
  1. **Wireless Smart Board / Wi-Fi Projector:** Open the auto-detected **Phone Settings** path (e.g., `Settings → Connected devices → Smart View`) and select the classroom Smart Board or wireless projector.
  2. **Wired Projector (No Wi-Fi):** Connect the teacher's phone to the projector's HDMI cable using a **USB-C to HDMI adapter** (works 100% offline).
  3. Place the phone on the front desk facing the class so the phone camera tracks students while the projector displays the game.
  4. Tick **Classroom Group Mode** and tap **Activate Big Screen Mode & Open Games**.

---

## 4. Feature Requirements & Acceptance Criteria

| ID | Feature | Requirement | Acceptance Criteria |
|---|---|---|---|
| **FR-1** | **Home Page Navigation Button** | Add `📺 Play on TV / Projector` button on `index.html` header and in the Parents/Schools section. | Clicking navigates cleanly to `play-on-tv.html` while preserving active `English` / `Hinglish` language state. |
| **FR-2** | **Short Setup Video Player** | Embed a lightweight, mobile-friendly `<video>` tutorial (MP4/WebM, `< 2.5 MB`) at the top of `play-on-tv.html`. | Loads fast on Indian 4G networks (`preload="metadata"`), includes poster thumbnail and play/pause controls. |
| **FR-3** | **Brand Auto-Detection & Settings Guide** | Automatically detect phone brand (`Samsung`, `Redmi/Poco`, `Realme/Oppo/OnePlus`, `Vivo/iQOO`, `iOS`, `Generic Android`) and display the exact **Settings** path. | Opening `play-on-tv.html` on a Samsung device displays `Samsung Detected: Settings → Connected devices → Smart View`; also includes a manual brand dropdown in case user checks for another phone. |
| **FR-4** | **3-Tab Hardware Selector** | Interactive switcher for **Home TV (Phone)**, **School: Laptop + Projector**, and **School: Phone + Projector (Setup B)**. | Auto-selects `Home TV (Phone)` on mobile devices and `School: Laptop + Projector` on desktop browsers by default. |
| **FR-5** | **Bilingual Copy (EN + Hinglish)** | Full English and Hinglish instructions for all brand Settings paths, hardware setups, and tips. | Switching FitMasti's language toggle updates the entire setup page and game HUD immediately. |
| **FR-6** | **Widescreen & Classroom CSS** | `.tv-mode` and `.classroom-mode` styles enlarge score, timer, and coach prompts for 6–20 ft viewing distance and dock camera feed to bottom-right PiP. | Game HUD fonts scale to `>= 2.5rem` (TV) and `>= 3.2rem` (Classroom); camera preview stays docked in bottom-right corner with a `Hide Cam` toggle. |
| **FR-7** | **Screen Wake Lock & Classroom Pose Filter** | Keep device screen awake (`WakeLock`) and filter MediaPipe landmarks to lock onto the front-center student in `Classroom Group Mode`. | Phone/laptop does not auto-lock mid-game; 20–40 students in background rows do not cause skeleton jitter on the active player. |
| **FR-8** | **Offline Classroom PWA Ready** | Cache `play-on-tv.html`, `tv-setup.css`, `tv-setup.js`, and `tv-runtime.js` in the Service Worker. | Once loaded on staff-room Wi-Fi, teachers can open the Big Screen Setup page and play games completely offline in classrooms. |

---

## 5. Technical Implementation (Drop-In Code)

### 5.1 Home Page Entry Point (`index.html`)
Add this navigation button to the top bar of `index.html`:

```html
<a href="play-on-tv.html" class="fm-tv-nav-btn" aria-label="Play on TV or Projector">
  📺 <span data-i18n="nav_tv_projector">Play on TV / Projector</span>
</a>
```

---

### 5.2 Dedicated Setup & Launch Page (`play-on-tv.html`)
Create `play-on-tv.html` in the root directory (`keertijanm.github.io/fitmasti/play-on-tv.html`).

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Play FitMasti on TV & School Projector — Setup Guide</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@500;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="tv-setup.css" />
</head>
<body>
  <header class="tv-page-header">
    <a href="index.html" class="fm-back-btn">← <span data-i18n="back_home">Back to Games</span></a>
    <div class="fm-lang-switch">
      <button id="btn-lang-en" class="lang-pill active">English</button>
      <button id="btn-lang-hi" class="lang-pill">Hinglish</button>
    </div>
  </header>

  <main class="tv-page-container">
    <!-- Hero Section -->
    <section class="tv-hero">
      <span class="tv-pill-badge">📺 Home TV & 🏫 School Projector</span>
      <h1 data-i18n="hero_title">Play FitMasti on a Big Screen</h1>
      <p data-i18n="hero_sub">
        Use your phone or laptop camera to track moves while your TV or classroom projector shows the game!
      </p>
    </section>

    <!-- Short Setup Video Section -->
    <section class="tv-video-card">
      <div class="tv-video-wrapper">
        <video
          id="setup-demo-video"
          controls
          playsinline
          preload="metadata"
          poster="icons/tv-setup-poster.png"
        >
          <source src="videos/fitmasti-tv-projector-setup.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      <p class="tv-video-caption" data-i18n="video_caption">
        🎬 Watch (25 sec): How to connect your phone or laptop to a TV or classroom projector.
      </p>
    </section>

    <!-- 3-Option Hardware Selector -->
    <section class="tv-setup-selector">
      <h2 data-i18n="choose_setup">1. Choose Your Screen Setup</h2>
      <div class="setup-tabs" role="tablist">
        <button class="setup-tab active" data-setup="home-tv" role="tab">
          📺 <span data-i18n="tab_home_tv">Home TV (Phone)</span>
        </button>
        <button class="setup-tab" data-setup="school-laptop" role="tab">
          💻 <span data-i18n="tab_school_laptop">School: Laptop + Projector</span>
        </button>
        <button class="setup-tab" data-setup="school-phone" role="tab">
          📱 <span data-i18n="tab_school_phone">School: Phone + Projector</span>
        </button>
      </div>

      <!-- Dynamic Guide Card -->
      <div class="setup-guide-box">
        <div class="setup-diagram-banner" id="setup-diagram-text">
          📱 Phone Camera ➔ ⚙️ Phone Settings Cast ➔ 📺 Smart TV
        </div>

        <!-- Auto-Detected Phone Brand Settings Highlight Box (Visible for Phone Setups) -->
        <div id="brand-settings-card" class="brand-settings-card">
          <div class="brand-header-row">
            <span id="detected-brand-badge" class="detected-brand-badge">📱 Samsung Detected</span>
            <select id="manual-brand-select" class="manual-brand-select" aria-label="Change phone brand">
              <option value="samsung">Samsung</option>
              <option value="xiaomi">Redmi / Xiaomi / Poco</option>
              <option value="oppo_realme">Realme / Oppo / OnePlus</option>
              <option value="vivo">Vivo / iQOO</option>
              <option value="stock_android">Motorola / Pixel / Other Android</option>
              <option value="ios">iPhone / iPad</option>
            </select>
          </div>
          <div id="brand-settings-path" class="brand-settings-path">
            Settings → Connected devices → Smart View
          </div>
          <p id="brand-fallback-note" class="brand-fallback-note"></p>
        </div>

        <ol id="setup-steps-list" class="setup-steps-list">
          <!-- Populated dynamically by tv-setup.js -->
        </ol>

        <div id="setup-pro-tip" class="setup-pro-tip">
          <!-- Populated dynamically by tv-setup.js -->
        </div>
      </div>
    </section>

    <!-- Launch Action Section -->
    <section class="tv-launch-section">
      <h2 data-i18n="ready_launch">2. Ready? Start Big Screen Mode</h2>
      <label class="classroom-checkbox">
        <input type="checkbox" id="chk-classroom-mode" />
        <span data-i18n="classroom_toggle">
          🏫 Classroom Group Mode (Extra-large back-row text & front-student camera focus)
        </span>
      </label>

      <button id="btn-launch-big-screen" class="fm-launch-btn">
        🚀 <span data-i18n="launch_btn">Activate Big Screen Mode & Open Games</span>
      </button>
    </section>
  </main>

  <script src="tv-setup.js"></script>
</body>
</html>
```

---

### 5.3 Dedicated Page Styles (`tv-setup.css`)

```css
/* =========================================================
   DEDICATED SETUP PAGE STYLES (tv-setup.css)
   ========================================================= */
body {
  margin: 0;
  font-family: 'Nunito', sans-serif;
  background: #f8fafc;
  color: #1e293b;
}

.tv-page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.fm-back-btn {
  text-decoration: none;
  color: #0f172a;
  font-weight: 800;
  font-size: 1rem;
  background: #f1f5f9;
  padding: 8px 14px;
  border-radius: 999px;
}

.fm-lang-switch {
  display: flex;
  gap: 6px;
}

.lang-pill {
  border: 2px solid #e2e8f0;
  background: #ffffff;
  padding: 6px 12px;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
}
.lang-pill.active {
  background: #ff6b35;
  border-color: #ff6b35;
  color: #ffffff;
}

.tv-page-container {
  max-width: 760px;
  margin: 0 auto;
  padding: 24px 16px 60px;
}

.tv-hero {
  text-align: center;
  margin-bottom: 24px;
}
.tv-pill-badge {
  display: inline-block;
  background: #fff3ed;
  color: #d94e1f;
  font-weight: 800;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.9rem;
  margin-bottom: 10px;
}
.tv-hero h1 {
  font-family: 'Baloo 2', sans-serif;
  font-size: 2.1rem;
  margin: 0 0 8px;
  line-height: 1.15;
}
.tv-hero p {
  color: #475569;
  font-size: 1.05rem;
  margin: 0;
}

/* Video Card */
.tv-video-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 14px;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06);
  margin-bottom: 28px;
}
.tv-video-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #0f172a;
  border-radius: 14px;
  overflow: hidden;
}
.tv-video-wrapper video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.tv-video-caption {
  margin: 10px 4px 2px;
  font-size: 0.92rem;
  font-weight: 700;
  color: #334155;
  text-align: center;
}

/* Setup Tabs */
.tv-setup-selector h2,
.tv-launch-section h2 {
  font-family: 'Baloo 2', sans-serif;
  font-size: 1.45rem;
  margin: 0 0 12px;
}
.setup-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 14px;
}
@media (max-width: 600px) {
  .setup-tabs {
    grid-template-columns: 1fr;
  }
}
.setup-tab {
  padding: 12px 10px;
  border-radius: 14px;
  border: 2px solid #cbd5e1;
  background: #ffffff;
  font-family: 'Nunito', sans-serif;
  font-weight: 800;
  font-size: 0.95rem;
  cursor: pointer;
  text-align: center;
}
.setup-tab.active {
  border-color: #ff6b35;
  background: #fff3ed;
  color: #c84b1d;
}

/* Guide Card */
.setup-guide-box {
  background: #ffffff;
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06);
  margin-bottom: 28px;
}
.setup-diagram-banner {
  background: #eff6ff;
  color: #1d4ed8;
  font-weight: 800;
  text-align: center;
  padding: 10px;
  border-radius: 12px;
  margin-bottom: 16px;
  font-size: 1rem;
}

/* Brand Auto-Detect Settings Card */
.brand-settings-card {
  background: #fffbeb;
  border: 2px solid #fde68a;
  border-radius: 14px;
  padding: 14px 16px;
  margin-bottom: 18px;
}
.brand-settings-card.hidden {
  display: none;
}
.brand-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  flex-wrap: wrap;
}
.detected-brand-badge {
  font-weight: 800;
  font-size: 0.88rem;
  color: #92400e;
}
.manual-brand-select {
  border: 1px solid #f59e0b;
  background: #ffffff;
  border-radius: 8px;
  padding: 4px 8px;
  font-family: 'Nunito', sans-serif;
  font-weight: 700;
  font-size: 0.85rem;
  color: #1e293b;
}
.brand-settings-path {
  background: #ffffff;
  border: 1px solid #fcd34d;
  border-radius: 10px;
  padding: 10px 12px;
  font-weight: 800;
  font-size: 1.05rem;
  color: #0f172a;
  margin-bottom: 8px;
}
.brand-fallback-note {
  margin: 0;
  font-size: 0.86rem;
  color: #78350f;
  line-height: 1.4;
}

.setup-steps-list {
  padding-left: 22px;
  margin: 0 0 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 1.02rem;
  line-height: 1.5;
}
.setup-pro-tip {
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #166534;
  padding: 12px 14px;
  border-radius: 12px;
  font-size: 0.94rem;
  line-height: 1.45;
}

/* Launch Box */
.tv-launch-section {
  background: #ffffff;
  border-radius: 20px;
  padding: 22px;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.06);
  text-align: center;
}
.classroom-checkbox {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: #f8fafc;
  padding: 12px;
  border-radius: 12px;
  margin-bottom: 18px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
}
.classroom-checkbox input {
  width: 20px;
  height: 20px;
  accent-color: #ff6b35;
}
.fm-launch-btn {
  width: 100%;
  background: #16a34a;
  color: #ffffff;
  border: none;
  border-radius: 16px;
  padding: 16px 24px;
  font-family: 'Baloo 2', sans-serif;
  font-size: 1.3rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 5px 0 #15803d;
  transition: transform 0.1s ease;
}
.fm-launch-btn:active {
  transform: translateY(3px);
  box-shadow: 0 2px 0 #15803d;
}
```

#### Append to Main App Stylesheet (`style.css`) for `.tv-mode` & `.classroom-mode`:

```css
/* =========================================================
   BIG SCREEN & CLASSROOM WIDESCREEN OVERRIDES (style.css)
   ========================================================= */
.fm-tv-nav-btn {
  background: #ff6b35;
  color: #ffffff !important;
  text-decoration: none;
  border-radius: 999px;
  padding: 8px 14px;
  font-family: 'Baloo 2', 'Nunito', sans-serif;
  font-weight: 700;
  font-size: 0.95rem;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  box-shadow: 0 3px 0 #c84b1d;
}

/* Living Room TV Distance (6–8 ft) */
body.tv-mode .game-score,
body.tv-mode [data-hud="score"] {
  font-size: 3rem !important;
  font-weight: 900;
}
body.tv-mode .game-timer,
body.tv-mode [data-hud="timer"] {
  font-size: 2.5rem !important;
}
body.tv-mode .coach-prompt,
body.tv-mode .game-instruction-banner {
  font-size: 2rem !important;
  padding: 16px 28px !important;
}

/* Classroom Back-Row Distance (12–20 ft) */
body.classroom-mode .game-score,
body.classroom-mode [data-hud="score"] {
  font-size: 3.8rem !important;
}
body.classroom-mode .coach-prompt,
body.classroom-mode .game-instruction-banner {
  font-size: 2.6rem !important;
  font-weight: 900 !important;
  border: 4px solid #ff6b35 !important;
}

/* Dock Webcam Preview into Bottom-Right PiP Corner */
body.tv-mode video#webcam,
body.tv-mode .camera-preview-container {
  position: fixed !important;
  bottom: 18px !important;
  right: 18px !important;
  width: 200px !important;
  height: 150px !important;
  border-radius: 16px !important;
  border: 4px solid #ffffff !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35) !important;
  z-index: 900 !important;
  object-fit: cover;
}
body.tv-mode.hide-cam-pip video#webcam,
body.tv-mode.hide-cam-pip .camera-preview-container {
  opacity: 0 !important;
  pointer-events: none !important;
}
```

---

### 5.4 Setup Page Script with Device Brand Auto-Detection (`tv-setup.js`)

```javascript
(function () {
  const TV_MODE_KEY = 'fitmasti_tv_mode';
  const CLASSROOM_MODE_KEY = 'fitmasti_classroom_mode';
  const LANG_KEY = 'fitmasti_lang';

  const BRAND_GUIDES = {
    samsung: {
      label: 'Samsung',
      path: 'Settings → Connected devices → Smart View',
      featureName: 'Smart View'
    },
    xiaomi: {
      label: 'Redmi / Xiaomi / Poco',
      path: 'Settings → Connection & sharing → Cast',
      featureName: 'Cast'
    },
    oppo_realme: {
      label: 'Realme / Oppo / OnePlus',
      path: 'Settings → Connection & sharing → Screencast',
      featureName: 'Screencast'
    },
    vivo: {
      label: 'Vivo / iQOO',
      path: 'Settings → Bluetooth & devices → Smart Mirroring',
      featureName: 'Smart Mirroring'
    },
    stock_android: {
      label: 'Android Phone',
      path: 'Settings → Connected devices → Connection preferences → Cast (or search "Cast" in Settings)',
      featureName: 'Cast'
    },
    ios: {
      label: 'iPhone / iPad',
      path: 'Swipe down from top-right corner (Control Center) → Screen Mirroring',
      featureName: 'Screen Mirroring'
    }
  };

  function detectPhoneBrand() {
    const ua = (navigator.userAgent || '').toLowerCase();
    if (/iphone|ipad|ipod/.test(ua)) return 'ios';
    if (/samsung|sm-/.test(ua)) return 'samsung';
    if (/xiaomi|redmi|poco|mi /.test(ua)) return 'xiaomi';
    if (/realme|oppo|oneplus|cph|rmx/.test(ua)) return 'oppo_realme';
    if (/vivo|iqoo/.test(ua)) return 'vivo';
    return 'stock_android';
  }

  const CONTENT = {
    en: {
      back_home: 'Back to Games',
      hero_title: 'Play FitMasti on a Big Screen',
      hero_sub: 'Use your phone or laptop camera to track moves while your TV or classroom projector shows the game!',
      video_caption: '🎬 Watch (25 sec): How to connect your phone or laptop to a TV or classroom projector.',
      choose_setup: '1. Choose Your Screen Setup',
      tab_home_tv: 'Home TV (Phone)',
      tab_school_laptop: 'School: Laptop + Projector',
      tab_school_phone: 'School: Phone + Projector',
      ready_launch: '2. Ready? Start Big Screen Mode',
      classroom_toggle: '🏫 Classroom Group Mode (Extra-large back-row text & front-student camera focus)',
      launch_btn: 'Activate Big Screen Mode & Open Games',
      detected_prefix: '📱 Your Phone Settings Path:',
      fallback_note:
        'Don’t see it in Settings (common on some Samsung M/A series)? Open the <strong>Google Home</strong> app → Tap your TV → Tap <strong>Cast my screen</strong>.',
      setups: {
        'home-tv': {
          diagram: '📱 Phone Camera  ➔  ⚙️ Phone Settings  ➔  📺 Smart TV',
          getSteps: (brand) => [
            'Connect your phone and Smart TV to the <strong>same Wi-Fi</strong>.',
            `Open your phone’s <strong>${brand.path}</strong> and select your TV from the list.`,
            'Prop your phone against a water bottle or books at waist-to-chest height (6–7 ft away) facing you.',
            'Tap <strong>Activate Big Screen Mode & Open Games</strong> below!'
          ],
          tip: '💡 <strong>Why Settings?</strong> Even if the Cast/Smart View icon is hidden from your phone’s top swipe menu, it is always accessible inside your phone’s Settings.'
        },
        'school-laptop': {
          diagram: '💻 Laptop Webcam  ➔  🔌 HDMI / VGA Cable  ➔  📽️ Classroom Projector',
          getSteps: () => [
            'Connect your school laptop to the classroom projector or Smart Board using an <strong>HDMI or VGA cable</strong>.',
            'Press <strong>Windows Key + P</strong> (Mac: <strong>Cmd + F1</strong>) and choose <strong>Duplicate / Mirror</strong>.',
            'Place the open laptop on the front desk facing the students and tilt the lid so the webcam sees the front row.',
            'Tick <strong>Classroom Group Mode</strong> below and click <strong>Activate Big Screen Mode</strong>.'
          ],
          tip: '💡 <strong>Teacher Tip:</strong> Once FitMasti loads on staff-room Wi-Fi, it works offline in classrooms without internet!'
        },
        'school-phone': {
          diagram: '📱 Teacher Phone Camera  ➔  ⚙️ Settings / HDMI Adapter  ➔  📽️ Projector / Smart Board',
          getSteps: (brand) => [
            `<strong>For Wireless Smart Board / Wi-Fi Projector:</strong> Open your phone’s <strong>${brand.path}</strong> and select the classroom screen.`,
            '<strong>For Wired Projector (No Wi-Fi):</strong> Plug a <strong>USB-C to HDMI adapter</strong> from your phone into the projector cable.',
            'Place your phone on the front desk facing the class so the phone camera tracks students while the projector displays the game.',
            'Tick <strong>Classroom Group Mode</strong> below and tap <strong>Activate Big Screen Mode</strong>.'
          ],
          tip: '💡 <strong>Best for PCs Without Webcams:</strong> Uses your smartphone’s high-quality camera even if the school desktop/laptop has no camera.'
        }
      }
    },
    hinglish: {
      back_home: 'Games par Wapas Jayein',
      hero_title: 'FitMasti ko Badi Screen par Khelein',
      hero_sub: 'Phone ya laptop ka camera moves dekhega aur TV ya school projector par bada game chalega!',
      video_caption: '🎬 Dekhein (25 sec): Phone ya laptop ko TV ya classroom projector se kaise jodein.',
      choose_setup: '1. Apna Screen Setup Chunein',
      tab_home_tv: 'Home TV (Phone se)',
      tab_school_laptop: 'School: Laptop + Projector',
      tab_school_phone: 'School: Phone + Projector',
      ready_launch: '2. Taiyar? Big Screen Mode Chalu Karein',
      classroom_toggle: '🏫 Classroom Group Mode (Peeche baithne wale bachon ke liye bade akshar & front-student focus)',
      launch_btn: 'Big Screen Mode Chalu Karein & Games Kholein',
      detected_prefix: '📱 Aapke Phone ki Settings ka Raasta:',
      fallback_note:
        'Agar Settings mein na dikhe (jaise kuch Samsung M/A series phone mein), toh <strong>Google Home</strong> app kholein → Apna TV chunein → <strong>Cast my screen</strong> dabaye.',
      setups: {
        'home-tv': {
          diagram: '📱 Phone Camera  ➔  ⚙️ Phone Settings  ➔  📺 Smart TV',
          getSteps: (brand) => [
            'Apne phone aur Smart TV ko <strong>ek hi Wi-Fi</strong> se connect karein.',
            `Apne phone mein <strong>${brand.path}</strong> kholein aur list mein apna TV chunein.`,
            'Phone ko paani ki bottle ya kitaab ke sahare kamar-se-seene ki unchai par (6–7 feet door) apne saamne tikayein.',
            'Neeche <strong>Big Screen Mode Chalu Karein</strong> dabaye aur game shuru karein!'
          ],
          tip: '💡 <strong>Settings kyun best hai?</strong> Kai baar upar ke swipe panel mein Smart View/Cast button chhupa hota hai, isliye seedha Settings se kholna sabse aasaan aur pakka tareeka hai.'
        },
        'school-laptop': {
          diagram: '💻 Laptop Webcam  ➔  🔌 HDMI / VGA Cable  ➔  📽️ Classroom Projector',
          getSteps: () => [
            'School laptop ko projector ya Smart Board se <strong>HDMI ya VGA cable</strong> se jodein.',
            'Keyboard par <strong>Windows Key + P</strong> dabaye aur <strong>Duplicate / Mirror</strong> chunein.',
            'Khule hue laptop ko aage ki table par bachon ki taraf karke rakhein taaki webcam front row ko dekh sake.',
            'Neeche <strong>Classroom Group Mode</strong> tick karein aur <strong>Big Screen Mode</strong> chalu karein.'
          ],
          tip: '💡 <strong>Teachers ke liye Tip:</strong> Ek baar staff room Wi-Fi par load karne ke baad FitMasti bina internet ke bhi classroom mein chalta hai!'
        },
        'school-phone': {
          diagram: '📱 Teacher Phone Camera  ➔  ⚙️ Settings / HDMI Adapter  ➔  📽️ Projector / Smart Board',
          getSteps: (brand) => [
            `<strong>Smart Board / Wi-Fi Projector ke liye:</strong> Apne phone mein <strong>${brand.path}</strong> kholein aur classroom screen chunein.`,
            '<strong>Purane Wired Projector (bina Wi-Fi) ke liye:</strong> Phone mein <strong>USB-C to HDMI adapter</strong> lagakar projector cable se jodein.',
            'Phone ko aage ki desk par class ki taraf karke tikayein—phone camera moves dekhega aur projector par game chalega.',
            'Neeche <strong>Classroom Group Mode</strong> tick karein aur <strong>Big Screen Mode</strong> dabaye.'
          ],
          tip: '💡 <strong>Bina Webcam wale School PCs ke liye Best:</strong> Agar school computer mein camera nahi hai, toh teacher ka phone camera aur projector milkar best kaam karte hain.'
        }
      }
    }
  };

  let currentLang = localStorage.getItem(LANG_KEY) === 'hinglish' ? 'hinglish' : 'en';
  let currentSetup = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'home-tv' : 'school-laptop';
  let currentBrand = detectPhoneBrand();

  function render() {
    const dict = CONTENT[currentLang];
    const brandObj = BRAND_GUIDES[currentBrand] || BRAND_GUIDES.stock_android;

    document.getElementById('btn-lang-en').classList.toggle('active', currentLang === 'en');
    document.getElementById('btn-lang-hi').classList.toggle('active', currentLang === 'hinglish');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('.setup-tab').forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.setup === currentSetup);
    });

    // Show/hide Phone Brand Settings Card depending on whether setup uses a phone
    const brandCard = document.getElementById('brand-settings-card');
    if (brandCard) {
      const usesPhone = currentSetup === 'home-tv' || currentSetup === 'school-phone';
      brandCard.classList.toggle('hidden', !usesPhone);
      document.getElementById('detected-brand-badge').textContent = `${dict.detected_prefix} (${brandObj.label})`;
      document.getElementById('manual-brand-select').value = currentBrand;
      document.getElementById('brand-settings-path').textContent = brandObj.path;
      document.getElementById('brand-fallback-note').innerHTML = dict.fallback_note;
    }

    const setupData = dict.setups[currentSetup];
    document.getElementById('setup-diagram-text').textContent = setupData.diagram;
    document.getElementById('setup-steps-list').innerHTML = setupData
      .getSteps(brandObj)
      .map((s) => `<li>${s}</li>`)
      .join('');
    document.getElementById('setup-pro-tip').innerHTML = setupData.tip;

    // Auto-check Classroom Mode when either School tab is picked
    const chkClassroom = document.getElementById('chk-classroom-mode');
    if (chkClassroom) {
      chkClassroom.checked = currentSetup.startsWith('school-');
    }
  }

  document.getElementById('btn-lang-en').addEventListener('click', () => {
    currentLang = 'en';
    localStorage.setItem(LANG_KEY, 'en');
    render();
  });

  document.getElementById('btn-lang-hi').addEventListener('click', () => {
    currentLang = 'hinglish';
    localStorage.setItem(LANG_KEY, 'hinglish');
    render();
  });

  document.getElementById('manual-brand-select').addEventListener('change', (e) => {
    currentBrand = e.target.value;
    render();
  });

  document.querySelectorAll('.setup-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentSetup = tab.dataset.setup;
      render();
    });
  });

  document.getElementById('btn-launch-big-screen').addEventListener('click', () => {
    localStorage.setItem(TV_MODE_KEY, '1');
    const isClassroom = document.getElementById('chk-classroom-mode')?.checked;
    if (isClassroom) {
      localStorage.setItem(CLASSROOM_MODE_KEY, '1');
    } else {
      localStorage.removeItem(CLASSROOM_MODE_KEY);
    }
    window.location.href = 'index.html?tv=1';
  });

  render();
})();
```

---

### 5.5 Main App Runtime & Classroom Front-Student Filter (`tv-runtime.js`)
Include `tv-runtime.js` in `index.html` to apply `.tv-mode`, keep the phone/laptop screen awake, render the floating control pill, and filter multi-person poses in classrooms.

```javascript
(function () {
  const TV_MODE_KEY = 'fitmasti_tv_mode';
  const CLASSROOM_MODE_KEY = 'fitmasti_classroom_mode';
  let wakeLock = null;

  function isTVActive() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tv') === '1') {
      localStorage.setItem(TV_MODE_KEY, '1');
      return true;
    }
    return localStorage.getItem(TV_MODE_KEY) === '1';
  }

  function isClassroomActive() {
    return localStorage.getItem(CLASSROOM_MODE_KEY) === '1';
  }

  async function keepScreenAwake() {
    try {
      if ('wakeLock' in navigator) {
        wakeLock = await navigator.wakeLock.request('screen');
      }
    } catch (e) {}
  }

  // Classroom Multi-Person Filter:
  // Picks the front-center student (largest torso bounding area near center)
  // so 20-40 kids in background rows do not cause skeleton jitter.
  window.FitMastiClassroom = {
    isEnabled: isClassroomActive,
    selectPrimaryPose: function (posesArray) {
      if (!posesArray || posesArray.length === 0) return null;
      if (posesArray.length === 1 || !isClassroomActive()) return posesArray[0];

      let bestPose = posesArray[0];
      let bestScore = -1;

      for (const landmarks of posesArray) {
        const ls = landmarks[11];
        const rs = landmarks[12];
        const lh = landmarks[23];
        const rh = landmarks[24];
        if (!ls || !rs || !lh || !rh) continue;

        const shoulderWidth = Math.abs(ls.x - rs.x);
        const torsoHeight = Math.abs(((ls.y + rs.y) / 2) - ((lh.y + rh.y) / 2));
        const torsoArea = shoulderWidth * torsoHeight;

        const centerX = (ls.x + rs.x) / 2;
        const centerPenalty = 1 - Math.min(0.4, Math.abs(0.5 - centerX));
        const score = torsoArea * centerPenalty;

        if (score > bestScore) {
          bestScore = score;
          bestPose = landmarks;
        }
      }
      return bestPose;
    }
  };

  function mountTVControlBar() {
    if (document.getElementById('fm-tv-control-bar')) return;

    const bar = document.createElement('div');
    bar.id = 'fm-tv-control-bar';
    bar.style.cssText =
      'position:fixed;top:10px;left:50%;transform:translateX(-50%);background:rgba(15,23,42,0.88);color:#fff;padding:6px 14px;border-radius:999px;display:flex;align-items:center;gap:10px;font-size:0.82rem;font-weight:700;z-index:9999;';

    bar.innerHTML = `
      <span>${isClassroomActive() ? '🏫 Classroom Big Screen' : '📺 TV Mode'}</span>
      <button id="fm-pip-toggle-btn" style="background:#334155;color:#fff;border:none;border-radius:999px;padding:4px 10px;font-weight:700;cursor:pointer;">Hide Cam</button>
      <a href="play-on-tv.html" style="color:#93c5fd;text-decoration:none;">Setup Guide</a>
      <button id="fm-exit-tv-btn" style="background:#dc2626;color:#fff;border:none;border-radius:999px;padding:4px 10px;font-weight:700;cursor:pointer;">Exit</button>
    `;
    document.body.appendChild(bar);

    document.getElementById('fm-pip-toggle-btn').addEventListener('click', (e) => {
      const isHidden = document.body.classList.toggle('hide-cam-pip');
      e.target.textContent = isHidden ? 'Show Cam' : 'Hide Cam';
    });

    document.getElementById('fm-exit-tv-btn').addEventListener('click', () => {
      localStorage.removeItem(TV_MODE_KEY);
      localStorage.removeItem(CLASSROOM_MODE_KEY);
      document.body.classList.remove('tv-mode', 'classroom-mode', 'hide-cam-pip');
      bar.remove();
      if (wakeLock) wakeLock.release().catch(() => {});
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (isTVActive()) {
      document.body.classList.add('tv-mode');
      if (isClassroomActive()) {
        document.body.classList.add('classroom-mode');
      }
      keepScreenAwake();
      mountTVControlBar();
    }
  });
})();
```

---

## 6. Short Setup Video & QA Checklist

1. **Setup Video (`videos/fitmasti-tv-projector-setup.mp4`):** Record a 20–25 sec video (`720p`, `< 2.5 MB`) showing:
   - Opening **Phone Settings → Smart View / Cast** to mirror onto a Home TV.
   - Connecting a **Laptop via HDMI (`Win + P`)** to a Classroom Projector.
   - Mirroring a **Teacher's Phone** to a Classroom Smart Board / Projector.
2. **Brand Detection QA:** Test `play-on-tv.html` on Samsung (`Settings → Connected devices → Smart View`), Redmi/Poco (`Settings → Connection & sharing → Cast`), Realme/Oppo (`Settings → Connection & sharing → Screencast`), Vivo (`Settings → Bluetooth & devices → Smart Mirroring`), and iPhone (`Control Center → Screen Mirroring`).
3. **Offline PWA Cache:** Add `play-on-tv.html`, `tv-setup.css`, `tv-setup.js`, and `tv-runtime.js` to `sw.js` precache so schools can run offline in classrooms.
