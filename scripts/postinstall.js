#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const dashboardPath = path.join(__dirname, '..', 'dashboard');

// Verifica se o diretório dashboard existe
if (fs.existsSync(dashboardPath)) {
  try {
    console.log('Installing dashboard dependencies...');
    execSync('npm run dashboard:install', { stdio: 'inherit' });
  } catch (error) {
    console.error('Failed to install dashboard dependencies:', error.message);
    process.exit(1);
  }
} else {
  console.log('Dashboard directory not found, skipping installation.');
}
