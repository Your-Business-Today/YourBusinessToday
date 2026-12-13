<script lang="ts">
	import SubmitButton from '$lib/components/site/SubmitButton.svelte';
	import { headerButtonClasses } from '$lib/components/workspace/workspaceStyles';

	let { portalName, homeHref, signedInAs }: { portalName: string; homeHref: string; signedInAs: string } = $props();
</script>

<header class="border-b border-line bg-page print:hidden">
	<div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
		<a href={homeHref} class="flex min-w-0 flex-col">
			<span class="truncate font-display text-lg font-bold text-ink">{portalName}</span>
			<span class="text-xs text-ink-subtle">The archive: read only, kept in Your Business Today</span>
		</a>
		<div class="flex min-w-0 items-center gap-3">
			<span class="truncate text-sm text-ink-subtle">{signedInAs}</span>
			<form method="POST" action="/account?/signOut">
				<SubmitButton class={headerButtonClasses}>Sign out</SubmitButton>
			</form>
		</div>
	</div>
</header>
