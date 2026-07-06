# 🛒 AI Shopping Support Agent - Full Stack Project

This repository contains a full-stack AI-powered shopping support agent. The system consists of:
1.  **Backend (`backend/`)**: A Python FastAPI server implementing a LangGraph agent that makes tool calls to a local JSON database using `llama-3.1-8b-instant` via ChatGroq.
2.  **Frontend (`shopping_agent/`)**: A React web application built with Vite, TypeScript, and Tailwind CSS. It features a conversational chat interface with dynamic inline card renders for order details, tracking steps, refund requests, and product highlights.

---

## 📂 Repository Structure

```
shop_agent/
├── backend/                       # Python FastAPI Backend
│   ├── src/
│   │   ├── server.py              # FastAPI endpoints & frontend JSON data mapping
│   │   ├── supportAgent.py        # LangGraph agent definitions & mock database tools
│   │   └── db.json                # Local JSON mock database (Orders, Tracking, Products, FAQ)
│   ├── .env                       # Backend environment variables
│   └── requirements.txt           # Python package requirements
├── shopping_agent/                # React Frontend Web Application
│   ├── src/
│   │   ├── Components/
│   │   │   └── inline/            # Interactive widget cards (Order, Product, Tracking, Refund)
│   │   ├── pages/
│   │   │   └── ChatSupportPage.tsx # Chat interface & state management
│   │   └── main.tsx               # Application entrypoint
│   └── package.json               # Node.js dependencies & scripts
└── .venv/                         # Python virtual environment (pre-configured)
```

---

## ⚙️ Quick Setup Guide

### 1. Configure Environment Variables
Locate or create the `.env` file in the `backend` folder and configure your Groq API key:
```env
GROQ_API_KEY="your_groq_api_key_here"
```

---

### 2. Run the Backend
1.  Open a terminal in the root directory.
2.  Activate the virtual environment:
    *   **Windows (PowerShell)**:
        ```powershell
        .venv\Scripts\activate
        ```
    *   **macOS / Linux**:
        ```bash
        source .venv/bin/activate
        ```
3.  Install python dependencies:
    ```bash
    pip install -r backend/requirements.txt
    ```
4.  Run the server:
    ```bash
    cd backend/src
    python server.py
    ```
    The API runs at `http://localhost:8000`.

---

### 3. Run the Frontend
1.  Open a second terminal in the root directory.
2.  Navigate to the `shopping_agent` folder:
    ```bash
    cd shopping_agent
    ```
3.  Install node packages:
    ```bash
    npm install
    ```
4.  Start the Vite dev server:
    ```bash
    npm run dev
    ```
    Open the frontend URL printed in your terminal (usually `http://localhost:5173` or `http://localhost:5174`).

---

## 🛠️ Testing Queries
In the web chat widget, try:
*   *"Where is order 1002?"* (Fetches tracking progress)
*   *"Can I return order 1001?"* (Updates database and issues refund)
*   *"Recommend me some headphones"* (Queries product database)
*   *"What is your warranty policy?"* (Answers from FAQ)
