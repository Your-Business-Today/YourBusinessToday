<script lang="ts">
	import AdminActionsMenu from '$lib/components/admin/AdminActionsMenu.svelte';
	import type { AdminUserSummary } from '$lib/server/admin/getAdminUserList';

	let { user }: { user: AdminUserSummary } = $props();

</script>

<li class="flex flex-wrap items-center justify-between gap-4 px-5 py-4">
	<div class="min-w-0">
		<p class="font-display break-all">
			{user.email}
			{#if user.isAdmin}
				<span class="ml-2 rounded bg-negative-ground px-2 py-0.5 text-xs text-negative">admin</span>
			{/if}
			{#if user.isStaff}
				<span class="ml-2 rounded bg-positive-ground px-2 py-0.5 text-xs text-positive">staff</span>
			{/if}
			{#if user.isRestricted}
				<span class="ml-2 rounded bg-caution-ground px-2 py-0.5 text-xs text-caution">
					restricted
				</span>
			{/if}
		</p>
	</div>
	<div class="flex items-center gap-3">
		<AdminActionsMenu {user} />
	</div>
</li>
