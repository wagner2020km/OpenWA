# 🚀 PM2 - Gerenciador de Processos Node.js

## 📋 O que é PM2?

PM2 é um gerenciador de processos Node.js que:
- ✅ Mantém a aplicação rodando em background
- ✅ Reinicia automaticamente se a aplicação cair
- ✅ Monitora uso de memória e CPU
- ✅ Permite múltiplas instâncias (cluster mode)
- ✅ Facilita visualização de logs

---

## 🔧 Instalação

### Local (desenvolvimento)
```bash
npm install -g pm2
```

### No servidor
```bash
ssh root@168.231.97.24
npm install -g pm2
```

---

## 📝 Arquivo de Configuração

Já criei: `ecosystem.config.js` com as seguintes configurações:

```js
- Nome: openwa-api
- Script: ./dist/main.js
- Instâncias: 1
- Modo: cluster
- Porta: 2785
- Max memory: 1GB
- Logs: ./logs/pm2-*.log
- Auto restart: ativado
```

---

## 🎯 Comandos PM2

### 1️⃣ Build do projeto (PRIMEIRO)
```bash
npm run build
```

### 2️⃣ Iniciar com PM2
```bash
pm2 start ecosystem.config.js
```

### 3️⃣ Ver status
```bash
pm2 status
```

### 4️⃣ Ver logs em tempo real
```bash
pm2 logs openwa-api
```

### 5️⃣ Parar a aplicação
```bash
pm2 stop openwa-api
```

### 6️⃣ Reiniciar
```bash
pm2 restart openwa-api
```

### 7️⃣ Remover de PM2
```bash
pm2 delete openwa-api
```

### 8️⃣ Ver dashboard
```bash
pm2 monit
```

---

## 🔄 Workflow Completo

### Primeira execução
```bash
# 1. Build
npm run build

# 2. Iniciar com PM2
pm2 start ecosystem.config.js

# 3. Salvar para autoiniciar na reboot
pm2 save
pm2 startup

# 4. Verificar
pm2 status
pm2 logs openwa-api
```

### Atualizar código
```bash
# 1. Pull/commit suas mudanças
git pull

# 2. Build
npm run build

# 3. Restart
pm2 restart openwa-api

# 4. Verificar
pm2 logs openwa-api
```

---

## 📊 Monitorar em Tempo Real

```bash
# Dashboard interativo
pm2 monit

# Ou ver apenas logs
pm2 logs openwa-api

# Logs com filtro
pm2 logs openwa-api --lines 100

# Apenas erros
pm2 logs openwa-api --err
```

---

## 🌍 No Servidor (via SSH)

```bash
# Conectar
ssh root@168.231.97.24

# Instalar PM2 (primeira vez)
npm install -g pm2

# Build
cd /var/www/openwa
npm run build

# Iniciar
pm2 start ecosystem.config.js

# Salvar para autoiniciar
pm2 save
pm2 startup

# Ver status
pm2 status

# Ver logs
pm2 logs openwa-api
```

---

## 📌 Dicas

### Autoiniciar após reboot do servidor
```bash
pm2 save
pm2 startup
```

### Monitorar memória
```bash
pm2 status
```

Se usar muita memória, diminua em `ecosystem.config.js`:
```js
max_memory_restart: '500M',  // Antes era 1G
```

### Logs
Logs ficam em:
- `logs/pm2-out.log` (stdout)
- `logs/pm2-error.log` (stderr)

### Desabilitar watch mode
No arquivo `ecosystem.config.js`:
```js
watch: false,  // Não reinicia ao editar
```

Para ativar:
```js
watch: true,   // Reinicia ao editar
```

---

## ⚠️ Comparação: npm run dev vs PM2

| Recurso | npm run dev | PM2 |
|---------|-----------|-----|
| Background | ❌ Precisa terminal aberto | ✅ Roda em background |
| Auto restart | ❌ Não | ✅ Sim |
| Múltiplas instâncias | ❌ Não | ✅ Sim (cluster) |
| Monitoramento | ❌ Não | ✅ Sim |
| Logs | ❌ Terminal | ✅ Arquivo |
| Produção | ❌ Não recomendado | ✅ Recomendado |

---

## 🆘 Troubleshooting

### Aplicação não inicia
```bash
pm2 logs openwa-api --err
```

### Porta já em uso
```bash
# Ver quem está usando porta 2785
netstat -tlnp | grep 2785

# Ou
lsof -i :2785
```

### PM2 não encontrado
```bash
npm install -g pm2
pm2 update
```

### Remover todos os processos
```bash
pm2 delete all
```

---

**Pronto!** Seu OpenWA está pronto para rodar com PM2 🎉
