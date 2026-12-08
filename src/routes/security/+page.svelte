<script lang="ts">
	import LegalSections from '$lib/components/site/LegalSections.svelte';
	import { trustAndSecurityPage } from '$lib/data/trustAndSecurity/trustAndSecurityPage';
</script>

<svelte:head>
	<title>{trustAndSecurityPage.title} — Your Business Today</title>
	<meta name="description" content={trustAndSecurityPage.metaDescription} />
	<meta name="robots" content="noindex" />
</svelte:head>

<article class="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-16">
	<p class="font-display text-sm text-action">Draft for YBT staff, not yet public</p>
	<h1 class="font-display text-4xl leading-tight font-medium">{trustAndSecurityPage.title}</h1>
	<p class="text-sm text-ink-subtle">Last updated {trustAndSecurityPage.lastUpdatedOn}</p>
	<LegalSections sections={trustAndSecurityPage.sections} />
</article>
