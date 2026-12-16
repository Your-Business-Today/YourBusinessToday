<script lang="ts">
	import LegalArticle from '$lib/components/site/LegalArticle.svelte';

	let { data } = $props();

	const trustAndSecurityPage = $derived(data.trustAndSecurityPage);
</script>

<svelte:head>
	<title>{trustAndSecurityPage.title} — Your Business Today</title>
	<meta name="description" content={trustAndSecurityPage.metaDescription} />
	<meta name="robots" content="noindex" />
</svelte:head>

<LegalArticle legalDocument={trustAndSecurityPage} eyebrow="Draft for YBT staff, not yet public" />
