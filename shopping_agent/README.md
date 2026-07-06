# 🛒 AI Shopping Support Agent

An intelligent, agentic shopping support assistant interface. This application features a React frontend (Vite + TypeScript + Tailwind CSS) communicating with a Python backend (FastAPI + LangGraph + ChatGroq) powered by the `llama-3.1-8b-instant` model.

The agent uses structured tool-calling via LangGraph to query and update a mock JSON database, allowing it to seamlessly track shipments, process refunds, fetch order histories, search/recommend products, and answer FAQ queries.

---

## 📂 Project Structure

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

## ⚙️ Getting Started & Setup

### Prerequisites
Before starting, ensure you have the following installed on your machine:
- **Node.js** (v18 or higher)
- **Python** (v3.10 or higher)

---

### Step 1: Configure Environment Variables

Create or open the `.env` file inside the `backend` directory and add your Groq API key:

```env
GROQ_API_KEY="gsk_your_groq_api_key_here"
```

> [!NOTE]
> The backend automatically loads variables from `backend/.env` using `python-dotenv`.

---

### Step 2: Backend Setup & Run

1. Open your terminal at the repository root folder (`shop_agent`).
2. Activate the pre-configured Python virtual environment:
   - **Windows (PowerShell)**:
     ```powershell
     .venv\Scripts\activate
     ```
   - **macOS / Linux**:
     ```bash
     source .venv/bin/activate
     ```
3. Install the required Python dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```
4. Navigate to the backend source directory and start the FastAPI server:
   ```bash
   cd backend/src
   python server.py
   ```

The backend server will start running on **`http://localhost:8000`** with auto-reload enabled.

---

### Step 3: Frontend Setup & Run

1. Open a new terminal window/tab at the repository root folder (`shop_agent`).
2. Navigate to the frontend directory:
   ```bash
   cd shopping_agent
   ```
3. Install the required package dependencies:
   ```bash
   npm install
   ```
4. Start the Vite development server:
   ```bash
   npm run dev
   ```

The frontend application will start running (typically on **`http://localhost:5173`** or **`http://localhost:5174`** depending on port availability). Open the URL printed in your console to view the UI.

---

## 🛠️ Verification & Test Scenarios

Once both servers are running, open the chat support page and try the following queries to verify different agentic capabilities and custom UI card rendering:

*   **Order Details & Database Fetching:**
    *   *Query:* `"Can you show me the details of order 1002?"`
    *   *Result:* The agent fetches the order from `db.json` and renders an interactive **Order Card**.
*   **Real-time Shipping Stepper:**
    *   *Query:* `"Where is my order 1003?"`
    *   *Result:* The agent pulls tracking milestones and renders a custom **Tracking Stepper** widget.
*   **Database Updates & Actions (Refunds):**
    *   *Query:* `"I would like to return and refund order 1001."`
    *   *Result:* The agent processes the refund, updates `db.json` order status to "Refunded", and renders a **Refund Confirmation Card**.
*   **Product Recommendations & Search:**
    *   *Query:* `"What headphones do you recommend?"`
    *   *Result:* The agent queries product entries in `db.json` and displays a matching **Product Card**.
*   **Static FAQ Knowledge:**
    *   *Query:* `"What is your return policy?"`
    *   *Result:* The agent queries static FAQ nodes in `db.json` and provides the exact return timeline.
