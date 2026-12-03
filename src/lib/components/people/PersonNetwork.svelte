<script lang="ts">
	import HandConnectionForm from '$lib/components/addAnything/HandConnectionForm.svelte';
	import NetworkSection from '$lib/components/network/NetworkSection.svelte';
	import type { HeldConnection } from '$lib/server/network/connectionRecord';
	import type { RouteShown } from '$lib/data/routeDisplay';

	let { personId, personName, connections, route }: { personId: string; personName: string; connections: HeldConnection[]; route: RouteShown | null } = $props();
</script>

<NetworkSection {connections} subjectId={personId} route={{ shown: route, subjectName: personName }} />
<HandConnectionForm {personId} />
