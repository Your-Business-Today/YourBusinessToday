<script lang="ts">
	import TodoView from '$lib/components/legacyArchive/jbbTodos/TodoView.svelte';

	let { data } = $props();
</script>

<TodoView page={data} />
