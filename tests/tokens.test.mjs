import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const tokens = JSON.parse(readFileSync('src/lib/tokens.json', 'utf8'));
const luminance = (hex) => {
	const rgb = [1, 3, 5]
		.map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
		.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
	return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
};
const contrast = (a, b) => {
	const [hi, lo] = [luminance(a), luminance(b)].sort((a, b) => b - a);
	return (hi + 0.05) / (lo + 0.05);
};
for (const [brand, source] of [
	['1sbc', tokens],
	['erp', tokens.erp]
])
	for (const mode of ['light', 'dark']) {
		test(`${brand}/${mode}: semantic text meets WCAG AA contrast`, () => {
			const c = (n) => source[mode][n].$value.hex;
			for (const [bg, fg] of [
				['background', 'foreground'],
				['card', 'card-foreground'],
				['popover', 'popover-foreground'],
				['primary', 'primary-foreground'],
				['primary-hover', 'primary-foreground'],
				['background', 'primary'],
				['secondary', 'secondary-foreground'],
				['muted', 'muted-foreground'],
				['accent', 'accent-foreground'],
				['background', 'destructive'],
				['sidebar', 'sidebar-foreground'],
				['sidebar-primary', 'sidebar-primary-foreground'],
				['sidebar-accent', 'sidebar-accent-foreground'],
				['success', 'success-foreground'],
				['warning', 'warning-foreground'],
				['info', 'info-foreground']
			]) {
				assert.ok(
					contrast(c(bg), c(fg)) >= 4.5,
					`${bg}/${fg}: ${contrast(c(bg), c(fg)).toFixed(2)}`
				);
			}
			for (const fg of ['input', 'ring'])
				assert.ok(
					contrast(c('background'), c(fg)) >= 3,
					`${fg} has insufficient non-text contrast`
				);
		});
		test(`${brand}/${mode}: DTCG color components agree with hex`, () => {
			for (const token of Object.values(source[mode])) {
				const v = token.$value;
				assert.equal(token.$type, 'color');
				assert.equal(v.colorSpace, 'srgb');
				assert.equal(v.alpha, 1);
				assert.deepEqual(
					v.components.map((n) => Math.round(n * 255)),
					[1, 3, 5].map((i) => parseInt(v.hex.slice(i, i + 2), 16))
				);
			}
		});
	}
