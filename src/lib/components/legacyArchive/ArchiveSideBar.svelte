<script lang="ts">
	import NavGroupHeading from '$lib/components/site/NavGroupHeading.svelte';
	import type { ArchiveNavigationFolder } from '$lib/legacyArchives/jbb/jbbArchiveNavigation';

	let { folders, homeHref, isHome }: { folders: ArchiveNavigationFolder[]; homeHref: string; isHome: boolean } = $props();

	const toneFor = (isCurrent: boolean) => (isCurrent ? 'border-action bg-page font-semibold text-ink' : 'border-transparent text-ink-subtle');
	const linkClasses = 'block truncate rounded border-l-[3px] px-3 py-2 text-sm hover:bg-raised hover:text-ink';
</script>

<nav aria-label="The archive's pages" class="flex flex-col gap-4 py-4">
	<a href={homeHref} aria-current={isHome ? 'page' : undefined} class="{linkClasses} {toneFor(isHome)}">Home</a>
	{#each folders as folder (folder.label)}
		<div>
			<NavGroupHeading label={folder.label} />
			<ul class="flex flex-col">
				{#each folder.links as link (link.href)}
					<li>
						<a href={link.href} aria-current={link.isCurrent ? 'page' : undefined} class="{linkClasses} {toneFor(link.isCurrent)}">
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/each}
</nav>
