# HireReady 🚀

> Your all-in-one placement preparation platform — from DSA to mock interviews, all in one place.

---

## 📌 About

**HireReady** is a full-stack web application designed to help engineering students crack placements at both product-based and service-based companies. It provides a structured, topic-wise preparation experience covering DSA, core CS subjects, aptitude, soft skills, and career roadmaps — all tracked through a personalized dashboard.

---

## ✨ Features

### 📊 Dashboard
- Personalized progress overview with stats: Problems Attempted, Problems Solved, DSA Completion %, Roadmap Progress, Tests Taken, and Best Test Score
- Category-wise progress bars for DSA Sheet, Roadmaps, and Aptitude Tests
- Visual analytics — DSA Topic Progress (line chart), Topic Comparison (bar chart), and Aptitude Test Score Trend
- User rank badge (Beginner → Expert) based on overall activity

### 💻 DSA Sheet
- **Product-Based Companies Sheet** — Curated topic-wise problems covering Arrays, Strings, Linked Lists, Trees, Graphs, Stacks, and more
- **Service-Based Companies Sheet** — Company-specific problem sets for TCS, Infosys, Wipro, Cognizant, Tech Mahindra, and Accenture
- Per-topic progress tracking with completion percentage
- "Start Practice" button for each topic

### 📚 Core Subjects
- Topic cards for **DBMS**, **OOP**, **Computer Networks**, **Operating Systems**, and **System Design**
- Click-to-explore important interview topics for each subject

### 🧮 Aptitude
- Three categories: **Quantitative Aptitude** (10 topics), **Logical Reasoning** (10 topics), **Verbal Ability** (12 topics)
- Progress tracking per category with attempted count

### 🤝 Soft Skills
- **STAR Method** guide (Situation, Task, Action, Result) with interactive tooltips
- **50 Behavioral HR Questions** in an expandable accordion format
- **Mock Interview** — voice-based practice interview simulator

### ⚡ Last-Minute Prep
- Quick-fire important interview questions
- **Cheatsheets**: DSA Complexity, SQL Commands Quick Reference, OOP Concepts Summary, Networking Protocols

### 🗺️ Roadmaps
- Structured learning paths for **AI/ML** (6 months), **MERN Stack** (4 months), **Cybersecurity** (8 months), **Data Science** (5 months), and **DevOps** (6 months)
- Progress tracking per roadmap with milestone count

---

## 🛠️ Tech Stack

### Frontend
| Tech | Purpose |
|------|---------|
| React + Vite | UI framework & fast build tool |
| TypeScript | Type safety |
| Tailwind CSS | Styling |

### Backend
| Tech | Purpose |
|------|---------|
| Node.js | Server runtime |
| Express | REST API |
| MongoDB | Database |

---

## 📁 Project Structure

```
Placement Preparation/
├── algonexus-dashboard/       # Frontend (React + Vite + TypeScript)
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   └── pages/             # Route-based pages
│   ├── public/
│   ├── .env
│   └── package.json
├── Server/                    # Backend (Node.js + Express)
│   ├── src/
│   ├── .env
│   └── package.json
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) (local or Atlas)
- npm or bun

---

### 1. Clone the repository

```bash
git clone https://github.com/Esha-26-reddy/HireReady.git
cd HireReady
```

---

### 2. Setup the Backend

```bash
cd Server
npm install
```

Create a `.env` file inside `Server/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the server:

```bash
npm run dev
```

---

### 3. Setup the Frontend

```bash
cd algonexus-dashboard
npm install
```

Create a `.env` file inside `algonexus-dashboard/`:

```env
VITE_API_URL=http://localhost:5000
```

Start the dev server:

```bash
npm run dev
```

---

### 4. Open in browser

```
http://localhost:8080
```

---

## 🔑 Environment Variables

| Variable | Location | Description |
|----------|----------|-------------|
| `PORT` | Server | Port for the backend server |
| `MONGO_URI` | Server | MongoDB connection string |
| `JWT_SECRET` | Server | Secret key for JWT authentication |
| `VITE_API_URL` | Frontend | Backend API base URL |


## 📸 Screenshots

<img width="1366" height="768" alt="Screenshot (246)" src="https://github.com/user-attachments/assets/d27935a0-2493-4bb5-92b8-460fb03edcff" />

<img width="1366" height="768" alt="Screenshot (255)" src="https://github.com/user-attachments/assets/9d889f31-09da-46b0-9993-72ac71722136" />

| Page | Description |

|------|-------------|
| Dashboard | Progress stats, charts, and category-wise completion |
| DSA Sheet | Product & service-based company problem sets |
| Core Subjects | DBMS, OOP, CN, OS, System Design |
| Aptitude | Quantitative, Logical Reasoning, Verbal Ability |
| Soft Skills | STAR method, HR questions, Mock Interview |
| Last-Minute Prep | Quick questions and cheatsheets |
| Roadmaps | AI/ML, MERN, Cybersecurity, Data Science, DevOps |

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

---

## 👩‍💻 Author

**Esha Reddy Vangala**
- GitHub: [@Esha-26-reddy](https://github.com/Esha-26-reddy)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
