#!/bin/bash

# CyberShield AI - Setup & Launch Script for Kali Linux

set -e

GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${CYAN}==================================================${NC}"
echo -e "${GREEN}       🛡️  CYBERSHIELD AI: KALI LINUX CORE 🛡️       ${NC}"
echo -e "${CYAN}==================================================${NC}"

# 1. Check Docker
if ! command -v docker &> /dev/null; then
    echo -e "${RED}Error: Docker is not installed.${NC}"
    echo "Install Docker: https://docs.docker.com/engine/install/"
    exit 1
fi

if ! docker compose version &> /dev/null; then
    echo -e "${RED}Error: Docker Compose not available.${NC}"
    exit 1
fi

echo -e "${GREEN}Docker OK${NC}"

# 2. Create .env.local if not exists
if [ ! -f .env.local ]; then
    echo -e "${YELLOW}Creating .env.local from example...${NC}"
    cp .env.example .env.local
    # Generate a secure NEXTAUTH_SECRET
    SECRET=$(openssl rand -base64 32)
    sed -i "s|NEXTAUTH_SECRET=CHANGEME|NEXTAUTH_SECRET=${SECRET}|g" .env.local
    echo -e "${GREEN}.env.local created.${NC}"
fi

# 3. Pull images and start all services (Ollama + model + app)
echo -e "${YELLOW}Starting all services with Docker Compose...${NC}"
echo -e "${YELLOW}(First run: downloads Ollama + model ~5GB, may take a few minutes)${NC}"
docker compose up -d --build

# 4. Wait for app to be ready
echo -e "${YELLOW}Waiting for app to be ready...${NC}"
for i in $(seq 1 30); do
    if curl -sf http://localhost:3000/api/health &> /dev/null; then
        break
    fi
    sleep 3
    echo -n "."
done
echo ""

# 5. Status
echo -e "${CYAN}==================================================${NC}"
echo -e "${GREEN}🎉 CYBERSHIELD AI IS RUNNING!${NC}"
echo -e "   App:    ${CYAN}http://localhost:3000${NC}"
echo -e "   Ollama: ${CYAN}http://localhost:11434${NC}"
echo -e ""
echo -e "   Stop:   ${YELLOW}docker compose down${NC}"
echo -e "   Logs:   ${YELLOW}docker compose logs -f${NC}"
echo -e "${CYAN}==================================================${NC}"
