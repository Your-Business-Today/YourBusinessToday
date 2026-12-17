<script lang="ts">
	import { sendOnFields } from '$lib/data/approaches/sendOnDay';
	import { ukToday } from '$lib/data/ukClock';
	import { inputClasses } from '$lib/components/site/formStyles';

	const today = ukToday();
</script>

<label class="flex items-center gap-1 text-xs text-ink-subtle">
	Send from
	<input type="date" name={sendOnFields.date} min={today} class={inputClasses} />
</label>
<label class="flex items-center gap-1 text-xs text-ink-subtle">
	at
	<input type="time" name={sendOnFields.time} class={inputClasses} />
</label>
