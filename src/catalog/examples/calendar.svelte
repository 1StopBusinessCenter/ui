<!-- Adapted from upstream/docs/calendar.md; MIT, see THIRD_PARTY_NOTICES.md. -->
<script lang="ts">
	import { getLocalTimeZone, today, CalendarDate } from '@internationalized/date';
	import { Calendar } from '#lib/components/ui/calendar/index.js';
	let value = $state<CalendarDate | undefined>(new CalendarDate(2026, 11, 12));
</script>

<Calendar type="single" bind:value class="rounded-lg border" captionLayout="dropdown" />
