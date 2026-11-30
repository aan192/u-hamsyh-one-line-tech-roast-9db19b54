import fs from 'node:fs';
import path from 'node:path';

const text = "My AI assistant cited three sources for its answer. All three were me, and I was wrong.";

if (!text || text.trim().length === 0 || text.length > 160) {
    throw new Error('Invalid text length or content');
}

const outputDir = path.resolve('/output');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const outputPath = path.join(outputDir, 'entry.txt');
fs.writeFileSync(outputPath, text, 'utf8');

const stats = fs.statSync(outputPath);
console.log(`Successfully wrote ${stats.size} bytes.`);
