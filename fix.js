const fs = require('fs');
const path = require('path');
const outDir = 'C:\\\\Users\\\\adsf3\\\\Desktop\\\\lifeetf\\\\recovered_logs';
const files = fs.readdirSync(outDir);
for (const f of files) {
  let text = fs.readFileSync(path.join(outDir, f), 'utf8');
  if (text.startsWith('"') && text.endsWith('"')) {
    text = text.substring(1, text.length - 1);
  }
  text = text.replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  fs.writeFileSync(path.join(outDir, f), text);
}
