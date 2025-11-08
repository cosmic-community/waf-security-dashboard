import { readFileSync, writeFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

const SCRIPT_TAG = '<script src="/dashboard-console-capture.js"></script>';
const COMMENT = '<!-- Console capture script for dashboard debugging -->';

function injectScriptIntoHTML(filePath) {
  let content = readFileSync(filePath, 'utf-8');
  
  if (content.includes('dashboard-console-capture.js')) {
    console.log(`✓ Already injected: ${filePath}`);
    return;
  }
  
  if (content.includes('</head>')) {
    content = content.replace('</head>', `  ${COMMENT}\n  ${SCRIPT_TAG}\n</head>`);
    writeFileSync(filePath, content);
    console.log(`✓ Injected: ${filePath}`);
  }
}

function processDirectory(dir) {
  const files = readdirSync(dir);
  
  for (const file of files) {
    const filePath = join(dir, file);
    const stat = statSync(filePath);
    
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.html')) {
      injectScriptIntoHTML(filePath);
    }
  }
}

console.log('Starting console capture script injection...');
processDirectory('./dist');
console.log('Console capture script injection complete!');