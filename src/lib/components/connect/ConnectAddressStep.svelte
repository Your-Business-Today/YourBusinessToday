<script lang="ts">
	import CopyTextButton from '$lib/components/site/CopyTextButton.svelte';
	import ConnectSection from './ConnectSection.svelte';
	import { connectSectionHeadings } from '$lib/data/connectYourClaude';
	import { publicConnectorAddress } from '$lib/onboarding/onboarding';
</script>

<ConnectSection stepNumber={1} heading={connectSectionHeadings.address}>
	<div class="flex flex-wrap items-center gap-3">
		<code class="min-w-0 font-mono text-sm wrap-anywhere text-ink">{publicConnectorAddress}</code>
		<CopyTextButton text={publicConnectorAddress} label="Copy" />
	</div>
</ConnectSection>
