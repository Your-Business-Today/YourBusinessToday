<script lang="ts">
	import LineIcon from '$lib/components/site/LineIcon.svelte';
	import type { PersonLink } from '$lib/server/people/getLinksForPeople';

	let { link }: { link: PersonLink } = $props();
</script>

<li class="flex items-center gap-1 rounded-full border border-line pl-3 text-xs">
	<a href={link.url} target="_blank" rel="noreferrer" class="text-ink-muted hover:text-negative">
		{link.label}
	</a>
	<form method="POST" action="?/removeLink">
		<input type="hidden" name="linkId" value={link.id} />
		<button
			type="submit"
			aria-label={`Remove ${link.label}`}
			class="inline-flex items-center gap-1 px-2 py-1 text-ink-faint hover:text-negative"
		>
			<LineIcon kind="close" class="h-4 w-4 shrink-0" />
		</button>
	</form>
</li>
