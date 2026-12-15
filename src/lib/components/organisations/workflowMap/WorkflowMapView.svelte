<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import TabStrip from '$lib/components/workspace/TabStrip.svelte';
	import StationPanel from './StationPanel.svelte';
	import WorkflowMapPanel from './WorkflowMapPanel.svelte';
	import WorkflowMapTablePane from './WorkflowMapTablePane.svelte';
	import { drawnWorkflowMapsOf } from './drawnWorkflowMaps';
	import { estimatedTextWidth, loadedTextMeasure, type MeasureText } from '$lib/components/lineMap/layout/textMeasure';
	import { shownViewOf, workflowMapTabsOf, type WorkflowMapPane } from './workflowMapTabs';
	import { legendItemsOf, mapLabelOf } from './workflowMapLegend';
	import { mapChangesBetween } from './workflowMapChanges';
	import { mapStage, type MapStage } from '$lib/data/workflowMap/workflowMap';
	import { currentView, mapOfView } from '$lib/data/workflowMap/currentMap';
	import { stationDetailsOf } from './stationDetails';
	import type { MapQuestion } from '$lib/data/workflowMap/mapQuestions';
	import type { StationDomain } from '$lib/data/domainReading';
	import type { OrganisationWorkflowMaps } from '$lib/data/workflowMap/organisationWorkflowMaps';
	import type { WorkflowMapVersion } from '$lib/data/workflowMap/workflowMap';

	let {
		maps,
		openingStage,
		chosenStationKey,
		messages,
		stationDomain,
		organisationId,
		questions = null,
		belowStation
	}: {
		maps: OrganisationWorkflowMaps;
		openingStage: MapStage;
		chosenStationKey: string | null;
		messages: { chooseStation: string; noChanges: string };
		stationDomain: StationDomain;
		organisationId: string | null;
		questions?: MapQuestion[] | null;
		belowStation?: Snippet<[WorkflowMapVersion, string | null]>;
	} = $props();

	let measure: MeasureText = $state(estimatedTextWidth);
	let pickedPane: WorkflowMapPane | null = $state(null);
	let pickedStationKey: string | null = $state(null);

	onMount(() => {
		loadedTextMeasure().then((loaded) => (measure = loaded));
	});

	const drawn = $derived(drawnWorkflowMapsOf(maps, measure));
	const pane = $derived(pickedPane ?? openingStage);
	const shownView = $derived(shownViewOf(pane));
	const shownMap = $derived(shownView === null ? null : mapOfView(maps, shownView));
	const shownLineMap = $derived(shownView === null ? null : drawn.lineMaps[shownView]);
	const isReviewedHere = $derived(belowStation !== undefined && shownView !== currentView);
	const changes = $derived(mapChangesBetween(maps));
	const tabs = $derived(workflowMapTabsOf(maps, changes.length, questions?.length ?? null));
	const selectedStationKey = $derived(pickedStationKey ?? chosenStationKey);
	const surroundings = $derived({
		earlierMap: shownView === mapStage.before ? null : maps.before,
		colours: drawn.colours,
		productNames: maps.productNames,
		vocabulary: stationDomain.vocabulary
	});
	const details = $derived(
		shownMap === null || selectedStationKey === null ? null : stationDetailsOf(shownMap, surroundings, selectedStationKey)
	);

	function choosePane(key: string): void {
		pickedPane = key as WorkflowMapPane;
	}

	function chooseStation(stationKey: string): void {
		pickedStationKey = stationKey;
	}

	function openQuestionStation(stationKey: string): void {
		pickedPane = openingStage;
		pickedStationKey = stationKey;
	}
</script>

{#if tabs !== null}
	<nav aria-label="Workflow map">
		<TabStrip {tabs} bind:selectedKey={() => pane, choosePane} />
	</nav>
{/if}
{#if shownView !== null && shownLineMap !== null && shownMap !== null}
	<WorkflowMapPanel map={shownLineMap} label={mapLabelOf(shownView)} legendItems={legendItemsOf(shownMap)} layout={drawn.layout}
		drawnFrom={shownMap.sourceKind} selectedStationId={details?.key} onChooseStation={chooseStation} />
	{#if details !== null}
		<StationPanel {details} {stationDomain} {organisationId} />
	{/if}
	{#if isReviewedHere}
		{@render belowStation?.(shownMap, details?.key ?? null)}
	{:else if details === null}
		<p class="text-sm text-ink-subtle">{messages.chooseStation}</p>
	{/if}
{:else}
	<WorkflowMapTablePane {pane} {maps} {changes} questions={questions ?? []} noChangesMessage={messages.noChanges} onChooseStation={openQuestionStation} />
{/if}
