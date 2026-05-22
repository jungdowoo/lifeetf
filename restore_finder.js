const fs = require('fs');
const path = require('path');

const transcriptPath = 'C:/Users/adsf3/.gemini/antigravity/brain/1e34139c-e3a4-42f5-a09d-17d41de2e974/.system_generated/logs/transcript.jsonl';
const lines = fs.readFileSync(transcriptPath, 'utf-8').split('\n').filter(Boolean);

const targetStep = 1155;
const fileWrites = {};

// Also collect replace_file_content edits
const fileEdits = {};

for (const line of lines) {
  try {
    const obj = JSON.parse(line);
    const step = obj.step_index;
    if (step >= targetStep) break;
    
    if (obj.tool_calls) {
      for (const tc of obj.tool_calls) {
        if (tc.name === 'write_to_file' && tc.args) {
          const targetFile = tc.args.TargetFile;
          const content = tc.args.CodeContent;
          if (targetFile && content) {
            const normPath = targetFile.replace(/\\\\/g, '/').replace(/\\/g, '/');
            if (normPath.includes('apps/web/src') || normPath.includes('packages/')) {
              fileWrites[normPath] = { step, content };
            }
          }
        }
        if (tc.name === 'replace_file_content' && tc.args) {
          const targetFile = tc.args.TargetFile;
          if (targetFile) {
            const normPath = targetFile.replace(/\\\\/g, '/').replace(/\\/g, '/');
            if (normPath.includes('apps/web/src')) {
              if (!fileEdits[normPath]) fileEdits[normPath] = [];
              fileEdits[normPath].push({ 
                step,
                target: tc.args.TargetContent,
                replacement: tc.args.ReplacementContent
              });
            }
          }
        }
        if (tc.name === 'multi_replace_file_content' && tc.args) {
          const targetFile = tc.args.TargetFile;
          if (targetFile) {
            const normPath = targetFile.replace(/\\\\/g, '/').replace(/\\/g, '/');
            if (normPath.includes('apps/web/src') && tc.args.ReplacementChunks) {
              for (const chunk of tc.args.ReplacementChunks) {
                if (!fileEdits[normPath]) fileEdits[normPath] = [];
                fileEdits[normPath].push({
                  step,
                  target: chunk.TargetContent,
                  replacement: chunk.ReplacementContent
                });
              }
            }
          }
        }
      }
    }
  } catch (e) {}
}

// Now restore files - apply writes, then edits on top
const filesToRestore = {};

// Start with writes
for (const [path, data] of Object.entries(fileWrites)) {
  filesToRestore[path] = { content: data.content, step: data.step, truncated: data.content.includes('<truncated') };
}

// Check for truncation
let truncatedCount = 0;
let goodCount = 0;
for (const [fp, data] of Object.entries(filesToRestore)) {
  if (data.truncated) {
    truncatedCount++;
    console.log(`TRUNCATED: ${fp} (step ${data.step}, ${data.content.length} bytes)`);
  } else {
    goodCount++;
    // Apply subsequent edits
    const edits = fileEdits[fp] || [];
    let content = data.content;
    for (const edit of edits) {
      if (edit.step > data.step && content.includes(edit.target)) {
        content = content.replace(edit.target, edit.replacement);
        console.log(`  Applied edit from step ${edit.step} to ${fp}`);
      }
    }
    
    // Actually write the file
    const actualPath = fp.replace(/^"/, '').replace(/"$/, '');
    const windowsPath = actualPath.replace(/\//g, '\\');
    try {
      fs.mkdirSync(path.dirname(windowsPath), { recursive: true });
      fs.writeFileSync(windowsPath, content, 'utf-8');
      console.log(`RESTORED: ${fp} (step ${data.step})`);
    } catch (e) {
      console.log(`FAILED: ${fp}: ${e.message}`);
    }
  }
}

console.log(`\nSummary: ${goodCount} restored, ${truncatedCount} truncated (need manual reconstruction)`);

// List files that need edits but no write was found
for (const [fp, edits] of Object.entries(fileEdits)) {
  if (!filesToRestore[fp]) {
    console.log(`EDIT-ONLY (no write found): ${fp} - ${edits.length} edits`);
  }
}
