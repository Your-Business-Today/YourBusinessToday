<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { newsletterName, newsletterPath } from '$lib/data/newsletterSignUp';

	let { data, form } = $props();

	const hasLeft = $derived(form?.hasLeft === true || data.hasLeft);
</script>

<svelte:head>
	<title>Leave {newsletterName} — Your Business Today</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto flex max-w-xl flex-col gap-6 px-6 py-20">
	<PageTitle>Leave {newsletterName}</PageTitle>
	{#if hasLeft}
		<p class="text-chalk-muted">
			Done. You are off the list and {newsletterName} will not come to you again. Changed your mind?
			<a href={newsletterPath} class="text-chalk underline">Sign up again</a>.
		</p>
	{:else}
		<p class="text-chalk-muted">Press the button and {newsletterName} stops coming to you. Nothing else to fill in.</p>
		<form method="POST">
			<Button type="submit" look="primary" size="large">Take me off the list</Button>
		</form>
	{/if}
</div>
