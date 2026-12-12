<script lang="ts">
	import Button from '$lib/components/site/Button.svelte';
	import DashboardPanel from '$lib/components/workspace/DashboardPanel.svelte';
	import TeamCalendarTable from '$lib/components/staff/TeamCalendarTable.svelte';
	import WorkspaceHeader from '$lib/components/workspace/WorkspaceHeader.svelte';
	import { bankHolidaysInWords, calendarIntroduction } from '$lib/components/staff/calendarWords';
	import { calendarTitle } from '$lib/components/staff/absenceWords';
	import { staffTitle } from '$lib/components/staff/staffWords';
	import { describeMonth } from '$lib/data/books/monthKey';
	import { rowsOfPeopleOff } from '$lib/data/staff/absence/teamCalendar';
	import { organisationCrumbsFor } from '$lib/components/organisations/organisationCrumbs';
	import { workspaceBodyClasses } from '$lib/components/workspace/workspaceStyles';

	let { data } = $props();

	const { staffOrganisation: organisation, calendar, previousMonth, nextMonth } = $derived(data);
	const registerHref = $derived(`/organisations/${organisation.id}/staff`);
	const crumbs = $derived([...organisationCrumbsFor(organisation), { label: staffTitle, href: registerHref }]);
	const awayRows = $derived(rowsOfPeopleOff(calendar));
	const monthHref = (month: string) => `${registerHref}/calendar?month=${month}`;
</script>

<svelte:head>
	<title>{calendarTitle} — {organisation.name} — Your Business Today</title>
</svelte:head>

<WorkspaceHeader {crumbs} title={calendarTitle}>
	<p class="text-sm text-ink-subtle">{calendarIntroduction}</p>
</WorkspaceHeader>

<div class={workspaceBodyClasses}>
	<div class="flex flex-wrap items-center gap-2">
		<Button href={monthHref(previousMonth)}>Previous month</Button>
		<Button href={monthHref(nextMonth)}>Next month</Button>
	</div>
	<DashboardPanel title={describeMonth(calendar.month)} count={awayRows.length}>
		<TeamCalendarTable rows={awayRows} />
	</DashboardPanel>
	<p class="text-sm">{bankHolidaysInWords(calendar.days)}</p>
</div>
