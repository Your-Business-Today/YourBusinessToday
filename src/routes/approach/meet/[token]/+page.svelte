<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import MeetingTimeChoice from '$lib/components/preOnboarding/MeetingTimeChoice.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import TapCardForm from '$lib/components/preOnboarding/TapCardForm.svelte';
	import { companyDetails } from '$lib/data/companyDetails';
	import { describeMeetingTime } from '$lib/data/preOnboarding/meetingSlots';

	let { data, form } = $props();

	const savedNote = 'Saved. Open the same link from our email to carry on where you left off.';

	const bookedAt = $derived(form?.bookedAt ?? data.bookedAt);
	const given = $derived(form?.given ?? data.saved);
	const outcome = $derived(form?.message ?? (form?.isSaved ? savedNote : undefined));
	const greeting = $derived(data.firmName === '' ? 'Before we meet' : `Before we meet ${data.firmName}`);
</script>

<svelte:head>
	<title>Before we meet — {companyDetails.tradingName}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-12 sm:px-6 sm:py-20">
	<PageTitle>{greeting}</PageTitle>
	<FormOutcomeNote message={outcome} />
	{#if data.isAnswered}
		<p class="text-ink-muted">Thanks. We'll use your answers to sketch how your business could run with more time back, and show you when we meet.</p>
		{#if bookedAt !== null}
			<p class="text-ink-muted">We will meet on {describeMeetingTime(bookedAt)}, UK time. If the time stops suiting you, reply to our email.</p>
		{:else}
			<form method="POST" action="?/book" class="flex flex-col gap-6">
				<MeetingTimeChoice openSlots={data.openSlots} {given} isRequired />
				<Button type="submit" look="primary" size="large">Book the meeting</Button>
			</form>
		{/if}
	{:else}
		<p class="text-ink-muted">
			About five minutes, one tap a question. "Not sure" is a fine answer. Please don't send client names or personal details yet. We
			only ask for those once our first terms are agreed.
		</p>
		<TapCardForm openSlots={data.openSlots} {given} hasMeeting={bookedAt !== null} />
	{/if}
</div>
