import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
for (const [name, entry] of Object.entries(pkg.exports)) {
	for (const path of typeof entry === 'string' ? [entry] : Object.values(entry)) {
		if (!existsSync(path)) throw Error(`Missing export ${name}: ${path}`);
	}
}
function walk(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
		e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]
	);
}
for (const path of walk('dist')) {
	if (!/\.(?:js|ts|svelte)$/.test(path)) continue;
	const source = readFileSync(path, 'utf8');
	if (/(?:from\s*|import\s*\(?\s*)['"](?:#lib|\$lib|\$app|\$env)(?:\/|['"])/.test(source))
		throw Error(`App alias in package: ${path}`);
}
if (/components\/ui/.test(readFileSync('dist/index.js', 'utf8')))
	throw Error('Root import eagerly loads components');
console.log(
	`Package: ${Object.keys(pkg.exports).length} entrypoints exist; no application aliases.`
);
const { preProcessFile } = await import('typescript');
const declared = new Set([
	...Object.keys(pkg.dependencies ?? {}),
	...Object.keys(pkg.peerDependencies ?? {})
]);
for (const file of walk('dist')) {
	if (!/\.(?:js|ts|svelte)$/.test(file)) continue;
	const contents = readFileSync(file, 'utf8');
	const sources = file.endsWith('.svelte')
		? [...contents.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1])
		: [contents];
	for (const source of sources)
		for (const { fileName: name } of preProcessFile(source, true, true).importedFiles) {
			if (name.startsWith('.') || name.startsWith('node:')) continue;
			const dep = name.startsWith('@') ? name.split('/').slice(0, 2).join('/') : name.split('/')[0];
			if (!declared.has(dep)) throw Error(`Undeclared runtime dependency ${dep} in ${file}`);
		}
}
for (const { fileName: name } of preProcessFile(readFileSync('dist/index.js', 'utf8'), true, true)
	.importedFiles) {
	if (name !== './utils.js') throw Error(`Unexpected root dependency ${name}`);
}
if (!existsSync('dist/styles/primitives.css')) throw Error('Missing utility CSS');
if (readFileSync('dist/tokens.json', 'utf8') !== readFileSync('src/lib/tokens.json', 'utf8'))
	throw Error('Packaged tokens differ');
console.log('Runtime imports are declared; root stays light; token and utility CSS assets exist.');
