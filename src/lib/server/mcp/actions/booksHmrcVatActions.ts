import { ukClockAt } from '$lib/data/ukClock';
import { readVatObligationsFromHmrc } from '$lib/server/books/hmrc/readVatObligationsFromHmrc';
import { findVatObligations } from '$lib/server/books/hmrc/vatObligations';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, type McpAction } from '../actionTypes';
import { fraudPreventionFactsOf, hmrcConnectionFields, hmrcConnectionRequired, hmrcGuidance } from './hmrcConnectionInput';
import { answerOrRefusal, booksRefusalOpenings } from './booksAnswer';
import { booksOrganisationField } from './booksFields';
import { describeVatObligations } from './describeVatObligations';

export const booksHmrcVatActions: McpAction[] = [
	moduleAction('books', {
		name: 'list_vat_obligations',
		area: 'books',
		audience: 'everyone',
		isWrite: false,
		summary: 'list the VAT periods HMRC expects a return for, open and fulfilled, as HMRC last gave them to the books',
		guidance: hmrcGuidance,
		inputSchema: objectSchema({ organisationId: booksOrganisationField }, ['organisationId']),
		run: async (caller, _input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () =>
				describeVatObligations(organisation.name, await findVatObligations(caller.supabase, organisation.id))
			)
	}),
	moduleAction('books', {
		name: 'read_vat_obligations_from_hmrc',
		area: 'books',
		audience: 'everyone',
		isWrite: true,
		summary: "read an organisation's VAT obligations for the last year from HMRC and keep them in its books",
		guidance: hmrcGuidance,
		inputSchema: objectSchema(
			{ organisationId: booksOrganisationField, ...hmrcConnectionFields },
			['organisationId', ...hmrcConnectionRequired]
		),
		run: async (caller, input, organisation) =>
			answerOrRefusal(booksRefusalOpenings.reading, async () => {
				const facts = fraudPreventionFactsOf(input, caller.accountId);
				const today = ukClockAt(new Date()).date;
				const obligations = await readVatObligationsFromHmrc(caller.supabase, organisation.id, facts, today);
				return describeVatObligations(organisation.name, obligations);
			})
	})
];

