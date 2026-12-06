<script lang="ts">
	import { portalScreenSize, type PortalScreen } from '$lib/data/portalScreens';

	let { screen }: { screen: PortalScreen } = $props();
</script>

<figure class="flex flex-col gap-4">
	<a href={screen.imageUrl} target="_blank" rel="noreferrer" class="block">
		<img
			src={screen.imageUrl}
			alt="The {screen.title} screen of the construction company's portal, on invented data"
			width={portalScreenSize.width}
			height={portalScreenSize.height}
			loading="lazy"
			class="w-full rounded-md border border-line transition hover:border-line-strong"
		/>
	</a>
	<figcaption>
		<h3 class="font-display text-lg font-medium">{screen.title}</h3>
		<p class="mt-1 text-ink-muted">{screen.description}</p>
	</figcaption>
</figure>
