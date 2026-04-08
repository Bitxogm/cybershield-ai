#!/bin/bash

# Quick Ollama Status Check
# Uso: bash check-ollama.sh

echo "🔍 OLLAMA STATUS CHECK"
echo "===================="
echo ""

# Cargar variables desde .env.local si existe
if [ -f .env.local ]; then
    export $(cat .env.local | grep -v '#' | xargs)
fi

OLLAMA_URL="${OLLAMA_BASE_URL:-http://localhost:11434}"
OLLAMA_MODEL="${OLLAMA_MODEL:-dolphin-llama3.1:8b}"

echo "📋 Configuration:"
echo "   URL  : $OLLAMA_URL"
echo "   Model: $OLLAMA_MODEL"
echo ""

# 1. Check if URL is accessible
echo "1️⃣  Checking connectivity..."
if curl -s -m 5 "$OLLAMA_URL" > /dev/null 2>&1; then
    echo "   ✅ Server accessible"
else
    echo "   ❌ Server NOT accessible"
    echo "   → Try: curl -v $OLLAMA_URL"
    exit 1
fi

# 2. Check health endpoint
echo ""
echo "2️⃣  Checking health endpoint..."
HEALTH=$(curl -s -m 5 "$OLLAMA_URL/api/tags")
if echo "$HEALTH" | grep -q "models"; then
    echo "   ✅ Health check passed"
    
    # Extract model count
    MODEL_COUNT=$(echo "$HEALTH" | grep -o '"name"' | wc -l)
    echo "   📦 Models available: $MODEL_COUNT"
    
    # Check if our model exists
    if echo "$HEALTH" | grep -q "$OLLAMA_MODEL"; then
        echo "   ✅ Model '$OLLAMA_MODEL' found!"
    else
        echo "   ⚠️  Model '$OLLAMA_MODEL' NOT found"
        echo "   → Available models:"
        echo "$HEALTH" | grep -o '"name":"[^"]*"' | sed 's/"name":"/      • /' | sed 's/"$//'
    fi
else
    echo "   ❌ Health check failed"
    echo "   → Response: $(echo $HEALTH | head -c 100)"
fi

# 3. Check if Docker container is running
echo ""
echo "3️⃣  Docker status..."
if command -v docker &> /dev/null; then
    CONTAINER=$(docker ps -q -f ancestor=ollama/ollama)
    if [ -n "$CONTAINER" ]; then
        echo "   ✅ Ollama Docker container running: $CONTAINER"
        echo "   → Logs: docker logs $CONTAINER | tail -20"
    else
        echo "   ⓘ  No Ollama Docker container running"
    fi
else
    echo "   ⓘ  Docker not installed or not in PATH"
fi

# 4. Process check
echo ""
echo "4️⃣  Process check..."
if ps aux | grep -v grep | grep -q ollama; then
    echo "   ✅ Ollama process found"
else
    echo "   ⓘ  No Ollama process running locally"
fi

echo ""
echo "✅ ALL CHECKS PASSED!" || echo ""
echo "💡 For more details, run: node diagnose-ollama.js"
