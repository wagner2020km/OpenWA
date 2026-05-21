#!/bin/bash
# Script de instalação da configuração Apache para OpenWA
# Execute este script no servidor: bash setup-openwa-apache.sh

set -e

echo "=== Instalando configuração Apache para OpenWA ==="

# Variáveis
DOMAIN="openwa.webpontocom.com.br"
CONF_DIR="/etc/httpd/conf.d"
OPENWA_DIR="/var/www/openwa"
LOG_DIR="/var/log/httpd"

# Verificar se está rodando como root
if [[ $EUID -ne 0 ]]; then
   echo "❌ Este script deve ser executado como root"
   exit 1
fi

echo "📋 Verificando dependências..."

# Verificar se Apache está instalado
if ! command -v httpd &> /dev/null; then
    echo "❌ Apache não encontrado. Instalando..."
    yum install -y httpd
fi

# Habilitar módulos necessários
echo "🔧 Habilitando módulos Apache..."
a2enmod proxy 2>/dev/null || sed -i 's/#LoadModule proxy_module/LoadModule proxy_module/g' /etc/httpd/conf.modules.d/*.conf
a2enmod proxy_http 2>/dev/null || sed -i 's/#LoadModule proxy_http_module/LoadModule proxy_http_module/g' /etc/httpd/conf.modules.d/*.conf
a2enmod rewrite 2>/dev/null || sed -i 's/#LoadModule rewrite_module/LoadModule rewrite_module/g' /etc/httpd/conf.modules.d/*.conf
a2enmod ssl 2>/dev/null || sed -i 's/#LoadModule ssl_module/LoadModule ssl_module/g' /etc/httpd/conf.modules.d/*.conf
a2enmod headers 2>/dev/null || sed -i 's/#LoadModule headers_module/LoadModule headers_module/g' /etc/httpd/conf.modules.d/*.conf

# Criar diretório de logs se não existir
mkdir -p $LOG_DIR

# Copiar arquivos de configuração
echo "📝 Copiando arquivos de configuração..."
cp openwa.conf $CONF_DIR/
cp openwa-le-ssl.conf $CONF_DIR/

echo "✅ Arquivos copiados para $CONF_DIR"

# Verificar sintaxe
echo "🔍 Verificando sintaxe das configurações..."
httpd -t

# Solicitar certificado SSL com Let's Encrypt
echo ""
echo "🔐 Gerando certificado SSL com Let's Encrypt..."
if command -v certbot &> /dev/null; then
    certbot certonly --apache -d $DOMAIN -d www.$DOMAIN --non-interactive --agree-tos -m admin@webpontocom.com.br || echo "⚠️  Falha ao gerar certificado. Configure manualmente depois."
else
    echo "⚠️  Certbot não encontrado. Instale com: yum install -y certbot certbot-apache"
fi

# Reiniciar Apache
echo ""
echo "🚀 Reiniciando Apache..."
systemctl restart httpd

# Verificar se Apache está rodando
if systemctl is-active --quiet httpd; then
    echo "✅ Apache iniciado com sucesso!"
else
    echo "❌ Erro ao iniciar Apache"
    exit 1
fi

# Habilitar Apache para iniciar na boot
systemctl enable httpd

echo ""
echo "=== Configuração concluída! ==="
echo ""
echo "📌 Próximas ações:"
echo "1. Apontar o domínio openwa.webpontocom.com.br no CloudFlare para 168.231.97.24"
echo "2. Aguardar DNS propagar (pode levar até 48h)"
echo "3. Verificar: curl -I https://openwa.webpontocom.com.br"
echo ""
echo "📊 Logs:"
echo "   Erro: /var/log/httpd/openwa_ssl_error.log"
echo "   Acesso: /var/log/httpd/openwa_ssl_access.log"
echo ""
