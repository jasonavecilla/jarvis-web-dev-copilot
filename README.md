# J.A.R.V.I.S. // Web Dev Co-Pilot

A dedicated Web & Web App Development assistant powered by the Gemini API (`@google/genai`), featuring:
- **Web Dev Guardrail:** Locked strictly to web/web app development, UI/UX, and architecture.
- **Draggable Function & Design Suggestions:** Drag suggestion cards directly into `index.html`, `styles.css`, `app.js`, or the Live View browser.
- **Live View Browser & GitHub CLI Export:** Real-time responsive preview (`Desktop`, `Tablet`, `Mobile`) and auto-synced terminal commands.
- **J.A.R.V.I.S. Voice Engine:** Built-in Web Speech API voice briefings and voice-to-prompt dictation.
- **Serverless Ready:** Includes `api/web-copilot.js` for Vercel Functions or Netlify Functions.

## Quick Setup & GitHub Upload

1. Extract this repository folder and push to GitHub:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Initial commit: J.A.R.V.I.S. Web Dev Co-Pilot"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
2. Deploy to **Vercel** (or **Netlify**) and add your `GEMINI_API_KEY` environment variable:
   ```bash
   npx vercel env add GEMINI_API_KEY
   npx vercel --prod
   ```
3. Paste your deployed `/api/web-copilot` URL into the top bar of `index.html` and toggle **Demo Mode: OFF**.
