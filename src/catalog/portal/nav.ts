/** Storybook 上でページ（Story）を切り替える。実際のポータルでは通常のリンクになる */
export function go(e: MouseEvent, story: string) {
	e.preventDefault();
	try {
		const top = window.top ?? window;
		const url = new URL(top.location.href);
		if (url.pathname.endsWith('iframe.html')) url.searchParams.set('id', story);
		else url.searchParams.set('path', `/story/${story}`);
		top.location.href = url.toString();
	} catch {
		location.href = `iframe.html?id=${story}&viewMode=story`;
	}
}
