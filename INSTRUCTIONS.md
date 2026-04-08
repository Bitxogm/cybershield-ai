# Detailed Instructions: CyberShield AI Core

Welcome to your personized **Kali Linux Assistant**. This document covers every technical detail you need to master your new AI core.

## 📦 Prerequisites

Ensure your Kali Linux system has the following installed:
- **Git** (`sudo apt install git`)
- **Node.js v20+** and **pnpm** (`sudo apt install nodejs npm && npm install -g pnpm`)
- **Ollama** (Running at `http://localhost:11434`)
- **Prisma** (Handled via pnpm, but requires SQLite)

## ⚡ Initial Setup

### Quick Command:
```bash
chmod +x setup.sh && ./setup.sh
```

### What `setup.sh` does:
1.  **Checks Node.js:** Verifies your system can run the Next.js app.
2.  **Validates Ollama:** Pings your local LLM engine.
3.  **Installs npm Packages:** Fetches `zustand`, `lucide-react`, `prisma`, etc.
4.  **Database Migration:** Use `npx prisma db push` to initialize your local `.db` file for chat history.
5.  **.env.local Setup:** Copies `.env.example` to ensure local config is ready.

## 🗺️ Roadmap & Personal Dashboard

The `/roadmap` page is your centralized command center for career progression.
- **Interactive Timeline:** Tracks your pentesting journey through 5 progressive phases.
- **Lab Management:** Keep track of labs from HackMyVM and DockerLabs.
- **Persistent Notes:** Every lab has an expandable section where you can save personal writeups, commands, and found flags.
- **Wishlist:** Add custom machines you want to pwn next.

## 📊 Progress & Persistence

- **Local Storage:** All roadmap progress, lab notes, and streaks are saved in your browser's `localStorage`. This ensures data persists even across container restarts.
- **Data Export:**
  - **JSON Export:** Download your entire progress state as a backup.
  - **Markdown Export:** In the **Cheatsheet** section, you can export your personal commands and snippets to a `.md` file for use in Obsidian or Notion.

## 🧠 Terminal Awareness (Real-time)

To make the AI aware of your **real** terminal (the one you open in Kali), the bridge reads your `~/.zsh_history` every 10 seconds.
- **Contextual Understanding:** When you run `nmap -sV <target>`, the assistant immediately knows the target and can offer exploitation advice.
- **Privacy:** Only the command string is read. No sensitive file content is accessed without your click.

## 💾 Saving & Running Scripts

### How to use the Download Button:
1.  Ask the AI: *"Write a Python script to scan for SUID binaries."*
2.  In the generated code block, find the **Save** (💾) icon.
3.  Click it. The file will be named `cybershield_<random_id>.py` and saved to your Downloads folder.

### How to use the Run Button:
1.  Find the **Run** (▶️) icon in the code block.
2.  Click it. A status indicator will show **"Busy"**.
3.  The output will appear in the **Terminal Panel** on the bottom-right of the screen.

## 🐳 Running with Docker

If you prefer isolation, use:
```bash
docker-compose up --build
```
**Configuration for Docker:**
In the provided `docker-compose.yml`, we map `~/.zsh_history` to the container's root. If your history file is in a different location, update line 12.

## 📱 Desktop Integration (PWA)

1.  Open Chrome/Edge on Kali.
2.  Go to `http://localhost:3000`.
3.  Click the **Install** icon in the URL bar.
4.  Add CyberShield to your application launcher or taskbar.

---

### Troubleshooting
- **Ollama Error:** Ensure you have pulled the model (`ollama pull llama3:latest`).
- **Prisma Error:** If chat history doesn't save, run `npx prisma db push --force-reset`.
- **Port 3000 busy:** Run `lsof -i :3000` to find and kill the process.
