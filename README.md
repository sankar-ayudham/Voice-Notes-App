# 🎤 Voice Notes Maker - Coding Challenge

A rapid-prototyping, full-stack voice-to-text application built to capture audio, process it via the Deepgram API, and display real-time transcriptions along with the user's available wallet balance. 

This project was developed under a strict 1-hour time limit, prioritizing robust backend API integration, rapid functionality, and clean architecture over complex front-end design.

## ✨ Core Features (Evaluation Criteria Met)

* **01. Initialize Deepgram API:** Securely communicates with Deepgram via a Node.js/Express backend to protect the API key from client-side exposure.
* **02. Implement Audio Recording:** Utilizes the native browser `MediaRecorder` API to capture microphone input with Start/Stop controls.
* **03. Transcribe & Display:** Uploads audio blobs to the server, processes them entirely in memory using `multer`, and fetches highly accurate transcripts via Deepgram's `nova-2` model.
* **04. Show Wallet Balance:** Retrieves real-time account balances via Deepgram's Management API (`/v1/projects` and `/balances`), enforcing strict error handling for permission scopes.
* **05. Output Format:** Plain text notes dynamically rendered in the DOM with absolutely no database storage, exactly as requested.

## 🛠 Tech Stack

* **Backend:** Node.js, Express.js
* **Middleware:** Multer (for in-memory file handling), CORS, Dotenv
* **Frontend:** HTML5, CSS3, Vanilla JavaScript (Fetch API, MediaRecorder API)
* **External Service:** Deepgram API

## 📂 Project Structure

\`\`\`text
voice-notes-challenge/
├── server.js           # Express server, API routes, and Deepgram integration
├── package.json        # Dependencies and scripts
├── .env                # Environment variables (Ignored in Git)
└── public/             # Static frontend assets
    ├── index.html      # Minimal, accessible UI
    ├── style.css       # Responsive styling
    └── app.js          # Audio capture and DOM manipulation logic
\`\`\`

## 🚀 Local Setup & Installation

1. **Clone the repository:**
   \`\`\`bash
   git clone https://github.com/your-username/voice-notes-challenge.git
   cd voice-notes-challenge
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add your Deepgram API Key:
   \`\`\`env
   PORT=3000
   DEEPGRAM_API_KEY=your_deepgram_api_key_here
   \`\`\`
   *Note: To successfully fetch the wallet balance, the Deepgram API key must be assigned an **Owner** or **Admin** role to grant the required `billing:read` scope.*

4. **Start the application:**
   \`\`\`bash
   npm start
   \`\`\`

5. **Open in Browser:**
   Navigate to `http://localhost:3000` and allow microphone permissions when prompted.

## 🌐 Deployment

This application is configured to be easily deployable on platforms like Render or Heroku. Ensure that the `DEEPGRAM_API_KEY` is securely added to the environment variables of your hosting provider.

---
*Developed by Sankar Ayudham.*