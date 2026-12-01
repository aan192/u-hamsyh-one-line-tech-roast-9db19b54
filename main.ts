import fs from 'node:fs';
import path from 'node:path';

const text = "My AI assistant cited three sources for its answer. All three were me, and I was wrong.";

if (!text || text.length !== 87) {
    throw new Error('Invalid roast length');
}

const outputDir = '/output';
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(path.join(outputDir, 'entry.txt'), text, 'utf8');
console.log(text);
