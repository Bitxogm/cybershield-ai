#!/usr/bin/env node

/**
 * Script de diagnóstico para problemas de conexión con Ollama
 * Uso: node diagnose-ollama.js
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');

// Cargar .env.local si existe
const envPath = path.join(__dirname, '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  envContent.split('\n').forEach(line => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const [key, ...valueParts] = trimmed.split('=');
      const value = valueParts.join('=');
      if (key && value) {
        process.env[key] = value;
      }
    }
  });
}

const OLLAMA_URL = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'dolphin-llama3.1:8b';

console.log('🔍 DIAGNÓSTICO DE OLLAMA');
console.log('=======================\n');

console.log('📋 Configuración:');
console.log(`   URL Base: ${OLLAMA_URL}`);
console.log(`   Modelo  : ${OLLAMA_MODEL}`);
console.log(`   NODE_ENV: ${process.env.NODE_ENV || 'no definido'}\n`);

async function checkConnectivity() {
  console.log('🔌 Verificando conectividad...\n');

  try {
    // 1. Health Check - /api/tags
    console.log('1️⃣  Health Check (GET /api/tags)');
    const tagsUrl = new URL('/api/tags', OLLAMA_URL);
    console.log(`   URL: ${tagsUrl.toString()}`);

    try {
      const tagsResponse = await fetch(tagsUrl.toString(), {
        signal: AbortSignal.timeout(5000),
      });
      console.log(`   ✅ Respuesta: ${tagsResponse.status} ${tagsResponse.statusText}`);
      console.log(`   Content-Type: ${tagsResponse.headers.get('content-type')}`);

      if (tagsResponse.ok) {
        const data = await tagsResponse.json();
        console.log(`   Modelos disponibles: ${data.models?.length || 0}`);
        if (data.models && data.models.length > 0) {
          data.models.forEach((model, i) => {
            const match = model.name.includes(OLLAMA_MODEL);
            const icon = match ? '✅' : '  ';
            console.log(`     ${icon} ${model.name} (${formatBytes(model.size || 0)})`);
          });
        }
      } else {
        const errorText = await tagsResponse.text();
        console.log(`   ❌ Error: ${errorText.substring(0, 200)}`);
      }
    } catch (error) {
      console.log(`   ❌ Error: ${error.message}`);
    }

    console.log();

    // 2. Test Chat API
    console.log('2️⃣  Test Chat API (POST /api/chat)');
    const chatUrl = new URL('/api/chat', OLLAMA_URL);
    console.log(`   URL: ${chatUrl.toString()}`);

    try {
      const startTime = Date.now();
      const chatResponse = await fetch(chatUrl.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: OLLAMA_MODEL,
          messages: [{ role: 'user', content: 'Hola' }],
          stream: false,
        }),
        signal: AbortSignal.timeout(30000),
      });

      const duration = Date.now() - startTime;
      console.log(`   ✅ Respuesta: ${chatResponse.status} ${chatResponse.statusText}`);
      console.log(`   Tiempo: ${duration}ms`);

      if (chatResponse.ok) {
        const data = await chatResponse.json();
        console.log(`   ✅ Modelo respondió: "${data.message?.content?.substring(0, 50)}..."`);
      } else {
        const errorText = await chatResponse.text();
        console.log(`   ❌ Error: ${errorText.substring(0, 200)}`);
      }
    } catch (error) {
      console.log(`   ❌ Error: ${error.message}`);
    }

    console.log();

    // 3. Network diagnostics
    console.log('3️⃣  Diagnóstico de Red');
    const url = new URL(OLLAMA_URL);
    console.log(`   Host: ${url.hostname}`);
    console.log(`   Port: ${url.port || (url.protocol === 'https:' ? 443 : 80)}`);
    console.log(`   Protocol: ${url.protocol}`);

    // Intentar conexión Socket
    try {
      const net = require('net');
      const socket = net.createConnection({
        host: url.hostname,
        port: url.port || (url.protocol === 'https:' ? 443 : 80),
        timeout: 5000,
      });

      await new Promise((resolve, reject) => {
        socket.on('connect', () => {
          console.log(`   ✅ Conexión Socket: OK`);
          socket.destroy();
          resolve();
        });
        socket.on('error', reject);
        socket.on('timeout', () => {
          socket.destroy();
          reject(new Error('Timeout en conexión socket'));
        });
      });
    } catch (error) {
      console.log(`   ❌ Conexión Socket: ${error.message}`);
    }

  } catch (error) {
    console.error('❌ Error fatal:', error);
  }

  console.log('\n📝 RECOMENDACIONES:');
  console.log('─────────────────');
  const url = new URL(OLLAMA_URL);
  console.log('1. Verifica que Ollama está corriendo:');
  console.log(`   docker ps | grep ollama`);
  console.log(`   o`);
  console.log(`   ps aux | grep ollama`);

  console.log('\n2. Verifica la conectividad con curl:');
  console.log(`   curl -v ${OLLAMA_URL}/api/tags`);

  console.log('\n3. Si usa Docker, verifica la red:');
  console.log(`   docker network ls`);
  console.log(`   docker inspect <network-name>`);

  console.log('\n4. Si está en contenedor, usa el nombre del servicio:');
  console.log(`   OLLAMA_BASE_URL=http://ollama:11434`);

  console.log('\n5. Revisa los logs de Ollama:');
  console.log(`   docker logs <ollama-container-id>`);

  console.log('\n6. Variables de entorno requeridas:');
  console.log(`   OLLAMA_BASE_URL=${OLLAMA_URL}`);
  console.log(`   OLLAMA_MODEL=${OLLAMA_MODEL}`);
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

checkConnectivity().catch(console.error);
