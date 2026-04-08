# 🛡️ CyberShield AI: Kali Linux Personal Core

**CyberShield AI** is a state-of-the-art, OS-integrated personal assistant designed specifically for **Kali Linux**. It bridges the gap between sophisticated Large Language Models (LLMs) and your local cybersecurity environment, enabling an "Iron Man" like experience for pentesting, malware analysis, and system management.

![CyberShield Icon](/icons/icon-192x192.png)

## 🌌 Key Features

- **🧠 Terminal Content Awareness:** Automatically listens to your real-time terminal history (`.zsh_history`) to provide proactive advice on your current operations.
- **🗺️ Interactive Roadmap:** Full cybersecurity career dashboard with path-tracking, lab grids, and professional timeline.
- **📊 Persistent Progress:** LocalStorage-backed tracking for completed labs, personal pentesting notes, and machine wishlist.
- **⚡ OS-Bridge API:** Direct execution of shell commands and file analysis from the chat (with human-in-the-loop confirmation).
- **💾 Smart Script Export:** Save AI-generated payloads and tools, or export your entire pentesting progress as JSON/Markdown.
- **🚀 Multi-Mode Intelligence:**
  - **SPECTRE:** Web Pentesting & OWASP Expert.
  - **MALWARE RESEARCHER:** Binary analysis and TTP mapping.
  - **PRIVESC EXPERT:** OS & Container escalation specialist.
  - **NETRUNNER:** Network security and protocol analysis.
  - **CORE ASSISTANT:** General tasks and personal management.
- **🎨 Custom UI Library:** Premium "Dark Hacker" aesthetic built with custom shadcn/ui components and TailwindCSS 4.
- **📱 PWA Ready:** Install as a standalone desktop application on your Kali desktop.

## 🚀 One-Click Deployment (Recommended)

On your Kali machine, simply run:

```bash
chmod +x cybercore.sh
./cybercore.sh
```

This master script automatically:
1.  **Initializes Environment:** Creates `.env` and generates secure secrets.
2.  **Orchestrates Containers:** Launches Web App + Ollama via Docker Compose.
3.  **GPU Acceleration:** Configures NVIDIA support for local model inference.
4.  **Auto-Provisioning:** Pulls the required AI model (`dolphin-llama3.1:8b`) automatically.

## 📋 Manual Installation (using pnpm)

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd cybershield-ai
   ```
2. **Install dependencies:**
   ```bash
   pnpm install
   ```
3. **Initialize Database:**
   ```bash
   pnpm prisma db push
   ```
4. **Environment Configuration:**
   Copy `.env.example` to `.env.local` and ensure your `OLLAMA_BASE_URL` is correct.

5. **Start the Core:**
   ```bash
   pnpm run dev
   ```

## 🐳 Docker Deployment

To run in a self-contained environment while maintaining terminal awareness:

```bash
docker-compose up --build
```
*Note: Ensure your `~/.zsh_history` is mapped correctly in `docker-compose.yml`.*

## 🔒 Security & Privacy

> [!IMPORTANT]
> **Human-in-the-Loop:** CyberShield AI will *never* execute a command on your host without your explicit click on the "Run" button.
> **Local First:** All data processing happens on your local machine using **Ollama**. No information is sent to external servers.

---

*Build with ❤️ for the Cybersecurity Community.*
