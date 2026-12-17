<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { sendOnFields } from '$lib/data/approaches/sendOnDay';
	import { ukToday } from '$lib/data/ukClock';

	const today = ukToday();
</script>

<FormField label="Send from (UK day)" hint="Empty: the next sending">
	<input type="date" name={sendOnFields.date} min={today} />
</FormField>
<FormField label="At" hint="Empty: 9am">
	<input type="time" name={sendOnFields.time} />
</FormField>
