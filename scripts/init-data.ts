import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { assets } from '../packages/mock-data/src/index';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataPath = path.resolve(__dirname, '../packages/mock-data/src/assets.json');
fs.writeFileSync(dataPath, JSON.stringify(assets, null, 2));
console.log('Saved assets to assets.json');
