const fs = require('fs');
const readline = require('readline');
const path = require('path');

async function extractFiles() {
  const fileStream = fs.createReadStream('C:\\\\Users\\\\adsf3\\\\.gemini\\\\antigravity\\\\brain\\\\1e34139c-e3a4-42f5-a09d-17d41de2e974\\\\.system_generated\\\\logs\\\\transcript.jsonl');
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });
  
  const files = {};
  
  for await (const line of rl) {
    if (!line) continue;
    try {
      const obj = JSON.parse(line);
      const time = new Date(obj.created_at);
      if (time >= new Date('2026-05-22T08:14:00Z')) break;
      
      if (obj.tool_calls) {
        for (const tc of obj.tool_calls) {
          if (tc.name === 'write_to_file') {
            const p = tc.args.TargetFile;
            if (p && p.includes('apps\\\\web')) {
              let name = p;
              if (name.startsWith('"') && name.endsWith('"')) {
                name = JSON.parse(name);
              }
              let content = tc.args.CodeContent;
              if (content && typeof content === 'string' && content.startsWith('"') && content.endsWith('"')) {
                try {
                  content = JSON.parse(content);
                } catch(e) {}
              }
              files[name] = content;
            }
          }
        }
      }
    } catch(e) {}
  }
  
  const outDir = 'C:\\\\Users\\\\adsf3\\\\Desktop\\\\lifeetf\\\\recovered_logs';
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  for (const [p, content] of Object.entries(files)) {
    if (!content) continue;
    let name = path.basename(p);
    name = name.replace(/[^a-zA-Z0-9.\-_\\[\\]]/g, '');
    fs.writeFileSync(path.join(outDir, name), content);
    console.log('Saved', name);
  }
}
extractFiles();
