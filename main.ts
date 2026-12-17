const { mkdirSync, writeFileSync } = require('node:fs');

const headline = 'Duplicate Orders Detected';
const reason = 'checkout retried until the pizza guy asked for a loading dock';
const entry = `${headline} (${reason})`;

if (process.argv.includes('--preview')) {
  console.log(entry);
} else {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', entry, 'utf8');
}
