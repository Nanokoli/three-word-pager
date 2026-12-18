const { mkdirSync, writeFileSync } = require('node:fs');

const headline = 'Paychecks Issued Hourly';
const reason = 'cron typo. Still no tickets.';
const entry = `${headline} (${reason})`;

if (process.argv.includes('--preview')) {
  console.log(entry);
} else {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', entry, 'utf8');
}
