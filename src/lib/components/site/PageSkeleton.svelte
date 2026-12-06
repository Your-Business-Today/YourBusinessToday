<div role="status" aria-label="Loading the page" class="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6">
	<span class="block h-7 w-1/3 animate-skeleton-breath rounded bg-raised" aria-hidden="true"></span>
	<div class="grid grid-cols-2 gap-4 md:grid-cols-4" aria-hidden="true">
		{#each { length: 4 } as _, index (index)}
			<span class="block h-20 animate-skeleton-breath rounded-md border border-line bg-surface"></span>
		{/each}
	</div>
	<div class="flex flex-col gap-3 rounded-md border border-line bg-surface p-6" aria-hidden="true">
		{#each { length: 6 } as _, index (index)}
			<span class={`block h-3.5 animate-skeleton-breath rounded bg-raised ${index % 2 === 0 ? 'w-11/12' : 'w-3/4'}`}></span>
		{/each}
	</div>
</div>
