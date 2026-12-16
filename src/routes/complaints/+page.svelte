<script lang="ts">
	import LegalArticle from '$lib/components/site/LegalArticle.svelte';
	import { complaintsProcedure } from '$lib/data/complaintsProcedure';
</script>

<svelte:head>
	<title>{complaintsProcedure.title} — Your Business Today</title>
	<meta name="description" content={complaintsProcedure.metaDescription} />
</svelte:head>

<LegalArticle legalDocument={complaintsProcedure} />
