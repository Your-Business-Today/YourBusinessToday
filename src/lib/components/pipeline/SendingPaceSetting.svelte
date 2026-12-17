<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import SendingOptionRow from './SendingOptionRow.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { dailyPaceField, dailyPaceLimits, describeDailyPace } from '$lib/data/approaches/sendingPace';
	import { inputClasses } from '$lib/components/site/formStyles';

	let { dailyPace }: { dailyPace: number | null } = $props();

	const tracker = new FormTracker();
	const title = $derived(dailyPace === null ? 'No pace set' : `Pace: ${dailyPace} a day`);
	const description = $derived(`${describeDailyPace(dailyPace)} Leave it empty to go up to the limit.`);
</script>

<SendingOptionRow {title} {description}>
	<form method="POST" action="?/pace" use:enhance={tracker.submit()} class="flex items-center gap-2">
		<label class="flex items-center gap-1 text-xs text-ink-subtle">
			A day
			<input type="number" name={dailyPaceField} min={dailyPaceLimits.fewest} max={dailyPaceLimits.most} step="1" value={dailyPace ?? ''} class={['w-20', inputClasses]} />
		</label>
		<Button type="submit" look="secondary" isSaving={tracker.isSaving} isSaved={tracker.isSaved} savingLabel="Setting…">Set the pace</Button>
	</form>
</SendingOptionRow>
