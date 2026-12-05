<script lang="ts">
	import MobileMenuButton from '$lib/components/site/MobileMenuButton.svelte';
	import NavigationProgressLine from '$lib/components/site/NavigationProgressLine.svelte';
	import NotificationsBell from '$lib/components/site/NotificationsBell.svelte';
	import OutboxMailIcon from '$lib/components/site/OutboxMailIcon.svelte';
	import FrameMenu from './FrameMenu.svelte';
	import type { FrameView } from './frameView';
	import type { Snippet } from 'svelte';

	let {
		view,
		signedInAs,
		unreadNotificationCount,
		outboxSentCount = null,
		onOpenMenu,
		children
	}: {
		view: FrameView;
		signedInAs: string;
		unreadNotificationCount: number;
		outboxSentCount?: number | null;
		onOpenMenu: () => void;
		children?: Snippet;
	} = $props();

	const { trail } = $derived(view);
</script>

<header
	class="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-band-edge bg-band px-4 text-band-ink sm:px-6
		print:hidden"
>
	<div class="flex md:hidden">
		<MobileMenuButton onOpen={onOpenMenu} />
	</div>
	<nav aria-label="Where you are" class="flex min-w-0 flex-1 items-center gap-2 font-display text-sm">
		{#each trail.crumbs as crumb (crumb.href)}
			<a href={crumb.href} class="hidden max-w-56 truncate text-band-muted transition hover:text-band-ink sm:block">
				{crumb.label}
			</a>
			<span aria-hidden="true" class="hidden text-band-muted sm:block">/</span>
		{/each}
		{#if trail.heading !== null}
			<p aria-current="page" class="truncate font-semibold text-band-ink">{trail.heading}</p>
		{/if}
		{@render children?.()}
	</nav>
	{#if outboxSentCount !== null}
		<OutboxMailIcon sentCount={outboxSentCount} />
	{/if}
	<NotificationsBell unreadCount={unreadNotificationCount} />
	<FrameMenu links={view.menuLinks} {signedInAs} signOutPath={view.signOutPath} />
	<NavigationProgressLine />
</header>
