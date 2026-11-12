<!-- Adapted from upstream/docs/range-calendar.md; MIT, see THIRD_PARTY_NOTICES.md. -->
<script lang="ts">
	import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date';
	import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';
	const start = new CalendarDate(2026, 11, 12);
	const end = start.add({ days: 7 });
	let value = $state({
		start,
		end
	});
</script>

<RangeCalendar bind:value class="rounded-md border" />
