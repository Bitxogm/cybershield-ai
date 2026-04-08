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
NC='\033[0m' # No Color

echo -e "${CYAN}====================================================${NC}"
echo -e "${GREEN}       🛡️  CYBERSHIELD AI: CORE CONTROLLER         ${NC}"
echo -e "${CYAN}====================================================${NC}"

# 1. Environment Check & Setup
if [ ! -f .env ]; then
    echo -e "${YELLOW}[!] .env file not found. Initializing from example...${NC}"
    cp .env.example .env
    
    # Generate a random secret for NextAuth
    SECRET=$(openssl rand -base64 32)
    # Using sed in a Linux compatible way
    sed -i "s/NEXTAUTH_SECRET=CHANGEME/NEXTAUTH_SECRET=$SECRET/g" .env
    
    echo -e "${GREEN}[+] .env initialized with secure secret.${NC}"
else
    echo -e "${GREEN}[✓] .env file exists.${NC}"
fi

# 2. Docker Service Management
echo -e "${CYAN}[*] Starting CyberShield Core services (Docker)...${NC}"

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    echo -e "${RED}[!] Error: docker-compose not found. Please install it first.${NC}"
    exit 1
fi

# Define the command
DOCKER_CMD="docker compose"
if ! docker compose version &> /dev/null; then
    DOCKER_CMD="docker-compose"
fi

# Run Docker Compose
echo -e "${YELLOW}[!] Deploying containers... (this may take a minute)${NC}"
$DOCKER_CMD up -d --build

# 3. Wait for services
echo -e "${CYAN}[*] Waiting for Ollama to initialize...${NC}"
sleep 5

# 4. Status Report
echo -e "\n${CYAN}----------------------------------------------------${NC}"
echo -e "${GREEN}🚀 CYBERSHIELD CORE IS LIVE!${NC}"
echo -e "${WHITE}🔗 Dashboard: ${YELLOW}http://localhost:3000${NC}"
echo -e "${WHITE}🗺️  Roadmap:   ${YELLOW}http://localhost:3000/roadmap${NC}"
echo -e "${CYAN}----------------------------------------------------${NC}"
echo -e "${WHITE}To view real-time logs, run: ${CYAN}$DOCKER_CMD logs -f${NC}"
echo -e "${WHITE}To stop the core, run:       ${CYAN}$DOCKER_CMD down${NC}"
echo -e "${CYAN}----------------------------------------------------${NC}"

# Final check on models
echo -e "${YELLOW}[!] Note: The ollama-init container is pulling ${OLLAMA_MODEL:-dolphin-llama3.1:8b} in the background.${NC}"
echo -e "${YELLOW}    Please wait a few minutes before the first query if the model is not yet downloaded.${NC}\n"
