<script lang="ts">
	import DeclineForm from '$lib/components/signing/DeclineForm.svelte';
	import DocumentProse from '$lib/components/admin/documents/DocumentProse.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import SignatureForm from '$lib/components/signing/SignatureForm.svelte';
	import SignedFileView from '$lib/components/signing/SignedFileView.svelte';
	import { formatBritishDate } from '$lib/data/britishDate';
	import { signerPageNotice } from '$lib/projectDocuments/signing/signerPageWords';

	let { data } = $props();

	const notice = $derived(signerPageNotice(data.requestStanding, data.signerStanding));
</script>

<svelte:head>
	<title>{data.documentTitle} — to sign for {data.ownerName}</title>
	<meta name="robots" content="noindex" />
	<meta name="referrer" content="no-referrer" />
</svelte:head>

<div class="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-12">
	<div class="flex flex-col gap-2">
		<p class="text-sm text-ink-subtle">{data.ownerName} asks {data.signerName} to sign</p>
		<PageTitle>{data.documentTitle}</PageTitle>
		{#if data.message !== null}
			<p class="border-l-4 border-line-strong pl-3 text-ink-muted">{data.message}</p>
		{/if}
	</div>
	{#if notice !== null}
		<p class="rounded-md border border-line bg-surface p-4 text-ink">{notice}</p>
	{:else}
		<p class="rounded-md border border-line bg-surface p-4 text-ink">
			Read the document below, then sign at the foot of this page. This link works until the end of {formatBritishDate(data.expiresOn)}.
		</p>
	{/if}
	{#if data.documentHtml !== null}
		<DocumentProse documentHtml={data.documentHtml} />
	{:else if data.viewUrl !== null}
		<SignedFileView title={data.documentTitle} viewUrl={data.viewUrl} mimeType={data.mimeType} />
	{/if}
	{#if data.isTheirTurn}
		<SignatureForm signerName={data.signerName} ownerName={data.ownerName} />
		<DeclineForm />
	{/if}
</div>
