<script lang="ts">
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import { primaryButtonClasses } from '$lib/components/account/accountFormStyles';
	import { emailLinkFields } from '$lib/data/emailLinkFields';

	let { data } = $props();

	const { link } = $derived(data);
</script>

<svelte:head>
	<title>Continue — Your Business Today</title>
</svelte:head>

<div class="mx-auto flex max-w-md flex-col gap-6 px-6 py-16">
	<div class="flex flex-col gap-2">
		<PageTitle>Continue to Your Business Today</PageTitle>
		<p class="text-ink-muted">Press Continue to carry on from the link we emailed you.</p>
	</div>
	<form method="POST" action="?/confirm" class="flex flex-col gap-4">
		<input type="hidden" name={emailLinkFields.tokenHash} value={link.tokenHash} />
		<input type="hidden" name={emailLinkFields.linkType} value={link.linkType} />
		<input type="hidden" name={emailLinkFields.next} value={link.next ?? ''} />
		<button type="submit" class={primaryButtonClasses}>Continue</button>
	</form>
</div>
