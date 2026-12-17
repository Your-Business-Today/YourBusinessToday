<script lang="ts">
	import { BannerTones, type BannerTone, type ProgrammeBanner } from '$lib/legacyArchives/jbb/programme/programmeBanner';

	let { banner }: { banner: ProgrammeBanner } = $props();

	const looks: Record<BannerTone, string> = {
		[BannerTones.slipped]: 'border-negative bg-negative-ground',
		[BannerTones.slipping]: 'border-line bg-surface',
		[BannerTones.holding]: 'border-positive bg-positive-ground',
		[BannerTones.unmeasured]: 'border-information bg-information-ground'
	};
	const { tone, headline, delayLines, footnote } = $derived(banner);
	const isSlipped = $derived(tone === BannerTones.slipped);
</script>

<div class={`rounded-md border px-4 py-3 ${looks[tone]}`}>
	<p class={`text-sm ${isSlipped ? 'font-semibold text-negative' : 'text-ink'}`}>{headline}</p>
	{#if delayLines.length > 0}
		<ul class="mt-2 space-y-1">
			{#each delayLines as line (line)}
				<li class="text-xs text-ink-muted">{line}</li>
			{/each}
		</ul>
	{/if}
	{#if footnote !== ''}
		<p class="mt-2 text-xs text-ink-subtle">{footnote}</p>
	{/if}
</div>
