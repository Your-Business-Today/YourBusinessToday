<script lang="ts">
	import CallOutStepForms from '$lib/components/callOuts/CallOutStepForms.svelte';
	import FormOutcomeNote from '$lib/components/site/FormOutcomeNote.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { formatUkDateTime } from '$lib/data/britishDate';
	import { ukLocalNumber } from '$lib/data/phoneLines/callReportWords';

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Call-out — {data.companyName}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto flex max-w-xl flex-col gap-6 px-4 py-12 sm:px-6 sm:py-20">
	<PageTitle>Call-out for {data.companyName}</PageTitle>
	<p class="text-sm text-ink-faint">Taken {formatUkDateTime(data.takenAt)}. You are {data.engineerName}.</p>
	<FormOutcomeNote message={form?.message} />
	<p class="font-semibold text-ink">{data.standingSentence}</p>
	{#if data.message === ''}
		<p class="text-ink-muted">The details of this call-out are no longer kept.</p>
	{:else}
		<p class="text-ink-muted">{data.message}</p>
	{/if}
	{#if data.callerNumber !== null}
		<a href={`tel:${data.callerNumber}`} class="text-ink underline">Ring the caller on {ukLocalNumber(data.callerNumber)}</a>
	{/if}
	<CallOutStepForms standing={data.standing} isTheirs={data.isTheirs} />
</div>
