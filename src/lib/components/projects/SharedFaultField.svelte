<script lang="ts">
	let { typeName }: { typeName: string } = $props();

	const productWord = $derived(typeName.toLowerCase());
</script>

<label class="flex items-start gap-2 text-sm text-ink">
	<input type="checkbox" name="sharedByType" value="true" class="mt-1" />
	<span>
		The fault is in what every {productWord} shares: raise this FIX on every active {productWord} at once, each in its own
		repository and naming the others.
	</span>
</label>
