<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { companyDetails } from '$lib/data/companyDetails';

	let { data, form } = $props();

	const hasOptedOut = $derived(form?.hasOptedOut === true || data.hasOptedOut);
</script>

<svelte:head>
	<title>Stop emails — Your Business Today</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto flex max-w-xl flex-col gap-6 px-6 py-20">
	<PageTitle>Stop emails from us</PageTitle>
	{#if hasOptedOut}
		<p class="text-ink-muted">Done. {companyDetails.tradingName} will not email your business again.</p>
	{:else}
		<p class="text-ink-muted">
			We wrote to your business about how {companyDetails.tradingName} might help. If you would rather we did not write
			again, press the button and we never will.
		</p>
		<form method="POST" action="?/stop">
			<Button type="submit" look="primary" size="large">Stop emails from us</Button>
		</form>
	{/if}
</div>
