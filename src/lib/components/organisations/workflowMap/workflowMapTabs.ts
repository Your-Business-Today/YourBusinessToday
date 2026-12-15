import { mapStage, type MapStage } from '$lib/data/workflowMap/workflowMap';
import { mapOfView, mapViewNames, mapViews, type MapView } from '$lib/data/workflowMap/currentMap';
import { peopleInTheLoopOf } from '$lib/data/workflowMap/peopleInTheLoop';
import { productsOnTheMap } from '$lib/data/workflowMap/productsOnTheMap';
import { workflowsToday } from '$lib/data/workflowMap/mapWorkflows';
import type { OrganisationWorkflowMaps } from '$lib/data/workflowMap/organisationWorkflowMaps';
import type { Tab } from '$lib/components/workspace/TabStrip.svelte';

/** The panes that show a table rather than a map: the workflows, what changes, the products, the people in the loop and the open questions. */
export const tablePanes = ['workflows', 'changes', 'products', 'people', 'questions'] as const;
export type WorkflowMapTable = (typeof tablePanes)[number];

/** What the page's one row of tabs shows: the Before, the Current, the AI-first, or one of the tables. */
export type WorkflowMapPane = MapView | WorkflowMapTable;

export const workflowsPane = 'workflows' satisfies WorkflowMapPane;

export const changesPane = 'changes' satisfies WorkflowMapPane;

export const productsPane = 'products' satisfies WorkflowMapPane;

export const peoplePane = 'people' satisfies WorkflowMapPane;

export const questionsPane = 'questions' satisfies WorkflowMapPane;

const tableTabLabels: Record<WorkflowMapTable, string> = {
	workflows: 'Workflows',
	changes: 'What changes',
	products: 'Products',
	people: 'People in the loop',
	questions: 'Questions'
};

/** The map the page opens on: today's, which is the After when one is filed, else the Before; none before the first filing. */
export function openingStageOf(maps: OrganisationWorkflowMaps): MapStage | null {
	if (maps.after !== null) return mapStage.after;
	if (maps.before !== null) return mapStage.before;
	return null;
}

/** Whether the page compares a Before with an After. */
export function isComparing(maps: OrganisationWorkflowMaps): boolean {
	return maps.before !== null && maps.after !== null;
}

/** The row of tabs: each map filed, Current once an AI-first map is, Workflows once any map is, What changes when there are two, Products and People in the loop once an After is filed, and Questions where the page asks them; none for one tab. */
export function workflowMapTabsOf(maps: OrganisationWorkflowMaps, changeCount: number, questionCount: number | null): Tab[] | null {
	const shownViews = mapViews.filter((view) => mapOfView(maps, view) !== null);
	const stageTabs = shownViews.map((view) => ({ key: view, label: mapViewNames[view], count: null }));
	const workflowsTabs = shownViews.length === 0 ? [] : [tableTab(workflowsPane, workflowsToday(maps).length)];
	const changesTabs = isComparing(maps) ? [tableTab(changesPane, changeCount)] : [];
	const afterTabs = maps.after === null ? [] : afterTabsOf(maps);
	const questionsTabs = questionCount === null ? [] : [tableTab(questionsPane, questionCount)];
	const tabs = [...stageTabs, ...workflowsTabs, ...changesTabs, ...afterTabs, ...questionsTabs];
	return tabs.length > 1 ? tabs : null;
}

function afterTabsOf(maps: OrganisationWorkflowMaps): Tab[] {
	return [tableTab(productsPane, productsOnTheMap(maps).length), tableTab(peoplePane, peopleInTheLoopOf(maps).length)];
}

function tableTab(pane: WorkflowMapTable, count: number): Tab {
	return { key: pane, label: tableTabLabels[pane], count };
}

/** Whether a pane shows one of the tables. */
export function isTablePane(pane: WorkflowMapPane): pane is WorkflowMapTable {
	return (tablePanes as readonly string[]).includes(pane);
}

/** The map a pane draws, or null for a table. */
export function shownViewOf(pane: WorkflowMapPane): MapView | null {
	if (isTablePane(pane)) return null;
	return pane;
}
