#!/bin/bash

# CyberShield AI - Setup Script for Kali Linux
# This script automates the initialization of your personal AI core.

set -e

# ANSI Color Codes
GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${CYAN}==================================================${NC}"
echo -e "${GREEN}       🛡️  CYBERSHIELD AI: KALI LINUX CORE 🛡️       ${NC}"
echo -e "${CYAN}==================================================${NC}"

# 1. Check for Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}Error: Node.js is not installed.${NC}"
    echo "Please install Node.js v20 or higher."
    exit 1
fi

# 2. Check for Ollama
echo -e "${YELLOW}Checking Ollama status...${NC}"
if ! curl -s http://localhost:11434/api/tags &> /dev/null; then
    echo -e "${RED}Warning: Ollama is not running at http://localhost:11434${NC}"
    echo "Please start Ollama before using the AI features."
else
    echo -e "${GREEN}Ollama is online.${NC}"
fi

# 3. Install Dependencies
echo -e "${YELLOW}Installing dependencies (using pnpm)...${NC}"
if ! command -v corepack &> /dev/null; then
    echo -e "${RED}Error: corepack is not available in this Node.js installation.${NC}"
    echo "Install Node.js with Corepack support or install pnpm manually."
    exit 1
fi
corepack prepare pnpm@10.18.3 --activate
corepack pnpm install

# 4. Initialize Database
echo -e "${YELLOW}Initializing Local Database (Prisma)...${NC}"
# Use db push for development/local setup
npx prisma db push
npx prisma generate

# 5. Create .env.local if not exists
if [ ! -f .env.local ]; then
    echo -e "${YELLOW}Creating .env.local from example...${NC}"
    cp .env.example .env.local
    echo -e "${GREEN}.env.local created. Please check your AI configuration.${NC}"
fi

echo -e "${CYAN}==================================================${NC}"
echo -e "${GREEN}🎉 SETUP COMPLETE!${NC}"
echo -e "To start your AI Core, run:"
echo -e "${CYAN}   corepack pnpm run dev ${NC}"
echo -e "${CYAN}==================================================${NC}"
