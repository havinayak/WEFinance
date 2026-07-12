# 🪙 WEFinance-AI

> **Your Smart AI-Driven Insurance Advisor and Personal Finance Productivity Suite.**

![WEFinance-AI Dashboard](assets/wefinance_dashboard.png)

WEFinance-AI is a modern web application designed to simplify personal insurance planning. Using an intelligent weighted-scoring algorithm, WEFinance-AI evaluates user demographics, income, budgets, health profiles, and family dynamics to suggest the most optimal insurance plans. It also features a fully integrated productivity suite featuring task tracking, Pomodoro focus blocks, and premium payment reminders.

---

## 📋 Table of Contents
1. [Core Benefits](#-core-benefits)
2. [Key Features](#-key-features)
3. [Tech Stack](#-tech-stack)
4. [Installation & Setup](#-installation--setup)
    - [Prerequisites](#prerequisites)
    - [Backend Configuration](#1-backend-configuration)
    - [Frontend Configuration](#2-frontend-configuration)
5. [How to Use](#-how-to-use)
6. [Contributing & Future Roadmap](#-contributing--future-roadmap)
    - [How to Contribute](#how-to-contribute)
    - [Proposed Improvements Roadmap](#proposed-improvements-roadmap)

---

## 🌟 Core Benefits

*   **Tailored Recommendations:** Avoid generic advice. The algorithm calculates custom compatibility scores for health, term life, accident, critical illness, and family floater plans.
*   **Risk & Exclusions Alerts:** Dynamically flags waiting periods, age restrictions, and budget-exceeding premiums before you purchase.
*   **Persistent SQLite Backend:** Seamlessly persists profiles, task checklists, and premium calendars locally without setting up heavy database services.
*   **All-in-One Dashboard:** Combines policy tracking with a personal finance productivity workflow.
*   **Modern Interactive UI:** Sleek glassmorphism visual design with rich transitions, fully responsive layout, and interactive micro-animations.

---

## 🛠️ Key Features

### 🧠 1. AI Insurance Advisor
*   Interactive profile questionnaire collecting age, health status, pre-existing conditions, smoking status, annual income, budget, and family size.
*   Evaluates compatibility against standard policy features like maternity coverage and cashless networks.

### 📊 2. Dynamic Results & Plan Comparison
*   Ranks plans by custom match percentage based on weighted criteria (budget, coverage, age suitability, health fit, family needs, and plan quality).
*   Add multiple policies to a comparison grid to review premiums, claim settlement ratios, features, and key exclusions side-by-side.

### 💼 3. Unified Financial Dashboard
*   Instantly review your saved policies.
*   Consolidates active budget goals, upcoming premium dates, and productivity tasks.

### ⏱️ 4. Personal Finance Productivity Suite
*   **Task Manager:** Track tasks like document collection, medical checkups, and policy research.
*   **Payment Reminders:** A visual tracker and log for upcoming insurance premium bills.
*   **Pomodoro Timer:** A dedicated work timer to focus on financial studying or policy evaluations.

---

## 💻 Tech Stack

*   **Frontend:** React (v18), Vite, TailwindCSS (v3), PostCSS, React Router (v6), Lucide Icons
*   **Backend:** Node.js, Express, SQLite3 (persistent database)
*   **Database:** SQLite (`server/wefinance.db`), self-initializing with initial mock policies on startup.

---

## ⚙️ Installation & Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16+ recommended) and `npm` installed.

### 1. Backend Configuration
1. Navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Express backend:
   ```bash
   npm start
   ```
   *The backend will run on `http://localhost:5000` and automatically create/populate `wefinance.db` if it doesn't exist.*

### 2. Frontend Configuration
1. Open a new terminal in the root project directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The frontend dev server typically launches on `http://localhost:5173`.*

---

## 🚶 How to Use

1. **Build Your Profile**: Go to the **AI Advisor** page and enter your financial, age, and health details.
2. **Review Recommendations**: Submit the form to view a ranked list of recommended plans.
3. **Compare Policies**: Click **Add to Compare** on multiple plans, then hit **Compare Selected** to view the metrics breakdown.
4. **Save a Plan**: Save your chosen insurance plans to add them to your Dashboard.
5. **Manage Tasks & Payments**: Head to the **Productivity** section to add your premium payment deadlines to your payment reminders, set up checklist items in the Task Manager, and run a Pomodoro block.
6. **Track via Dashboard**: Access the central **Dashboard** for a complete picture of your financial profile, active tasks, payment alerts, and saved plans.

---

## 🤝 Contributing & Future Roadmap

We welcome contributions to make WEFinance-AI even more robust and full-featured!

### How to Contribute
1. Fork this repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`.
3. Commit your changes: `git commit -m "Add some awesome feature"`.
4. Push to the branch: `git push origin feature/your-feature-name`.
5. Open a Pull Request.

### Proposed Improvements Roadmap

| Feature / Area | Description | Estimated Difficulty | Priority |
| :--- | :--- | :---: | :---: |
| **Real-time LLM Chatbot** | Integrate an LLM (e.g. Gemini API) to answer specific policy-related questions directly within the UI. | 🟢 Medium | 🔥 High |
| **SMS/Email Notifications** | Connect automated triggers (via Twilio/SendGrid) to alert users prior to premium due dates. | 🟢 Medium | 🔥 High |
| **Interactive Analytics Charts** | Add visual graphs (using Recharts or Chart.js) on the Dashboard showing premium distributions and coverage gaps. | 🟡 Easy | 🟢 Medium |
| **Live Policy API Integration** | Transition from local mockup arrays to live endpoints from real-world insurance aggregators. | 🔴 Hard | 🟢 Medium |
| **User Authentication** | Implement login/signup functionality (e.g. Firebase Auth, Auth0, or JWT) to support multiple personal accounts. | 🟢 Medium | 🔥 High |
| **Multi-Profile Comparison** | Allow saving separate profile setups (e.g., Self, Parents, Spouse) and switching between them on the fly. | 🟡 Easy | 🟢 Medium |

---
*Developed as a smart financial advisor system.*
