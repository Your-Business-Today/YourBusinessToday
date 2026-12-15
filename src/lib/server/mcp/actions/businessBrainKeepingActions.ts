import { pageKeepingLimits } from '$lib/data/businessBrainPageKeeping';
import { organisationField } from './businessBrainSchemas';
import { checkPage, retireBrainPage } from './businessBrainKeepingRuns';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, textField } from '../actionTypes';
import type { McpAction } from '../actionTypes';

const businessBrainModule = 'business_brain';
const pageField = textField('The page, by the pageId read_business_brain_index or search_business_brain gives');

const checkGuidance =
	'Run it when the person has read the page and says it still reads right, never by yourself: the date is their word that it is current. ' +
	'Name the owner role as a role in the business, such as Office manager, never a named person; left out, the role already named stays. ' +
	'A page that no longer reads right is revised with file_business_brain_page_revision first, then checked.';

const retireGuidance =
	'Retire a page that is stale, doubled or no longer true, on the person’s yes. Where another page now holds what it knew, revise that page first ' +
	'so nothing is lost, then give its id as foldedIntoPageId. Retiring dates the page and deletes nothing: it leaves search, the index and the ' +
	'chatbots, and read_business_brain_page still reads it with its history. A retired page is not brought back: file its subject again if it is needed.';

export const businessBrainKeepingActions: McpAction[] = [
	moduleAction(businessBrainModule, {
		name: 'mark_business_brain_page_checked',
		area: 'business_brain',
		audience: 'everyone',
		isWrite: true,
		summary: "date a page of an organisation's Your Business Brain as checked today, and name the role that owns it",
		guidance: checkGuidance,
		inputSchema: objectSchema(
			{
				organisationId: organisationField,
				pageId: pageField,
				ownerRole: textField(`The role in the business that keeps the page right, at most ${pageKeepingLimits.longestOwnerRole} characters`)
			},
			['organisationId', 'pageId']
		),
		run: checkPage
	}),
	moduleAction(businessBrainModule, {
		name: 'retire_business_brain_page',
		area: 'business_brain',
		audience: 'everyone',
		isWrite: true,
		summary: "retire a page of an organisation's Your Business Brain, folded into another page or alone: dated and kept, never deleted",
		guidance: retireGuidance,
		inputSchema: objectSchema(
			{
				organisationId: organisationField,
				pageId: pageField,
				foldedIntoPageId: textField('The page that took its knowledge in, by its pageId; leave out when it was not folded into one')
			},
			['organisationId', 'pageId']
		),
		run: retireBrainPage
	})
];
