<script lang="ts">
	import { statusIconPaths, type StatusIconKind } from './statusIcons';

	let { kind, class: extraClasses = 'h-5 w-5' }: { kind: StatusIconKind; class?: string } = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" fill-rule="evenodd" class={`shrink-0 ${extraClasses}`} aria-hidden="true">
	<path d={statusIconPaths[kind]} />
</svg>
