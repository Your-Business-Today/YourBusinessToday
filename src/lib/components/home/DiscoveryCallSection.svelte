<script lang="ts">
	import DiscoveryCallButton from '../site/DiscoveryCallButton.svelte';
	import {
		discoveryCallInvitation,
		discoveryCallPromise,
		discoveryCallReadiness
	} from '$lib/data/discoveryCall';
	import { newsletterPath, newsletterSignUpLabel } from '$lib/data/newsletterSignUp';
</script>

<section class="mx-auto flex max-w-3xl flex-col items-center px-6 py-20 text-center md:py-28">
	<h2 class="font-display text-3xl leading-tight font-semibold md:text-5xl">
		{discoveryCallInvitation}<span class="text-action">.</span>
	</h2>
	<p class="mt-4 font-display text-xl text-ink md:text-2xl">{discoveryCallReadiness}</p>
	<p class="mx-auto mt-6 max-w-xl text-lg text-ink-muted">{discoveryCallPromise}</p>
	<DiscoveryCallButton isSolid class="mt-8" />
	<a
		href={newsletterPath}
		class="mt-4 text-sm text-ink-subtle underline underline-offset-4 transition hover:text-ink"
	>
		Not ready to talk? {newsletterSignUpLabel}, free
	</a>
</section>
