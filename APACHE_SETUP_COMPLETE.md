# ✅ Configuração Apache OpenWA - CONCLUÍDA

## 📊 Status Atual

✅ **Arquivos criados no servidor** `/etc/httpd/conf.d/`:
- `openwa.conf` - Redirecionamento HTTP → HTTPS
- `openwa-le-ssl.conf` - Configuração HTTPS com SSL

✅ **Apache rodando** na porta 80 e 443
✅ **Proxy reverso** configurado para porta 2785 (OpenWA)
✅ **Certificado SSL** auto-assinado (temporário)
✅ **WebSocket** suportado

---

## 🎯 Próximos Passos

### 1️⃣ Configurar DNS no CloudFlare (IMPORTANTE!)

Você precisa apontar o domínio para o servidor:

```
Nome: openwa
Tipo: A (record)
Conteúdo: 168.231.97.24
Proxy: Ligado (nuvem laranja) ou Desligado (cinza)
TTL: Auto
```

**Tempo**: Pode levar de 5-30 minutos para propagar

### 2️⃣ Após DNS propagar, renovar certificado SSL

Conecte ao servidor e execute:

```bash
ssh root@168.231.97.24
/root/renew-openwa-ssl.sh
```

Isso substituirá o certificado auto-assinado pelo certificado real do Let's Encrypt.

### 3️⃣ Verificar status

```bash
ssh root@168.231.97.24 /root/verify-openwa.sh
```

---

## 📋 Detalhes Técnicos

### Configuração
- **Domínio**: `openwa.webpontocom.com.br`
- **Porta Externa**: 80 (HTTP) / 443 (HTTPS)
- **Porta Interna**: 2785 (OpenWA Node.js)
- **Caminho**: `/var/www/openwa`
- **Arquivos Apache**: `/etc/httpd/conf.d/openwa*.conf`
- **Certificados**: `/etc/letsencrypt/live/openwa.webpontocom.com.br/`
- **Logs**: `/var/log/httpd/openwa*.log`

### Características
✅ Redirect automático HTTP → HTTPS
✅ Proxy reverso transparente
✅ WebSocket support (essencial para OpenWA)
✅ HSTS headers para segurança
✅ Connection timeout: 3600s (para requisições longas)
✅ Logs separados (erro e acesso)

---

## 🔍 Troubleshooting

### Testar conexão (antes do DNS estar pronto)

```bash
# Teste com cURL (ignorando SSL auto-assinado)
curl -k https://168.231.97.24/

# Teste de porta
telnet 168.231.97.24 443
```

### Ver logs de erro

```bash
ssh root@168.231.97.24 "tail -f /var/log/httpd/openwa_ssl_error.log"
```

### Reiniciar Apache

```bash
ssh root@168.231.97.24 "systemctl restart httpd"
```

### Verificar certificado

```bash
ssh root@168.231.97.24 "openssl x509 -in /etc/letsencrypt/live/openwa.webpontocom.com.br/fullchain.pem -text -noout"
```

---

## 📝 Scripts Criados no Servidor

### `/root/renew-openwa-ssl.sh`
Renova o certificado SSL com Let's Encrypt

```bash
/root/renew-openwa-ssl.sh
```

### `/root/verify-openwa.sh`
Verifica status da configuração

```bash
/root/verify-openwa.sh
```

---

## ⚠️ Certificado Temporário

Atualmente, está usando um **certificado auto-assinado** (válido por 365 dias).

Quando o DNS estiver apontado:
1. Execute `/root/renew-openwa-ssl.sh`
2. O Let's Encrypt gerará um certificado real (válido por 90 dias)
3. Certbot renovará automaticamente a cada 60 dias

---

## 🚀 Fluxo Completo

```
1. DNS apontado no CloudFlare
                ↓
2. DNS propaga (5-30 min)
                ↓
3. Executar: /root/renew-openwa-ssl.sh
                ↓
4. Certificado Let's Encrypt ativo
                ↓
5. OpenWA funcionando em: https://openwa.webpontocom.com.br
```

---

## 📞 Comandos Úteis

```bash
# Conectar ao servidor
ssh root@168.231.97.24

# Mostrar status do Apache
systemctl status httpd

# Testar sintaxe
httpd -t

# Ver configuração
cat /etc/httpd/conf.d/openwa.conf
cat /etc/httpd/conf.d/openwa-le-ssl.conf

# Ver certificado
ls -la /etc/letsencrypt/live/openwa.webpontocom.com.br/

# Ver logs
tail -f /var/log/httpd/openwa_error.log
tail -f /var/log/httpd/openwa_ssl_error.log
tail -f /var/log/httpd/openwa_ssl_access.log
```

---

**Data de Configuração**: 21 de maio de 2026
**Servidor**: 168.231.97.24
**Status**: ✅ PRONTO PARA USAR
