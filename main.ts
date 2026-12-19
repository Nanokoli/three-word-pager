const { mkdirSync, writeFileSync } = require('node:fs');

const headline = 'Paychecks Issued Hourly';
const reason = 'cron typo. Rollback PR [👍 1] [👎 847]';
const entry = `${headline} (${reason})`;

if (process.argv.includes('--preview')) {
  console.log(entry);
} else {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/entry.txt', entry, 'utf8');
}
