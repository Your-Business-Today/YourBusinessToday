import { businessBrainPartNames } from '$lib/data/businessBrainRules';
import { clientIdField, describeVisitorStanding, withPortalVisitor } from '../portalVisitorAccess';
import { describeBusinessBrainIndex } from './businessBrainListings';
import { factsSection, sourceSection } from './businessBrainPageSections';
import { objectSchema, readText, textField } from '../actionTypes';
import { readBrainOfClient, readBrainPageOfClient } from '$lib/server/portal/leadView/readClientBrain';
import { validateRecordId } from '$lib/data/isUuid';
import type { BusinessBrainDoor } from './businessBrainDoor';
import type { BusinessBrainPageRead } from '$lib/server/businessBrain/readBusinessBrainPageWhole';
import type { McpAction } from '../actionTypes';
import type { PortalVisitor } from '$lib/portal/portalVisitor';

const readMyPageAction = 'read_my_knowledge_page';
export const noSuchPageOfYours = 'Your business brain holds no page by that pageId. list_my_knowledge_pages lists every page with its id.';

/** A client contact's own brain, read as their portal shows it. */
export const portalBrainActions: McpAction[] = [
	{
		name: 'list_my_knowledge_pages',
		area: 'support',
		audience: 'everyone',
		isWrite: false,
		summary:
			'for a client contact: what Your Business Today has written down about your business, every page listed by part with its id, ' +
			'as the brain in your portal lists them',
		inputSchema: objectSchema({ clientId: clientIdField }),
		run: async (caller, input) => withPortalVisitor(caller, input, readMyBrain)
	},
	{
		name: readMyPageAction,
		area: 'support',
		audience: 'everyone',
		isWrite: false,
		summary: 'for a client contact: one page of your business brain, whole, with where its words came from',
		inputSchema: objectSchema({ clientId: clientIdField, pageId: textField('The page id, as list_my_knowledge_pages gives it') }, ['pageId']),
		run: async (caller, input) => withPortalVisitor(caller, input, (visitor) => readMyBrainPage(visitor, readText(input, 'pageId')))
	}
];

function doorOf(visitor: PortalVisitor): BusinessBrainDoor {
	return { brainName: `The business brain of ${visitor.organisationName}`, readPageAction: readMyPageAction };
}

async function readMyBrain(visitor: PortalVisitor): Promise<string> {
	const brain = await readBrainOfClient(visitor.clientId);
	const index = brain ?? { entries: [], pageCount: 0 };
	return `${describeVisitorStanding(visitor)}\n\n${describeBusinessBrainIndex(doorOf(visitor), index)}`;
}

async function readMyBrainPage(visitor: PortalVisitor, pageId: string): Promise<string> {
	const idRefusal = validateRecordId('pageId', pageId);
	if (idRefusal !== null) return idRefusal;
	const page = await readBrainPageOfClient(visitor.clientId, pageId);
	if (page === null) return noSuchPageOfYours;
	return describeMyPage(page);
}

function describeMyPage(page: BusinessBrainPageRead): string {
	const partName = businessBrainPartNames[page.partKind];
	const summary = page.summary === '' ? [] : ['', `> ${page.summary}`];
	return [`# ${page.title}`, `${partName} · page id ${page.pageId}`, ...summary, '', page.body, ...factsSection(page.facts), ...sourceSection(page.source)].join('\n');
}
