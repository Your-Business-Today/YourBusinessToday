<script lang="ts">
	import { picturePathOf, widestDrawn, type ApproachPicture } from '$lib/data/approaches/approachPicture';

	let { picture }: { picture: ApproachPicture } = $props();

	const drawnWidth = $derived(Math.min(picture.width, widestDrawn));
</script>

<a href={picture.link} target="_blank" rel="noopener" class="flex max-w-full flex-col gap-2 text-sm text-ink underline">
	<img src={picturePathOf(picture.file)} alt={picture.words} width={drawnWidth} class="h-auto max-w-full" />
	{picture.words}
</a>
