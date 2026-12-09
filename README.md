<div align="center">

# 🏋️ ForgeAI

**A conversational AI fitness coach built with Microsoft Copilot Studio and React, grounded in ACSM and CDC guidelines.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Copilot Studio](https://img.shields.io/badge/Copilot%20Studio-0078D4?style=for-the-badge&logo=microsoft&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**[🔗 Live Demo](https://forge-ai-ten-rho.vercel.app/)**

</div>

---

## 📖 Overview

ForgeAI is a chat-based fitness coach. Users ask questions about workouts, training and healthy habits, and the coach answers in plain language. The agent is built in Microsoft Copilot Studio and grounded in guidelines from the **American College of Sports Medicine (ACSM)** and the **Centers for Disease Control and Prevention (CDC)**, so its advice comes from trusted sources rather than guesswork. A React + Vite website hosts the agent's chat.

---

## ✨ Features

| | Feature | Details |
|---|---|---|
| 💬 | **Conversational Coaching** | Ask fitness questions in natural language and get clear answers |
| 📚 | **Evidence-Based Answers** | Responses grounded in ACSM and CDC physical activity guidelines |
| 🏋️ | **Personalized Plans** | Tell it your goal, equipment and experience level to get a weekly plan |
| ⚛️ | **React + Vite Site** | Landing page with the Copilot Studio chat embedded in the app |

---

## 🏗️ How It Works

```mermaid
flowchart LR
    U[User] --> R[React + Vite Site]
    R --> C[Copilot Studio Agent]
    C --> K[(ACSM & CDC Guidelines)]
    C --> R
```

---

## 🚀 Getting Started

**Requirements:** Node.js and npm

```bash
git clone https://github.com/Amaan01Siddiqui/ForgeAI.git
cd ForgeAI
npm install
npm run dev
```

> ⚠️ ForgeAI gives general fitness information, not medical advice. Check with a healthcare professional before starting a new exercise program.

---

## 🗺️ Roadmap

- [ ] Progress tracking
- [ ] Nutrition guidance
