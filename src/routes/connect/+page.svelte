<script lang="ts">
	import ConnectAddressStep from '$lib/components/connect/ConnectAddressStep.svelte';
	import ConnectNoClaudeYet from '$lib/components/connect/ConnectNoClaudeYet.svelte';
	import ConnectPlanStep from '$lib/components/connect/ConnectPlanStep.svelte';
	import ConnectPromptStep from '$lib/components/connect/ConnectPromptStep.svelte';
	import PageMeta from '$lib/components/site/PageMeta.svelte';
	import PageTitle from '$lib/components/site/PageTitle.svelte';
	import {
		connectYourClaudeIntroduction,
		connectYourClaudePath,
		connectYourClaudeTitle
	} from '$lib/data/connectYourClaude';

	const pageTitle = `${connectYourClaudeTitle} | Your Business Today`;
</script>

<PageMeta title={pageTitle} description={connectYourClaudeIntroduction} path={connectYourClaudePath} />

<div class="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16">
	<div class="flex flex-col gap-4">
		<p class="font-display text-sm text-action">Start on your own</p>
		<PageTitle>{connectYourClaudeTitle}</PageTitle>
		<p class="max-w-prose text-ink-muted">{connectYourClaudeIntroduction}</p>
	</div>
	<ConnectAddressStep />
	<ConnectPlanStep />
	<ConnectPromptStep />
	<ConnectNoClaudeYet />
</div>
