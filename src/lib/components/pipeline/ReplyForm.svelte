<script lang="ts">
	import { enhance } from '$app/forms';
	import Button from '$lib/components/site/Button.svelte';
	import FormField from '$lib/components/site/FormField.svelte';
	import { FormTracker } from '$lib/client/formTracker.svelte';
	import { preOnboardingLimits, replyInterest } from '$lib/data/preOnboarding/preOnboardingRules';

	let { companyNumber, toEmail }: { companyNumber: string; toEmail: string } = $props();

	const tracker = new FormTracker();
</script>

<form method="POST" action="?/recordReply" use:enhance={tracker.submit()} class="flex flex-col gap-3 p-6">
	<h3 class="font-display text-xs font-semibold tracking-widest text-chalk-subtle uppercase">They replied</h3>
	<input type="hidden" name="companyNumber" value={companyNumber} />
	<FormField label="From">
		<input type="email" name="fromEmail" value={toEmail} required />
	</FormField>
	<FormField label="They">
		<select name="interest" required>
			<option value={replyInterest.interested}>Want to hear more</option>
			<option value={replyInterest.notInterested}>Said no, or asked us to stop</option>
		</select>
	</FormField>
	<FormField label="What they said" hint={`At most ${preOnboardingLimits.longestReplySummary} characters.`}>
		<textarea name="summary" rows="3" maxlength={preOnboardingLimits.longestReplySummary} required></textarea>
	</FormField>
	<div>
		<Button type="submit" look="primary" isSaving={tracker.isSaving} savingLabel="Recording…">Record the reply</Button>
	</div>
</form>
