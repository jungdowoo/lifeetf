const fs = require('fs');
const path = require('path');
function fixAll(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      fixAll(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx') || fullPath.endsWith('.astro')) {
      let code = fs.readFileSync(fullPath, 'utf-8');
      let changed = false;
      if (code.startsWith('"') && code.trim().endsWith('"')) {
        code = code.trim();
        code = code.substring(1, code.length - 1);
        code = code.replace(/\\n/g, '\n').replace(/\\"/g, '"');
        changed = true;
      }
      if (changed) {
        fs.writeFileSync(fullPath, code, 'utf-8');
        console.log('Fixed', fullPath);
      }
    }
  }
}
fixAll('apps/web/src');
