# Samad Shaikh — Cybersecurity Portfolio

Single-page, recruiter-friendly portfolio for a cybersecurity fresher
(VAPT · SOC · Red Team). Built with Vite + React + TypeScript + Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite shows (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Content

Saara content ek hi file me hai: `src/data/profile.ts` — naam, links, about,
skills, tools, lab projects, certificates. Website ka text change karna ho to
sirf wahi file edit karo. Koi fake stats/experience nahi hai, aur Deloitte
Cyber Job Simulation ko simulation hi label kiya gaya hai.

## Structure

- `src/components/` — ek section = ek component (Loader, Navbar, SocialRail,
  Hero, About, Skills, ToolsStrip, Projects, Journey, Contact). Contact me
  interactive `secure_comms` terminal hai — commands sirf `profile.ts` ka text
  print karti hain, input execute nahi hota.
- **Resume button:** Navbar me tabhi dikhta hai jab `public/resume.pdf`
  file maujud ho. Apni PDF wahan daal do, button khud show ho jayega.
- `src/components/react-bits/` — React Bits ke official free TS-Tailwind
  components (GitHub: DavidHDev/react-bits, MIT + Commons Clause licence —
  apni app me use allowed hai, components ko redistribute/sell nahi kar sakte).
  `motion` (DecryptedText) aur `gsap` (AnimatedContent/FadeContent) unhi ki
  dependencies hain.
- MotionSites se sirf layout/motion style inspiration liya gaya hai (free
  design) — koi premium design/code use nahi kiya.

## Deploy to GitHub Pages (repo: SamadShaikh8787.github.io)

Is project ko us repo me daalna hai jiska naam `SamadShaikh8787.github.io` ho,
taaki site `https://samadshaikh8787.github.io/` par serve ho (Vite `base: "/"`).

1. GitHub par repo `SamadShaikh8787.github.io` banao (agar nahi hai to) —
   ye tumhara username-site repo hai.
2. Is folder ka code us repo ki root me push karo (`main` branch par),
   `.github/workflows/pages.yml` ke saath. `node_modules/` aur `dist/`
   push mat karo (`.gitignore` me hain).
3. Repo → **Settings → Pages → Source: GitHub Actions** select karo.
4. `main` par push karte hi `Deploy to GitHub Pages` workflow chalega:
   `npm ci` → `npm run build` → Pages par deploy.
5. Actions tab me green check aane ke baad site live hogi:
   https://samadshaikh8787.github.io/

Note: Agar baad me repo ka naam badal ke project-page banana ho
(`SamadShaikh8787/some-repo`), to `vite.config.ts` me `base` us repo ke
naam par set karna hoga (`'/some-repo/'`).
