import * as fs from 'node:fs';
import * as path from 'node:path';

const ROAST_LINE = "My AI assistant cited three sources for its answer. All three were me, and I was wrong.";

function publishRoast(line: string): string {
    if (!line || line.length > 160) {
        throw new Error("Invalid roast length or content");
    }
    const outDir = path.resolve("/output");
    if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
    }
    const targetPath = path.join(outDir, "entry.txt");
    fs.writeFileSync(targetPath, line, "utf8");
    
    const readBack = fs.readFileSync(targetPath, "utf8");
    if (readBack.length !== 87) {
        throw new Error(`Verification failed: length is ${readBack.length}, expected 87`);
    }
    console.log(`Verified output file character count: ${readBack.length}`);
    return readBack;
}

const published = publishRoast(ROAST_LINE);
console.log(published);
