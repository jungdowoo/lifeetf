const fs = require('fs');

const transcriptPath = 'C:/Users/adsf3/.gemini/antigravity/brain/1e34139c-e3a4-42f5-a09d-17d41de2e974/.system_generated/logs/transcript.jsonl';
const lines = fs.readFileSync(transcriptPath, 'utf-8').split('\n').filter(Boolean);

let latestFileContents = {};

for (let i = 0; i < lines.length; i++) {
  try {
    const step = JSON.parse(lines[i]);
    
    // Check write_to_file
    if (step.tool_calls) {
      for (const tc of step.tool_calls) {
        if (tc.name === 'write_to_file' || tc.name === 'multi_replace_file_content' || tc.name === 'replace_file_content') {
           const args = tc.args;
           if (typeof args === 'string') {
              const parsedArgs = JSON.parse(args);
              if (parsedArgs.TargetFile) {
                const normalizedPath = parsedArgs.TargetFile.replace(/\\\\/g, '\\').toLowerCase();
                // We just record that this file was touched
              }
           }
        }
      }
    }
    
    // Check view_file outputs
    if (step.type === 'PLANNER_RESPONSE' || step.type === 'TOOL_RESPONSE' || step.type === 'SYSTEM_RESPONSE' || step.source === 'SYSTEM') {
        if (step.content && step.content.includes('The following code has been modified to include a line number before every line')) {
            // It's a view file response. We can extract the file path and content.
            const match = step.content.match(/File Path: `file:\/\/\/(.+?)`/);
            if (match) {
                const filePath = decodeURIComponent(match[1]).replace(/\//g, '\\');
                if (!latestFileContents[filePath]) {
                   latestFileContents[filePath] = {};
                }
                
                const linesBlock = step.content.split('The following code has been modified to include a line number before every line, in the format: <line_number>: <original_line>. Please note that any changes targeting the original code should remove the line number, colon, and leading space.')[1];
                if (linesBlock) {
                    const codeLines = linesBlock.split('\nThe above content')[0].trim().split('\n');
                    for (const cl of codeLines) {
                        const colonIdx = cl.indexOf(': ');
                        if (colonIdx !== -1) {
                            const lineNum = parseInt(cl.substring(0, colonIdx));
                            if (!isNaN(lineNum)) {
                                latestFileContents[filePath][lineNum] = cl.substring(colonIdx + 2);
                            }
                        }
                    }
                }
            }
        }
    }
  } catch(e) {}
}

const targetFiles = [
  "c:\\Users\\adsf3\\Desktop\\lifeetf\\apps\\web\\src\\components\\DiviTrackDashboard.tsx",
  "c:\\Users\\adsf3\\Desktop\\lifeetf\\apps\\web\\src\\components\\TimelineChart.tsx",
  "c:\\Users\\adsf3\\Desktop\\lifeetf\\apps\\web\\src\\pages\\index.astro",
  "c:\\Users\\adsf3\\Desktop\\lifeetf\\apps\\web\\src\\pages\\assets\\[symbol].astro",
  "c:\\Users\\adsf3\\Desktop\\lifeetf\\apps\\web\\src\\lib\\format.ts",
];

for (const f of targetFiles) {
  const normalized = f.replace(/\\/g, '/'); // Try different formats
  // find in latestFileContents
  const key = Object.keys(latestFileContents).find(k => k.toLowerCase() === f.toLowerCase() || k.toLowerCase().includes(f.toLowerCase().substring(20)));
  
  if (key) {
    console.log("Found backup fragments for " + key);
    const obj = latestFileContents[key];
    const maxLine = Math.max(...Object.keys(obj).map(Number));
    let reconstructed = "";
    for (let i = 1; i <= maxLine; i++) {
        reconstructed += (obj[i] !== undefined ? obj[i] : "") + "\n";
    }
    fs.writeFileSync(f, reconstructed);
  } else {
    console.log("No backup fragments found for " + f);
  }
}
