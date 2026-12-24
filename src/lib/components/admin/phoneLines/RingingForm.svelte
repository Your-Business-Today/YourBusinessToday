<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { clientConfirmationChannelNames, clientConfirmationChannelsOffered } from '$lib/data/phoneLines/clientConfirmation';
	import type { PhoneLine } from '$lib/data/phoneLines/phoneLine';
	import { phoneLineFields, phoneLineInputPatterns, phoneLineLimits } from '$lib/data/phoneLines/phoneLineLimits';

	let { line }: { line: PhoneLine } = $props();

	const ringing = $derived(line.ringing);
</script>

<form method="POST" action="?/saveRinging" class="flex flex-col gap-4">
	<input type="hidden" name={phoneLineFields.lineCode} value={line.lineCode} />
	<FormField label="Ring the team for (seconds)" hint="Left empty, Ellie answers every call straight away.">
		<input
			type="number"
			name={phoneLineFields.ringSeconds}
			min={phoneLineLimits.shortestRingSeconds}
			max={phoneLineLimits.longestRingSeconds}
			step="1"
			value={ringing.ringSeconds ?? ''}
		/>
	</FormField>
	<div class="grid gap-4 sm:grid-cols-2">
		<FormField label="Office opens" hint="Monday to Friday, UK time.">
			<input type="time" name={phoneLineFields.opensAt} required value={ringing.opensAt} />
		</FormField>
		<FormField label="Office closes" hint="Bank holidays are closed.">
			<input type="time" name={phoneLineFields.closesAt} required value={ringing.closesAt} />
		</FormField>
	</div>
	<label class="flex items-start gap-2 text-sm text-ink-muted">
		<input type="checkbox" name={phoneLineFields.isCallOutLine} checked={ringing.isCallOutLine} />
		<span>A call-out line: ring the team at any hour, not only office hours, and text them every message Ellie takes</span>
	</label>
	<FormField label="After a call-out, tell the caller it was taken by" hint="An urgent call, or any message on a call-out line. Off until the company chooses.">
		<select name={phoneLineFields.clientConfirmation} value={ringing.clientConfirmation}>
			{#each clientConfirmationChannelsOffered as channel (channel)}
				<option value={channel}>{clientConfirmationChannelNames[channel]}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Review link" hint="Texted the day after a finished call-out to callers who agreed to it. Left empty, no review is asked for.">
		<input type="url" name={phoneLineFields.reviewLink} maxlength={phoneLineLimits.longestReviewLink} pattern={phoneLineInputPatterns.reviewLink} value={ringing.reviewLink ?? ''} />
	</FormField>
	<FormField label="How Ellie opens a missed call">
		<textarea name={phoneLineFields.missedCallGreeting} required maxlength={phoneLineLimits.longestMissedCallGreeting} rows="2"
			>{ringing.missedCallGreeting}</textarea
		>
	</FormField>
	<div class="grid gap-4 sm:grid-cols-2">
		<FormField label="Ellie's number id">
			<input name={phoneLineFields.voiceAgentNumberId} maxlength={phoneLineLimits.longestVoiceAgentId} pattern={phoneLineInputPatterns.voiceAgentId} value={ringing.voiceAgentNumberId ?? ''} />
		</FormField>
		<FormField label="Ellie's assistant id">
			<input name={phoneLineFields.voiceAgentAssistantId} maxlength={phoneLineLimits.longestVoiceAgentId} pattern={phoneLineInputPatterns.voiceAgentId} value={ringing.voiceAgentAssistantId ?? ''} />
		</FormField>
	</div>
	<div>
		<SubmitButton>Save how the line rings</SubmitButton>
	</div>
</form>
