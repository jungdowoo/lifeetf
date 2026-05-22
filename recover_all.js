const fs = require('fs');
const path = require('path');
const readline = require('readline');

function getAllFiles(dir, fileList = []) {
  if (!fs.existsSync(dir)) return fileList;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getAllFiles(filePath, fileList);
    } else {
      fileList.push(filePath);
    }
  }
  return fileList;
}

async function recover() {
  const brainDir = 'C:/Users/adsf3/.gemini/antigravity/brain';
  const dirs = fs.readdirSync(brainDir);
  const logFiles = [];
  
  for (const dir of dirs) {
    const logPath = path.join(brainDir, dir, '.system_generated/logs/transcript.jsonl');
    if (fs.existsSync(logPath)) {
      logFiles.push(logPath);
    }
  }

  const fileStates = {};

  for (const logFile of logFiles) {
    const fileStream = fs.createReadStream(logFile);
    const rl = readline.createInterface({
      input: fileStream,
      crlfDelay: Infinity
    });

    for await (const line of rl) {
      try {
        const p = JSON.parse(line);
        if (p.tool_calls) {
          for (const tc of p.tool_calls) {
            if (tc.name === 'write_to_file' || tc.name === 'replace_file_content' || tc.name === 'multi_replace_file_content') {
              let args = tc.args;
              if (typeof args === 'string') {
                try { args = JSON.parse(args); } catch(e) {}
              }
              if (args && args.TargetFile) {
                let f = args.TargetFile;
                if (f.startsWith('"') && f.endsWith('"')) {
                  f = f.substring(1, f.length - 1);
                }
                f = f.replace(/\\\\/g, '/').replace(/\\/g, '/').toLowerCase();
                
                let code = '';
                if (tc.name === 'write_to_file') code = args.CodeContent;
                if (tc.name === 'replace_file_content') code = args.ReplacementContent;
                // multi_replace_file_content is too hard to reconstruct, but sometimes replace_file_content has the whole file
                
                if (code) {
                  // We only save if it's longer than what we have, or if what we have doesn't exist
                  if (!fileStates[f] || code.length > fileStates[f].length) {
                    fileStates[f] = code;
                  }
                }
              }
            }
          }
        }
      } catch (e) {}
    }
  }

  const allFiles = getAllFiles('apps/web/src');
  let recoveredCount = 0;

  for (const file of allFiles) {
    if (!file.endsWith('.ts') && !file.endsWith('.tsx') && !file.endsWith('.astro') && !file.endsWith('.css')) continue;

    const skipFiles = [
      'DiviTrackDashboard.tsx',
      'TimelineChart.tsx',
      'AssetSpecificCalculator.tsx',
      'index.astro',
      '[symbol].astro',
      'format.ts'
    ];

    let shouldSkip = false;
    for (const sf of skipFiles) {
      if (file.includes(sf)) shouldSkip = true;
    }
    if (shouldSkip) continue;

    const fileLower = file.replace(/\\/g, '/').toLowerCase();
    
    let matchKey = null;
    for (const key of Object.keys(fileStates)) {
      if (key.endsWith(fileLower.split('apps/web/src')[1])) {
        matchKey = key;
        break;
      }
    }

    if (matchKey) {
      console.log(`Recovering ${file}...`);
      let code = fileStates[matchKey];
      if (code && code.startsWith('"') && code.endsWith('"')) {
         code = code.substring(1, code.length - 1);
         code = code.replace(/\\n/g, '\n').replace(/\\"/g, '"');
      }
      // write file
      fs.writeFileSync(file, code, 'utf-8');
      recoveredCount++;
    } else {
      console.log(`Could not find backup for ${file}`);
    }
  }
  console.log(`Recovered ${recoveredCount} files.`);
}

recover();
