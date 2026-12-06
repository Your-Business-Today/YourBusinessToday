<script lang="ts">
	import { page } from '$app/state';
	import { primaryButtonClasses, quietButtonClasses } from '$lib/components/site/formStyles';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import FormErrorNote from '$lib/components/site/FormErrorNote.svelte';

	const notFound = 404;
	const pageError = $derived(page.error);
	const isNotFound = $derived(page.status === notFound);
	const heading = $derived(isNotFound ? 'That page is not here' : 'Something went wrong');
	const explanation = $derived(
		isNotFound
			? 'The link may be out of date, or the page may have moved.'
			: 'The problem has been recorded. If it keeps happening, quote the reference below when you get in touch.'
	);
</script>

<svelte:head>
	<title>{heading} — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-md flex-col gap-6 px-6 py-16">
	<div class="flex flex-col gap-2">
		<p class="font-figures text-xs text-ink-subtle">{page.status}</p>
		<PageTitle>{heading}</PageTitle>
		<p class="text-ink-muted">{explanation}</p>
	</div>
	{#if !isNotFound}
		<FormErrorNote message={pageError?.message ?? null} />
	{/if}
	<div class="flex flex-wrap gap-3">
		<a href="/" class={primaryButtonClasses}>Go to the home page</a>
		<button type="button" onclick={() => history.back()} class={quietButtonClasses}>Go back</button>
	</div>
</div>
