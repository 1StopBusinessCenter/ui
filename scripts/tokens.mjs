import { readFileSync, writeFileSync } from 'node:fs';
const tokens = JSON.parse(readFileSync('src/lib/tokens.json', 'utf8'));
const colors = Object.keys(tokens.light);
if (JSON.stringify(colors) !== JSON.stringify(Object.keys(tokens.dark)))
	throw Error('Theme tokens differ');
const declarations = (mode, source = tokens) =>
	colors.map((name) => `\t--${name}: ${source[mode][name].$value.hex};`).join('\n');
for (const mode of ['light', 'dark']) {
	if (JSON.stringify(Object.keys(tokens.erp[mode])) !== JSON.stringify(colors))
		throw Error('ERP token keys differ');
}
const css = `/* Generated from ../tokens.json. Run pnpm tokens after editing tokens. */
@import 'tw-animate-css';
@import './primitives.css';
@source '../components';
@source '../hooks';
@source '../highlighter.js';
@custom-variant dark (&:where(.dark, .dark *));
:root {
${declarations('light')}
\t--radius: ${tokens.radius.$value.value}${tokens.radius.$value.unit};
}
.dark {
${declarations('dark')}
}
:root[data-ui-theme='erp'] {
${declarations('light', tokens.erp)}
}
:root[data-ui-theme='erp'].dark {
${declarations('dark', tokens.erp)}
}
@theme inline {
\t--font-sans: ${tokens['font-sans'].$value.map((f) => (f.includes(' ') ? `'${f}'` : f)).join(', ')};
${colors.map((name) => `\t--color-${name}: var(--${name});`).join('\n')}
${Object.entries({ sm: 0.6, md: 0.8, lg: 1, xl: 1.4, '2xl': 1.8, '3xl': 2.2, '4xl': 2.6 })
	.map(([n, v]) => `\t--radius-${n}: calc(var(--radius) * ${v});`)
	.join('\n')}
}
@layer base {
\t* { @apply border-border outline-ring/50; }
\tbody { @apply bg-background text-foreground antialiased; }
\thtml { @apply font-sans; }
}
@media (prefers-reduced-motion: reduce) {
\t*, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
`;
const target = 'src/lib/styles/theme.css';
if (process.argv.includes('--check')) {
	if (readFileSync(target, 'utf8') !== css) throw Error('Token CSS is stale. Run pnpm tokens.');
} else writeFileSync(target, css);
console.log('Semantic tokens: light + dark are in sync.');
