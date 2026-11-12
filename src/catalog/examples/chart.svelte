<script lang="ts">
	import * as Chart from '#lib/components/ui/chart/index.js';
	import { BarChart } from 'layerchart';
	const data = [
		{ month: '9月', visits: 120 },
		{ month: '10月', visits: 180 },
		{ month: '11月', visits: 150 }
	];
	const config = {
		visits: { label: '利用件数', color: 'var(--chart-1)' }
	} satisfies Chart.ChartConfig;
</script>

<div class="w-full" role="img" aria-label="利用件数。9月120件、10月180件、11月150件。">
	<Chart.Container {config} class="h-64 w-full">
		<BarChart
			{data}
			x="month"
			y="visits"
			series={[{ key: 'visits', color: 'var(--color-visits)' }]}
		/>
	</Chart.Container>
</div>
