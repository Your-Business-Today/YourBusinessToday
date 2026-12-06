<script lang="ts">
	import { isPersonalProject, personalProjectLabel } from '$lib/data/personalProject';

	let {
		organisationId,
		organisationName
	}: { organisationId: string | null; organisationName: string } = $props();

	const badgeClasses =
		'inline-block max-w-full truncate rounded border border-line px-2.5 py-0.5 font-display text-xs text-ink-subtle';
</script>

{#if isPersonalProject(organisationId)}
	<span title="Only you and the people you invite are on this project" class={badgeClasses}>
		{personalProjectLabel}
	</span>
{:else if organisationName !== ''}
	<a
		href={`/organisations/${organisationId}`}
		title={`For ${organisationName}`}
		class={`${badgeClasses} transition hover:border-action hover:text-action`}
	>
		{organisationName}
	</a>
{/if}
