<script lang="ts">
	let { signedInAs }: { signedInAs: string } = $props();
</script>

<p
	title={signedInAs}
	class="truncate border-t border-line pt-4 text-center text-sm font-medium text-ink-subtle"
>
	{signedInAs}
</p>
