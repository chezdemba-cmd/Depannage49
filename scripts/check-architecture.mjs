import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src');
const violations = [];

function collectFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) return collectFiles(file);
    return /\.(ts|tsx)$/.test(entry.name) ? [file] : [];
  });
}

for (const file of collectFiles(root)) {
  const relative = path.relative(root, file).replaceAll(path.sep, '/');
  const source = fs.readFileSync(file, 'utf8');
  const imports = [...source.matchAll(/from\s+["'](@\/modules\/[^"']+)["']/g)].map((match) => match[1]);

  for (const imported of imports) {
    const [, domain, suffix = ''] = imported.match(/^@\/modules\/([^/]+)(.*)$/) ?? [];
    if (!domain) continue;

    if (suffix && !relative.startsWith(`modules/${domain}/`)) {
      violations.push(`${relative}: import interne interdit vers ${imported}`);
    }

    const currentDomain = relative.match(/^modules\/([^/]+)\//)?.[1];
    if (currentDomain && currentDomain !== domain) {
      violations.push(`${relative}: dépendance interdomaine directe vers ${imported}`);
    }
  }
}

if (violations.length) {
  console.error('Violations d’architecture détectées :');
  for (const violation of violations) console.error(`- ${violation}`);
  process.exit(1);
}

console.log('Architecture check passed.');
