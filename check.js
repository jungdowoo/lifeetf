const fs = require('fs');
const path = require('path');
function findTruncated(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      findTruncated(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx') || fullPath.endsWith('.astro') || fullPath.endsWith('.css')) {
      const code = fs.readFileSync(fullPath, 'utf-8');
      if (code.includes('<truncated')) {
        console.log('Truncated:', fullPath);
      } else if (code.includes('"') && code.trim().endsWith('"') && code.startsWith('"')) {
        console.log('Stringified:', fullPath);
      }
    }
  }
}
findTruncated('apps/web/src');
