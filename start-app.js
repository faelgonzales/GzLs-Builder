// Script de início que fecha o console antes de lançar o Electron
// Fechar console do Node.js imediatamente
if (process.stdin && process.stdin.isTTY) {
  try { process.stdin.destroy(); } catch(e) {}
}
if (process.stdout && process.stdout.isTTY) {
  try { process.stdout.end(); } catch(e) {}
}
if (process.stderr && process.stderr.isTTY) {
  try { process.stderr.end(); } catch(e) {}
}

// Limpar tela
if (process.stdout) {
  process.stdout.write('\x1BC');
}

// Lançar Electron
const { spawn } = require('child_process');
const path = require('path');

const electronPath = path.join(__dirname, 'node_modules', '.bin', 'electron');
const child = spawn('node', [electronPath, __dirname], {
  stdio: 'ignore',
  windowsHide: true
});

child.on('error', (err) => {
  // Silencioso
});

child.unref();