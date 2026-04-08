# Troubleshooting - Conexión con Ollama

## 🔥 Problema: "Impossible to connect to Ollama"

### Paso 1: Ejecutar el diagnóstico

```bash
node diagnose-ollama.js
```

Esto mostrará:
- ✅ Si Ollama está corriendo
- ✅ Si el modelo configurado existe
- ✅ Si hay problemas de red

---

## 🛠️ Soluciones Comunes

### 1. **Ollama no está corriendo**

**Síntomas:**
- Error: `Cannot connect to http://localhost:11434`
- Connection refused / ECONNREFUSED

**Verificar si está corriendo:**

```bash
# Verifica con curl
curl http://localhost:11434/api/tags

# Verifica procesos
ps aux | grep ollama

# Si está en Docker
docker ps | grep ollama
```

**Solución:**

```bash
# Opción 1: Ollama local
# En Mac:
brew services start ollama

# En Linux (con Docker):
docker run -d --name ollama \
  -p 11434:11434 \
  --gpus all \
  ollama/ollama

# En Linux (instalado):
ollama serve
```

---

### 2. **Puerto 11434 no es accesible**

**Síntomas:**
- Timeout / Sin respuesta
- Diferente puerto configurado

**Solución:**

```bash
# Verifica qué está en puerto 11434
lsof -i :11434

# Si hay algo, mata el proceso
kill -9 <PID>

# Si usas un puerto diferente:
export OLLAMA_BASE_URL=http://localhost:8000
```

---

### 3. **El modelo no existe**

**Síntomas:**
- Health check OK, pero no funciona el chat
- "Model not found"

**Verificar modelos:**

```bash
curl http://localhost:11434/api/tags

# O desde Node:
node -e "fetch('http://localhost:11434/api/tags').then(r=>r.json()).then(d=>console.log(d.models))"
```

**Descargar el modelo:**

```bash
# El modelo por defecto es: dolphin-llama3.1:8b
ollama pull dolphin-llama3.1:8b

# O cualquier otro modelo que tengas
ollama pull llama2
ollama pull mistral
```

**Cambiar el modelo:**

```bash
# En variables de entorno
export OLLAMA_MODEL=llama2

# O en .env.local
OLLAMA_MODEL=llama2
OLLAMA_BASE_URL=http://localhost:11434
```

---

### 4. **Ollama en Docker pero desde aplicación local**

**Síntoma:**
- Todo funciona en la terminal, pero no desde la app

**Causa:**
- La app busca `localhost:11434` pero Ollama está en un contenedor

**Solución:**

```bash
# IP del contenedor
CONTAINER_IP=$(docker inspect -f '{{range.NetworkSettings.Networks}}{{.IPAddress}}{{end}}' ollama)
echo "http://$CONTAINER_IP:11434"

# O usa un alias de red en Docker
docker network create my-network
docker run -d --name ollama --network my-network -p 11434:11434 ollama/ollama

# Desde otra app en Docker o localhost:
# Usa: http://ollama:11434
```

---

### 5. **Problemas de memoria/recursos**

**Síntomas:**
- Ollama arranca pero se crashea
- Respuestas muy lentas
- "Out of memory"

**Solución:**

```bash
# Verifica memoria disponible
free -h

# Si usas Docker, aumenta memoria limits
docker run -d --name ollama \
  -p 11434:11434 \
  --memory 8g \
  --gpus all \
  ollama/ollama

# Si no tienes GPU, dejaré solamente CPU:
docker run -d --name ollama \
  -p 11434:11434 \
  ollama/ollama
```

---

## 📊 Variables de Entorno

**Crea un archivo `.env.local`:**

```env
# URL donde está Ollama
OLLAMA_BASE_URL=http://localhost:11434

# Modelo a usar
OLLAMA_MODEL=dolphin-llama3.1:8b

# Alternativas:
# OLLAMA_MODEL=llama2
# OLLAMA_MODEL=mistral:7b
# OLLAMA_MODEL=neural-chat
```

---

## 🔄 Flujo de diagnóstico completo

1. **Ejecutar:**
   ```bash
   node diagnose-ollama.js
   ```

2. **Si falla "Conectividad":**
   ```bash
   curl -v http://localhost:11434/api/tags
   ```

3. **Si falla "Health Check":**
   - Ollama no está corriendo → Inicia Ollama
   - Model no existe → Descarga el modelo

4. **Si falla "Chat API":**
   - El servidor Ollama tiene problemas
   - Revisa: `docker logs <container-id>`

5. **Si todo está green:**
   - El problema está en tu aplicación Next.js
   - Revisa logs en: `/home/ladybaba2000/.config/Code/User/workspaceStorage/.../GitHub.copilot-chat/debug-logs/`
   - O ejecuta: `npm run dev` y mira la terminal

---

## 🔍 Ver los Logs en Vivo

**Terminal 1 - Ver logs de Next.js:**
```bash
npm run dev
```

**Terminal 2 - Ver logs de Ollama (Docker):**
```bash
docker logs -f <container-id>
```

**Terminal 3 - Test con curl:**
```bash
# Health check repetido
while true; do
  echo "$(date): Health check..."
  curl -s http://localhost:11434/api/tags | jq .
  sleep 5
done
```

---

## ✅ Checklist

- [ ] Ollama está corriendo (`curl http://localhost:11434/api/tags` OK)
- [ ] El modelo existe (`docker logs` o `ps aux | grep ollama`)
- [ ] Puerto 11434 es accesible
- [ ] Variables de entorno `OLLAMA_BASE_URL` configuradas
- [ ] Next.js reiniciado después de cambios
- [ ] Logs muestran `[OLLAMA CONFIG]` y `[HEALTH CHECK]` OK

Si persiste el problema después de esto, **comparte la salida de:**
```bash
node diagnose-ollama.js
docker logs <container-id> | tail -50
npm run dev (5 líneas de error)
```

