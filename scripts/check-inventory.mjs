import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
const lock = JSON.parse(readFileSync('upstream/lock.json', 'utf8'));
for (const [file, hash] of Object.entries(lock.sha256)) {
	const actual = createHash('sha256').update(readFileSync(file)).digest('hex');
	if (actual !== hash) throw Error(`Upstream snapshot changed: ${file}`);
}
const index = JSON.parse(readFileSync('upstream/luma/index.json', 'utf8')).filter(
	(i) => i.type === 'registry:ui'
);
const names = index.map((i) => i.name).sort();
const installed = readdirSync('src/lib/components/ui').sort();
if (JSON.stringify(installed) !== JSON.stringify(names))
	throw Error('Installed components differ from pinned Luma registry');
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
for (const name of [...names, ...lock.recipes]) {
	if (names.includes(name) && !pkg.exports[`./${name}`]) throw Error(`Missing export ${name}`);
	for (const suffix of ['svelte', 'stories.ts'])
		if (!existsSync(`src/catalog/examples/${name}.${suffix}`))
			throw Error(`Missing example/story ${name}`);
}
console.log(
	`Inventory: ${names.length}/${names.length} Luma components, ${lock.recipes.length} recipes; snapshot hashes verified.`
);
function files(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
		e.isDirectory() ? files(`${dir}/${e.name}`) : [`${dir}/${e.name}`]
	);
}
const tracked = Object.keys(lock.sha256)
	.filter((f) => f.startsWith('upstream/'))
	.sort();
const actual = files('upstream')
	.filter((f) => f !== 'upstream/lock.json')
	.sort();
if (JSON.stringify(tracked) !== JSON.stringify(actual))
	throw Error('Untracked or missing upstream snapshot file');
if (names.length !== lock.componentCount) throw Error('Pinned component count differs');
