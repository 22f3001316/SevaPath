# SevaPath — Clear Steps. Confident Visits.

**Guided Pre-Visit Preparation Companion for Aadhaar Correction Visits**

[![Live Demo](https://shields.io)](https://sevapath-five.vercel.app/)
[![Course](https://shields.io)](#)
[![Privacy](https://shields.io)](#privacy-by-design)

> **Disclaimer:** SevaPath is an independent student project built by **Team 6** (IIT Madras BS in Data Science and Applications — *BSMS4002: Design Thinking for Data-Driven App Development*, Term T3-2026). It is **not** an official UIDAI website or booking portal, and it collects or stores **zero** Aadhaar numbers or personal identification data.

---

## 📌 Overview: Solving *"The One More Trip Problem"*

Citizens visiting Aadhaar Enrolment and Update Centres frequently experience rejected visits and repeated trips due to fragmented document rules, outdated third-party advice, and unclear pre-visit readiness. 

Developed using **Karmic Design Thinking (KDT-EAST)** across 24 real-world citizen interviews and usability sessions, **SevaPath** turns stressful civic errands into calm, structured visits—without asking for any personal data.

---

## ✨ Key Features

- **6-Stage Guided Preparation Flow:** Smooth step-by-step navigation (`Home → Select Service → Requirements → Process Guide → Checklist → Summary`) with persistent progress tracking.
- **8 Supported Aadhaar Services:** Dynamically tailors document rules, validity checks, indicative fees, and action steps based on the selected service.
- **Source-Verified UIDAI Guidance:** Direct links to `uidai.gov.in`, `myAadhaar`, and Helpline `1947`, complete with visible **"Last Verified"** badges and plain-language term explainers.
- **6-Step Visual Process Guide:** Breaks down before-, during-, and after-counter procedures—including *"MUST CHECK"* alerts and suggested questions to ask the operator.
- **Interactive Self-Audit Checklist:** Real-time readiness tracker paired with local-only (`localStorage`) Centre Visit Notes.
- **Portable 1-Page Visit Summary:** Live-synced summary sheet with 1-click **PDF Download**, **Direct Print**, **WhatsApp / Family Share**, **Copy Text**, and offline **`.txt` export**.
- **Inclusive & Multilingual UX:** Supports **English, हिन्दी (Hindi), தமிழ் (Tamil), বাংলা (Bengali), and मराठी (Marathi)** alongside audio read-aloud (`Listen`), font-size controls (`A- / A+`), dark mode, and `44px+` mobile touch targets.

---

## 📸 App Screenshots

> **Note:** Create a `screenshots/` folder in the root of your GitHub repository and upload your captured images using the filenames below (or update the paths accordingly).

### 1. Home & Onboarding (Step 1/6)
![SevaPath Home Screen](screenshots/01-home.png)

### 2. Service Selection & Verified Requirements (Steps 2/6 – 3/6)

| Service Selector | Source-Verified Requirements |
| :---: | :---: |
| ![Select Service](screenshots/02-select-service.png) | ![Requirements](screenshots/03-requirements.png) |

### 3. 6-Step Visual Process Guide (Step 4/6)
![6-Step Process Guide](screenshots/04-process-guide.png)

### 4. Interactive Readiness Checklist & Portable Visit Summary (Steps 5/6 – 6/6)

| Readiness Checklist | 1-Page Visit Summary & Export |
| :---: | :---: |
| ![Readiness Checklist](screenshots/05-checklist.png) | ![Visit Summary](screenshots/06-visit-summary.png) |

### 5. Multilingual & Mobile View
![Multilingual Mobile View](screenshots/07-multilingual-mobile.png)

---

## 🧠 Design Thinking Process (KDT-EAST)

| Phase | Activities | Key Outcomes |
| :--- | :--- | :--- |
| **Empathize (GP1)** | 12 primary field interviews across diverse non-campus citizens; 12 Personas & Before–During–After Customer Journey Maps (CJMs). | Identified peak frustration at counter rejection and confirmed the need for pre-visit readiness rather than another booking portal. |
| **Analyze (GP2)** | Multi-Why (5 Whys) root-cause trees, 12 Conflicts of Interest, HMW framing, and **Ritual Dissent 1 (RD1)**. | Reframed root cause around pre-visit information asymmetry and anchored all guidance to official UIDAI sources. |
| **Solve (GP2)** | Silent brainstorming, dot-voting, 6-screen connected wireframes (`375×812`), and **Ritual Dissent 2 (RD2)**. | Created the linear 6-step workflow with persistent progress indicators and clear independent-project disclaimers. |
| **Test & Iterate (GP3)** | 12 unguided citizen usability tests, 12 revised CJMs, Solve 2 fixes, and follow-up re-testing. | Renamed *"Profile"* tab to *"Summary"*, reset default checklist to `0`, added verified dates, multilingual toggles, and PDF/print export. |

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** Responsive Mobile-First HTML5, CSS3, and Vanilla JavaScript
- **Hosting & CI/CD:** Deployed on [Vercel](https://sevapath-five.vercel.app/) via GitHub (`24f1001940/sevapath`)
- **Privacy-by-Design:** Zero backend database; optional visit notes remain strictly inside the user's browser `localStorage`

---

## 🚀 Getting Started Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd sevapath
   ```

2. **Run locally:**
   Open `index.html` directly in your browser, or start a local static server:
   ```bash
   npx serve .
   ```

---

## 👥 Team 6 — IIT Madras BS Degree

| Name | Roll Number | Role |
| :--- | :--- | :--- |
| **Harsh Kumar** | `22F3001316` | Team Leader |
| **Mohd Saqib** | `24F1001940` | Team Member |
| **Taniya Chouhan** | `23F2003584` | Team Member |
| **Tanmay Malhotra** | `23F1002693` | Team Member |

### Acknowledgments
Special thanks to Course Faculty **Dr. Bala Ramadurai** and **Prof. Prathap Haridoss**, Instructor **Shyam Anand**, Teaching Assistant **Saranya Nayak**, our Ritual Dissent peer teams, and all 24 citizen participants.
