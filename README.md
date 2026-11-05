# Zova Creatives — "Launching Very Soon" Website

A high-end, cinematic coming soon / launch countdown website built with HTML5, CSS3, and modern Vanilla JavaScript for **[zovacreatives.com](https://zovacreatives.com)**.

Modeled after the dark stormy alpine mountain aesthetic with signature glowing purple typography and overlaid white countdown indicators.

---

## ✨ Features & Visual Highlights

- **Aesthetic Typography**:
  - `ZOVA CREATIVES` in violet header tracking with glowing status dot.
  - Bold `LAUNCHING` paired with sleek light `VERY SOON.` headline.
  - Large translucent purple countdown digits (`mix-blend-mode: screen`) with crisp white unit labels (`DAYS`, `HOURS`, `MINUTES`, `SECONDS`) centered directly across each digit.

- **Dynamic Animations**:
  - **Live Countdown Timer**: Real-time second-by-second countdown with pulse/bounce effect when numbers change.
  - **Drifting Fog & Storm Clouds**: Multi-layered CSS atmospheric fog moving at varying speeds across the snowy mountain peaks.
  - **Interactive Particle System**: Canvas-driven starlight/ember dust that drifts upwards and gently reacts to mouse cursor movement.
  - **3D Mouse Parallax**: Subtle depth tilt reacting smoothly to the cursor on desktop.

- **Interactive Capabilities**:
  - **Email Notification Bar**: Subscribe input with validation and animated feedback.
  - **VIP Access Modal**: Dialog for client inquiries, press, and early access.
  - **Social Links**: Sleek glassmorphic icons for Instagram, X, Dribbble, Behance, and LinkedIn.

- **Fully Responsive**: Flawless layout on desktop, laptop, tablet, and mobile screens.

---

## 🚀 Quick Start

1. Simply double-click **`index.html`** to open it directly in any web browser.
2. Or serve it with any local static server:
   ```bash
   npx serve .
   ```

---

## 🛠️ File Structure

```
Zova/
├── index.html           # Semantic HTML5 markup
├── style.css            # Styles, CSS variables, glassmorphism & animations
├── script.js            # Countdown engine, canvas particles & audio synth
├── assets/              # High-resolution mountain wallpapers & textures
│   ├── bg-mountains-clouds.jpg  # Default dramatic alpine mountain
│   ├── bg-1.jpg                 # Dark glacier peaks
│   ├── bg-2.jpg                 # Moody peaks
│   ├── bg-3.jpg                 # Storm blizzard
│   └── bg-4.jpg                 # Mist ridge
└── README.md            # Documentation
```

---

## ⚙️ Customization

### Changing the Countdown Target Date
In `script.js`, edit the `offsetMs` or set a specific UTC target date:
```javascript
// Example: Target an exact launch date
targetTimestamp = new Date('2027-01-01T00:00:00Z').getTime();
```

### Changing the Brand Color Palette
In `style.css`, update the CSS variables in `:root`:
```css
:root {
  --purple-primary: #a855f7;       /* Main brand violet */
  --purple-digits: rgba(168, 85, 247, 0.85); /* Countdown digit color */
}
```

