import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const items = JSON.parse(readFileSync('upstream/luma/index.json', 'utf8')).filter(
	(i) => i.type === 'registry:ui'
);
const recipes = ['combobox', 'date-picker', 'data-table', 'typography'];
const names = [...items.map((i) => i.name), ...recipes].sort();
const manifest = names.map((name) => ({
	name,
	title: name
		.split('-')
		.map((s) => s[0].toUpperCase() + s.slice(1))
		.join(' '),
	kind: recipes.includes(name) ? 'recipe' : 'component',
	docs:
		name === 'form'
			? 'https://shadcn-svelte.com/docs/forms'
			: `https://shadcn-svelte.com/docs/components/${name}`,
	figma: null
}));
writeFileSync('src/catalog/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
for (const item of manifest) {
	writeFileSync(
		`src/catalog/examples/${item.name}.stories.ts`,
		`import type { Meta, StoryObj } from '@storybook/svelte-vite';
import Example from './${item.name}.svelte';
const meta = { title: '${item.kind === 'recipe' ? 'Recipes' : 'Luma'}/${item.title}', component: Example, tags: ['autodocs'], parameters: { docs: { description: { component: '${item.kind === 'recipe' ? 'Composition recipe' : '@1sbc/ui/' + item.name}. Source: ${item.docs}. Figma mapping: docs/design/component-map.json.' } } } } satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dark: Story = { globals: { mode: 'dark' } };
export const ERP: Story = { globals: { brand: 'erp' } };
export const ERPDark: Story = { globals: { brand: 'erp', mode: 'dark' } };
`
	);
}
const mappingPath = 'docs/design/component-map.json';
let existing = [];
try {
	existing = JSON.parse(readFileSync(mappingPath, 'utf8'));
} catch (error) {
	if (error.code !== 'ENOENT') throw error;
}
const mappings = new Map(existing.map((item) => [item.component, item]));
writeFileSync(
	mappingPath,
	JSON.stringify(
		manifest.map((i) => ({
			component: i.name,
			story: `${i.kind === 'recipe' ? 'recipes' : 'luma'}-${i.name}--default`,
			figmaNodeUrl: null,
			owner: null,
			...mappings.get(i.name)
		})),
		null,
		2
	) + '\n'
);
console.log(
	`${items.length} components + ${recipes.length} recipes; four theme stories per entry.`
);
