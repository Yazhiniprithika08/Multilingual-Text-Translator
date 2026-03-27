# 🌐 VoxDial — Global Dialect Live Translator

> **Real-time translation with authentic dialect transformation. Speak global, sound local.**

VoxDial is a production-ready web application that goes beyond standard translation. It delivers **dialect-aware, AI-powered translations** — adapting pronunciation guides, slang, idioms, and tone to match the specific regional dialect of your target audience. Backed by JWT authentication, a full translation history, and AI voice synthesis.

🔗 **Live Demo:** [https://voxdial.onrender.com](https://voxdial.onrender.com)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🗣️ **Real-Time Translation** | Translate text instantly across 10+ languages |
| 🌍 **Dialect Engine** | Transforms text to match regional slang, tone & idioms |
| 🎙️ **Voice Input** | Speak directly using your browser's microphone |
| 🔊 **AI Voice Output (TTS)** | Hear translations in the target dialect's voice |
| 📜 **Translation History** | Browse, search, and download all past translations |
| 🔐 **JWT Authentication** | Secure sign-up, sign-in, and token-based sessions |
| 🎨 **3 Themes** | Light, Dark, and Midnight — instantly switchable |
| 📱 **Responsive Design** | Fully mobile-friendly with collapsible navigation |
| 👑 **Admin Panel** | Admins can view all users' translation logs |
| ⬇️ **Download Translations** | Export any translation as a `.txt` file |

---

## 🛠️ Tech Stack

### Frontend
- **React 18** + **Vite** — blazing fast SPA
- **Tailwind CSS** + Vanilla CSS variables — theming system
- **Lucide React** — icon library
- **React Router v6** — client-side routing
- **Google Fonts** — Inter + Syne typography

### Backend
- **Node.js** + **Express.js** — REST API server
- **MySQL** (`mysql2`) — relational database
- **JWT** (`jsonwebtoken`) — authentication tokens
- **bcryptjs** — password hashing
- **dotenv** — environment configuration
- **cors** — cross-origin resource sharing

### Infrastructure
- **Render** — cloud deployment (full-stack)
- **MyMemory API** — translation engine
- **Web Speech API** — browser voice input

---

## 📁 Project Structure

```
voxdial/
├── client/                   # React frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Translator.jsx       # Main translation UI
│   │   │   └── DialectSelector.jsx  # Custom language/dialect picker
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx        # Auth (sign in / sign up)
│   │   │   └── HistoryPage.jsx      # Translation history
│   │   ├── services/
│   │   │   └── api.js               # API call helpers
│   │   ├── App.jsx                  # Layout, routing, theme context
│   │   └── index.css                # Global styles + CSS variables
│   └── package.json
│
├── server/                   # Node.js/Express backend
│   ├── services/
│   │   ├── AuthService.js           # JWT auth (register/login/verify)
│   │   ├── TranslationService.js    # MyMemory API integration
│   │   ├── DialectEngine.js         # Slang/tone transformation
│   │   ├── VoiceService.js          # TTS synthesis
│   │   └── LanguageService.js       # Language & dialect DB lookups
│   ├── database/
│   │   └── db.js                    # MySQL connection pool
│   ├── index.js                     # Express entry point + all routes
│   └── package.json
│
├── package.json              # Root monorepo scripts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18+
- **MySQL** 8.0+
- A **MyMemory API** key (optional, free tier works)

### 1. Clone the Repository

```bash
git clone https://github.com/dhanya26shree/voxdial.git
cd voxdial
```

### 2. Set Up Environment Variables

**Server** — create `server/.env`:
```env
# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=voxdial

# Auth
JWT_SECRET=your_super_secret_jwt_key

# Server
PORT=3001
NODE_ENV=development
```

**Client** — create `client/.env`:
```env
VITE_API_URL=http://localhost:3001/api
```

### 3. Set Up the Database

```bash
# Create the database
mysql -u root -p -e "CREATE DATABASE voxdial;"

# Import the schema (optional seed data)
mysql -u root -p voxdial < server/backup.sql
```

### 4. Install Dependencies

```bash
# From the root — installs both client and server
npm run install-all
```

### 5. Run Locally

**Option A — Run both together (recommended):**
```bash
npm run dev
```

**Option B — Run separately:**
```bash
# Terminal 1 — Backend (port 3001)
cd server && npm run dev

# Terminal 2 — Frontend (port 5173)
cd client && npm run dev
```

Then open **[http://localhost:5173](http://localhost:5173)**

---

## 📡 API Reference

All protected routes require the header:
```
Authorization: Bearer <token>
```

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/register` | ❌ | Register a new user |
| `POST` | `/api/auth/login` | ❌ | Login, returns JWT token |
| `GET` | `/api/languages` | ❌ | Fetch all languages + dialects |
| `POST` | `/api/translate` | ✅ | Translate text with dialect transformation |
| `POST` | `/api/tts` | ✅ | Generate AI voice audio for translated text |
| `GET` | `/api/history` | ✅ | Get translation history (admin sees all) |

### Example — Register
```json
POST /api/auth/register
{
  "username": "dhanya",
  "email": "dhanya@example.com",
  "password": "securepassword"
}
```

### Example — Translate
```json
POST /api/translate
{
  "text": "Hello, how are you?",
  "sourceDialectId": 1,
  "targetDialectId": 5,
  "slangLevel": "casual"
}
```

---

## 🎨 Theme System

VoxDial supports **3 built-in themes**, switchable from both the header and the login page:

| Theme | Description |
|---|---|
| ☀️ **Light** | Clean white + indigo — professional, minimal |
| 🌙 **Dark** | Deep navy + blue — easy on the eyes |
| ⚡ **Midnight** | Pure black + cyan — ultra-premium hacker look |

Theme preference is saved to `localStorage` and applied via CSS custom properties (`--bg`, `--text`, `--accent`, etc.)

---

## 🌍 Deployment on Render

### Build Command
```bash
npm run build
```

### Start Command
```bash
npm start
```

### Environment Variables (set in Render dashboard)
```
DB_HOST=<your_mysql_host>
DB_USER=<your_mysql_user>
DB_PASSWORD=<your_mysql_password>
DB_NAME=voxdial
JWT_SECRET=<your_secret>
NODE_ENV=production
PORT=3001
```

> ℹ️ The root `package.json` automatically handles installing and building both the client and server when deploying to Render.

---

## 🔐 Database Schema (Core Tables)

```sql
-- Users
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Languages
CREATE TABLE languages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(10) NOT NULL
);

-- Dialects
CREATE TABLE dialects (
  id INT PRIMARY KEY AUTO_INCREMENT,
  language_id INT REFERENCES languages(id),
  name VARCHAR(100) NOT NULL,
  region VARCHAR(100),
  code VARCHAR(20)
);

-- Translation Logs
CREATE TABLE translation_logs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT REFERENCES users(id),
  language_id INT REFERENCES languages(id),
  source_text TEXT NOT NULL,
  translated_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🧪 Tone Register (Slang Levels)

VoxDial's **Dialect Engine** applies one of three tone registers to every translation:

| Level | Description |
|---|---|
| **Standard** | Formal, neutral, textbook language |
| **Casual** | Conversational, friendly, everyday speech |
| **Slang** | Full regional dialect — local expressions & idioms |

---

## 🤝 Contributing

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 👩‍💻 Author

**Dhanyashree** — [@dhanya26shree](https://github.com/dhanya26shree)

> *VoxDial — Making every language feel native.*
