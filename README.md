# Calculator Monorepo (React + Node.js)

A simple full-stack calculator application built with React frontend and Node.js/Express backend.  
Designed for **single-service deployment on Render.com**.

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Clone repo
git clone <your-repo-url>
cd calculator-monorepo

# 2. Install root-level dev tools (concurrently)
npm install

# 3. Install client & server deps
npm run dev          # starts both React dev server and nodemon API
```

---

## 📦 Build & Deploy to Render.com

1. **Create a new Web Service** on Render.com.
2. **Connect your GitHub repo**.
3. **Build Command**:
   ```bash
   cd client && npm install && npm run build && cd ../server && npm install
   ```
4. **Start Command**:
   ```bash
   cd server && node app.js
   ```
5. **Environment Variables** (optional):
   - `PORT` – Render injects this automatically.

---

## 🧪 API Endpoints

| Method | Endpoint        | Body (JSON)                          | Description         |
|--------|-----------------|--------------------------------------|---------------------|
| POST   | `/api/add`      | `{ "a": 1, "b": 2 }`                | a + b               |
| POST   | `/api/subtract` | `{ "a": 5, "b": 3 }`                | a - b               |
| POST   | `/api/multiply` | `{ "a": 2, "b": 4 }`                | a * b               |
| POST   | `/api/divide`   | `{ "a": 10, "b": 2 }`               | a / b               |

All endpoints return:
```json
{ "result": 3 }
```
or an error object:
```json
{ "error": "Division by zero" }
```

---

## 🗂 Project Structure

```
calculator-monorepo/
├── client/           # React app (create-react-app)
├── server/          # Express API
├── package.json     # Root-level scripts
└── README.md
```

---

## 🛠 Tech Stack

- **Frontend**: React 18, Axios
- **Backend**: Node.js, Express
- **Deployment**: Render.com (single service)
- **Monorepo**: Yarn/npm workspaces optional but not required

---

Happy calculating! 🧮