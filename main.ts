const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = 'The last packet says “DO NOT BEND.” Your hallway does.\n';
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry);
process.stdout.write(entry);
