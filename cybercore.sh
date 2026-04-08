#!/bin/bash

# CyberShield AI: Core Controller
# Author: Victor
# Focus: Kali Linux Localhost Deployment

set -e

# Colors for better visibility
GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
WHITE='\033[1;37m'
NC='\033[0m' # No Color

echo -e "${CYAN}====================================================${NC}"
echo -e "${GREEN}       🛡️  CYBERSHIELD AI: CORE CONTROLLER         ${NC}"
echo -e "${CYAN}====================================================${NC}"

# ── Helper: install Docker CE + Compose plugin on Kali/Debian ──────────────
install_docker() {
    echo -e "${YELLOW}[!] Docker not found. Installing Docker CE + Compose plugin...${NC}"
    sudo apt-get update -qq
    sudo apt-get install -y -qq ca-certificates curl gnupg lsb-release

    # Add Docker's official GPG key
    sudo install -m 0755 -d /etc/apt/keyrings
    curl -fsSL https://download.docker.com/linux/debian/gpg \
        | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
    sudo chmod a+r /etc/apt/keyrings/docker.gpg

    # Kali is Debian-based; use the bookworm (stable) Docker repo
    echo \
        "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] \
https://download.docker.com/linux/debian bookworm stable" \
        | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

    sudo apt-get update -qq
    sudo apt-get install -y docker-ce docker-ce-cli containerd.io \
        docker-buildx-plugin docker-compose-plugin

    # Enable & start daemon
    sudo systemctl enable docker --now

    # Add current user to the docker group so future sessions need no sudo
    sudo usermod -aG docker "$USER"
    echo -e "${GREEN}[+] Docker installed and daemon started.${NC}"
    echo -e "${YELLOW}    Tip: log out/in once to use Docker without sudo in future sessions.${NC}"
}

# ── Helper: ensure Docker daemon is running ─────────────────────────────────
ensure_docker_running() {
    if ! sudo systemctl is-active --quiet docker; then
        echo -e "${YELLOW}[!] Docker daemon is not running. Starting it...${NC}"
        sudo systemctl start docker
        echo -e "${GREEN}[+] Docker daemon started.${NC}"
    fi
}

# ── Helper: wait until Ollama API is reachable on host ─────────────────────
wait_for_ollama() {
    local max_attempts=30
    local wait_seconds=3
    local attempt=1

    echo -e "${CYAN}[*] Waiting for Ollama API on http://localhost:11434 ...${NC}"
    while [ "$attempt" -le "$max_attempts" ]; do
        if curl -fsS http://localhost:11434/api/tags >/dev/null 2>&1; then
            echo -e "${GREEN}[+] Ollama API is reachable.${NC}"
            return 0
        fi
        echo -e "${YELLOW}[!] Attempt ${attempt}/${max_attempts}: Ollama not ready yet...${NC}"
        sleep "$wait_seconds"
        attempt=$((attempt + 1))
    done

    echo -e "${RED}[!] Ollama did not become ready in time.${NC}"
    return 1
}

# ── Helper: resolve the docker compose command ──────────────────────────────
resolve_docker_cmd() {
    # Determine base binary (plugin v2 preferred, legacy fallback)
    local base_cmd=""
    if docker compose version &>/dev/null 2>&1; then
        base_cmd="docker compose"
    elif command -v docker-compose &>/dev/null; then
        base_cmd="docker-compose"
    elif sudo docker compose version &>/dev/null 2>&1; then
        echo "sudo docker compose"
        return 0
    elif sudo docker-compose version &>/dev/null 2>&1; then
        echo "sudo docker-compose"
        return 0
    else
        return 1
    fi

    # Check if the current session can reach the docker socket without sudo.
    # This fails when the user was just added to the docker group in this
    # session (group change only takes effect after logout/login).
    if ! docker info &>/dev/null 2>&1; then
        echo "sudo $base_cmd"
    else
        echo "$base_cmd"
    fi
}

# 1. Environment Check & Setup ───────────────────────────────────────────────
if [ ! -f .env ]; then
    echo -e "${YELLOW}[!] .env file not found. Initializing from example...${NC}"
    if [ ! -f .env.example ]; then
        echo -e "${YELLOW}[!] .env.example not found. Creating minimal .env...${NC}"
        cat > .env <<'EOF'
NEXTAUTH_SECRET=CHANGEME
OLLAMA_BASE_URL=http://ollama:11434
OLLAMA_MODEL=dolphin-llama3.1:8b
EOF
    else
        cp .env.example .env
    fi
    SECRET=$(openssl rand -base64 32)
    sed -i "s/NEXTAUTH_SECRET=CHANGEME/NEXTAUTH_SECRET=$SECRET/g" .env
    echo -e "${GREEN}[+] .env initialized with secure secret.${NC}"
else
    echo -e "${GREEN}[✓] .env file exists.${NC}"
fi

# 2. Docker Installation & Service Management ────────────────────────────────
echo -e "${CYAN}[*] Checking Docker installation...${NC}"

# Install Docker if the binary is missing
if ! command -v docker &>/dev/null; then
    install_docker
fi

# Make sure the daemon is up
ensure_docker_running

# Resolve the compose command
DOCKER_CMD=$(resolve_docker_cmd) || {
    echo -e "${RED}[!] Could not find or install docker compose. Aborting.${NC}"
    exit 1
}
echo -e "${GREEN}[✓] Using compose command: ${WHITE}${DOCKER_CMD}${NC}"

# 3. Build & Launch ──────────────────────────────────────────────────────────
echo -e "${YELLOW}[!] Deploying containers... (this may take several minutes on first run)${NC}"
$DOCKER_CMD up -d --build

# 4. Wait for Ollama to initialise
echo -e "${CYAN}[*] Waiting for Ollama to initialize...${NC}"
sleep 5
if ! wait_for_ollama; then
    echo -e "${YELLOW}[!] Quick diagnostics:${NC}"
    echo -e "${WHITE}    ${CYAN}${DOCKER_CMD} ps${NC}"
    echo -e "${WHITE}    ${CYAN}${DOCKER_CMD} logs --tail=100 ollama${NC}"
    echo -e "${WHITE}    ${CYAN}${DOCKER_CMD} logs --tail=100 web${NC}"
    exit 1
fi

# 5. Status Report ───────────────────────────────────────────────────────────
echo -e "\n${CYAN}----------------------------------------------------${NC}"
echo -e "${GREEN}🚀 CYBERSHIELD CORE IS LIVE!${NC}"
echo -e "${WHITE}🔗 Dashboard: ${YELLOW}http://localhost:3000${NC}"
echo -e "${WHITE}🗺️  Roadmap:   ${YELLOW}http://localhost:3000/roadmap${NC}"
echo -e "${WHITE}🧠 Ollama API: ${YELLOW}http://localhost:11434${NC}"
echo -e "${CYAN}----------------------------------------------------${NC}"
echo -e "${WHITE}To view real-time logs, run: ${CYAN}${DOCKER_CMD} logs -f${NC}"
echo -e "${WHITE}To stop the core, run:       ${CYAN}${DOCKER_CMD} down${NC}"
echo -e "${CYAN}----------------------------------------------------${NC}"

echo -e "${YELLOW}[!] Note: The ollama-init container is pulling ${OLLAMA_MODEL:-dolphin-llama3.1:8b} in the background.${NC}"
echo -e "${YELLOW}    Please wait a few minutes before the first query if the model is not yet downloaded.${NC}\n"
