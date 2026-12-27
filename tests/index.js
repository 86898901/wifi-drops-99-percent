const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');

function runEntry(t, existing) {
  const temp = mkdtempSync(join(__dirname, 'run-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const output = existing ? temp : join(temp, 'new', 'output');
  const file = join(output, 'entry.txt');
  if (existing) writeFileSync(file, 'stale\nentry\n');
  const stdout = execFileSync(process.execPath, [join(__dirname, '..', 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: output },
    encoding: 'utf8',
  });
  const entry = readFileSync(file, 'utf8');
  assert.equal(stdout, entry);
  return entry;
}

test('creates the output directory and prints one nonblank line of at most 180 characters', t => {
  const entry = runEntry(t, false);
  assert.match(entry, /^[^\r\n\u2028\u2029]+\n$/u);
  assert.ok(entry.trim());
  assert.ok(Array.from(entry.slice(0, -1)).length <= 180);
});

test('replaces a previous entry with the selected joke', t => {
  assert.equal(runEntry(t, true), 'The last packet says “DO NOT BEND.” Your hallway does.\n');
});
