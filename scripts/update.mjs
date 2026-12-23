// Copies both tables from uscompanycost.com, checks them and rewrites the table in README.md.
// Usage: node scripts/update.mjs [base URL or folder]
import { readFile, writeFile } from 'node:fs/promises';

const base = process.argv[2] ?? 'https://www.uscompanycost.com/data/';
const files = {
  'us-llc-costs.csv': { header: 'state,formation_fee_usd,yearly_state_cost_usd,', min: 14 },
  'us-bank-country-rules.csv': { header: 'country_code,country,mercury_refuses,relay_refuses,bluevine_accepts,checked', min: 190 },
};

async function load(name) {
  if (!base.startsWith('http')) return readFile(`${base}/${name}`, 'utf8');
  const r = await fetch(new URL(name, base));
  if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
  return r.text();
}
const parse = (line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map((m) => m[1].replace(/^"|"$/g, '').replaceAll('""', '"'));

const texts = {};
for (const [name, rule] of Object.entries(files)) {
  const text = (await load(name)).replaceAll('\r\n', '\n');
  const rows = text.trim().split('\n');
  if (!rows[0].startsWith(rule.header) || rows.length - 1 < rule.min) throw new Error(`${name} does not look right, nothing written`);
  texts[name] = text;
}
for (const [name, text] of Object.entries(texts)) await writeFile(`data/${name}`, text);

const usd = (v) => `$${(+v).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(+v) ? 0 : 2 })}`;
const rows = texts['us-llc-costs.csv'].trim().split('\n').slice(1).map(parse).sort((a, b) => a[5] - b[5]);
const table = [
  '| State | To form | Each year | 3 years, formed in January | 3 years, formed in September |',
  '|---|---:|---:|---:|---:|',
  ...rows.map((r) => {
    const over = r[7] === 'yes' ? 'over ' : '';
    return `| ${r[0]} | ${usd(r[1])} | ${usd(r[2])} | ${over}${usd(r[5])} | ${over}${usd(r[6])} |`;
  }),
  '',
  `Checked ${rows[0][10]}.`,
].join('\n');

const [start, end] = ['<!-- table -->', '<!-- /table -->'];
const readme = (await readFile('README.md', 'utf8')).replaceAll('\r\n', '\n');
if (!readme.includes(start) || !readme.includes(end)) throw new Error('README.md has no table markers');
await writeFile('README.md', `${readme.split(start)[0]}${start}\n${table}\n${end}${readme.split(end)[1]}`);
console.log(`${rows.length} states written`);
