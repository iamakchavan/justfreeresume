# JustFreeResume

A premium, privacy-first, zero-signup, offline-first resume builder designed with Apple aesthetics. 

Create clean, ATS-friendly resumes in minutes and download them as high-quality vector PDFs. All data stays entirely inside your browser's IndexedDB database.

---

## Key Features

- **Apple Visual Identity**: Crafted utilizing custom Apple style tokens, glassmorphism, responsive forms, and minimalist typography.
- **Offline-First Storage**: Completely replaces LocalStorage with **IndexedDB** for fast, asynchronous, and secure client-side storage of all resume drafts and settings.
- **ATS-Screen Optimized**: Layout schemas are designed to be scanned seamlessly by Applicant Tracking Systems.
- **High-Fidelity PDF Engine**: Utilizes `@react-pdf/renderer` for high-quality, searchable vector PDF exports with proper pagination and zero pixelation.
- **Distinct Navigation (Hash Routing)**: Light hash-based router enabling back/forward history support and distinct address-bar URL states (e.g. `#home`, `#builder`, `#blog/:id`).
- **Complete Mobile Responsiveness**: Stacks split-screen panels on mobile devices with an interactive tab-control switcher to toggle between editing and reviewing previews.
- **Shadcn-Style Dropdowns**: Custom select controls replacing default browser dropdown menus with fluid slide animations and clean visual highlights.
- **Single-Color Favicon**: Minimalist vector tab icon.

---

## Tech Stack

1. **Frontend Core**: React 19 + TypeScript + Vite 5 (Rollup)
2. **Icons**: `lucide-react`
3. **Styling**: Premium Custom CSS Custom Properties (Vanilla CSS)
4. **PDF Generator**: `@react-pdf/renderer`
5. **Storage**: Native Browser IndexedDB

---

## Project Structure

```
├── public/
│   └── favicon.svg       # Single-color minimalist SVG favicon
├── src/
│   ├── components/
│   │   ├── AppleNavbar.tsx      # Navigation header with dark/light mode triggers
│   │   ├── AppleSelect.tsx      # Custom Shadcn-style select dropdowns
│   │   ├── LandingPage.tsx      # Banners, feature cards, and guides list
│   │   ├── ResumeBuilder.tsx    # Split-screen editor and dynamic forms
│   │   └── PdfExport.tsx        # High-fidelity vector PDF page blueprints
│   ├── types/
│   │   └── resume.ts            # TypeScript interface models
│   ├── utils/
│   │   └── indexedDb.ts         # Asynchronous IndexedDB storage engine wrapper
│   ├── App.tsx                  # Main router shell and article database
│   ├── index.css                # Global styles, variables, transitions & printing
│   └── main.tsx                 # Boostrapper entry point
├── package.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites

- **Node.js** (v20+ recommended)
- **npm** (v10+ recommended)

### Installation

1. Install project dependencies:
   ```bash
   npm install
   ```

2. Start the local development server:
   ```bash
   npm run dev
   ```

3. Build the production-ready static bundle:
   ```bash
   npm run build
   ```

4. Preview the production build locally:
   ```bash
   npm run preview
   ```
