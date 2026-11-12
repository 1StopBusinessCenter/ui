import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import manifest from '../../../catalog/manifest.json';
const examples = import.meta.glob<{ default: Component }>('../../../catalog/examples/*.svelte');
export const prerender = true;
export const entries = () => manifest.map((item) => ({ component: item.name }));
export const load = async ({ params }: { params: { component: string } }) => {
	const entry = manifest.find((item) => item.name === params.component);
	if (!entry) error(404, 'コンポーネントが見つかりません。');
	const module = await examples[`../../../catalog/examples/${entry.name}.svelte`]();
	return { entry, Example: module.default };
};
