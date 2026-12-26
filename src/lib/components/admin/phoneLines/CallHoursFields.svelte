<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { phoneLineFields } from '$lib/data/phoneLines/phoneLineLimits';
</script>

<div class="grid gap-4 sm:grid-cols-2">
	<FormField label="The receptionist may ring them from" hint="Where a receptionist answers the line. Left empty, it only takes messages for them.">
		<input type="time" name={phoneLineFields.passedOnFrom} />
	</FormField>
	<FormField label="Until" hint="UK time, Monday to Friday except bank holidays. Never on a day the line is closed.">
		<input type="time" name={phoneLineFields.passedOnUntil} />
	</FormField>
</div>
<label class="flex items-start gap-2 text-sm text-ink-muted">
	<input type="checkbox" name={phoneLineFields.isPassedOnEveryDay} />
	<span>At weekends and on bank holidays too, in the same hours</span>
</label>
