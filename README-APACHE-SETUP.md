# Configuração Apache para OpenWA

## 📋 Arquivos Criados

- **openwa.conf** - Configuração HTTP com redirect para HTTPS
- **openwa-le-ssl.conf** - Configuração HTTPS com SSL/TLS (Let's Encrypt)
- **setup-openwa-apache.sh** - Script de instalação automática

## 🚀 Como Instalar no Servidor

### Passo 1: Enviar arquivos para o servidor

```bash
# Do seu PC (PowerShell/Git Bash)
scp openwa.conf root@168.231.97.24:/tmp/
scp openwa-le-ssl.conf root@168.231.97.24:/tmp/
scp setup-openwa-apache.sh root@168.231.97.24:/tmp/
```

### Passo 2: Conectar ao servidor e executar o script

```bash
ssh root@168.231.97.24

# No servidor:
cd /tmp
chmod +x setup-openwa-apache.sh
./setup-openwa-apache.sh
```

### Passo 3: Configurar DNS no CloudFlare

1. Acesse seu painel CloudFlare
2. Adicione um registro DNS tipo **A**:
   - Nome: `openwa`
   - Valor: `168.231.97.24`
   - Proxy: Ligado (nuvem laranja) ou Desligado (cinza)
   - TTL: Auto

### Passo 4: Verificar se está funcionando

```bash
# Depois que o DNS propagar (5-30 minutos)
curl -I https://openwa.webpontocom.com.br

# Deve retornar: HTTP/2 200
```

## 📝 Configurações

### Domínio
- `https://openwa.webpontocom.com.br`

### Porta Local
- `2785` (conforme definido no `.env`)

### Caminho do Projeto
- `/var/www/openwa`

### Certificado SSL
- **Provedor**: Let's Encrypt (gratuito)
- **Locais**:
  - `/etc/letsencrypt/live/openwa.webpontocom.com.br/fullchain.pem`
  - `/etc/letsencrypt/live/openwa.webpontocom.com.br/privkey.pem`

## 🔍 Troubleshooting

### Verificar se Apache está rodando
```bash
systemctl status httpd
```

### Verificar logs de erro
```bash
tail -f /var/log/httpd/openwa_ssl_error.log
tail -f /var/log/httpd/openwa_ssl_access.log
```

### Testar sintaxe da configuração
```bash
httpd -t
```

### Reiniciar Apache
```bash
systemctl restart httpd
```

## 🔐 Recursos Principais

✅ Redirect HTTP → HTTPS
✅ Proxy reverso para porta 2785
✅ Suporte a WebSocket (essencial para OpenWA)
✅ HSTS para segurança
✅ SSL/TLS com Let's Encrypt
✅ Logs separados (erro e acesso)

## ⏱️ Tempo Estimado
- Upload dos arquivos: 1 minuto
- Execução do script: 3-5 minutos
- DNS propagar: 5-30 minutos
