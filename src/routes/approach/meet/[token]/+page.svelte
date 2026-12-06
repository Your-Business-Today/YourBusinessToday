<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';
	import MeetingTimeChoice from '$lib/components/preOnboarding/MeetingTimeChoice.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import PreOnboardingQuestionFields from '$lib/components/preOnboarding/PreOnboardingQuestionFields.svelte';
	import { companyDetails } from '$lib/data/companyDetails';
	import { describeMeetingTime } from '$lib/data/preOnboarding/meetingSlots';
	import { preOnboardingQuestions } from '$lib/data/preOnboarding/preOnboardingQuestions';

	let { data, form } = $props();

	const bookedAt = $derived(form?.bookedAt ?? data.bookedAt);
	const given = $derived(form?.given ?? {});
	const greeting = $derived(data.firmName === '' ? 'Before we meet' : `Before we meet ${data.firmName}`);
</script>

<svelte:head>
	<title>Before we meet — {companyDetails.tradingName}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-12 sm:px-6 sm:py-20">
	<PageTitle>{greeting}</PageTitle>
	{#if bookedAt !== null}
		<p class="text-ink-muted">
			Thank you. We will meet on {describeMeetingTime(bookedAt)}, UK time, and come with what your answers say about your
			business. If the time stops suiting you, reply to our email.
		</p>
	{:else}
		<p class="text-ink-muted">
			A few questions about how the business runs today, about the business and its roles, never about anyone by name. Leave
			blank anything you would rather not answer. Then choose a time to meet.
		</p>
		<FormErrorNote message={form?.message ?? null} />
		<form method="POST" action="?/book" class="flex flex-col gap-6">
			{#each preOnboardingQuestions as question (question.number)}
				<PreOnboardingQuestionFields {question} {given} />
			{/each}
			<MeetingTimeChoice openSlots={data.openSlots} {given} />
			<Button type="submit" look="primary" size="large">Send my answers and book</Button>
		</form>
	{/if}
</div>
