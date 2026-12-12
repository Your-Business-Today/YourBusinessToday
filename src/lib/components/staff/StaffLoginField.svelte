<script lang="ts">
	import FormField from '$lib/components/site/FormField.svelte';
	import { noLogin } from './staffWords';
	import type { StaffLogin } from '$lib/data/staff/staffDetails';

	let { logins }: { logins: StaffLogin[] } = $props();
</script>

<FormField label="Their login" hint="Linked once; someone without one is kept all the same">
	<select name="accountId">
		<option value="">{noLogin}</option>
		{#each logins as login (login.id)}
			<option value={login.id}>{login.name}</option>
		{/each}
	</select>
</FormField>
