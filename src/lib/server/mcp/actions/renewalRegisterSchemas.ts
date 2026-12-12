import { renewalEntryLimits, renewalHolders, renewalKinds } from '$lib/data/renewalsRegister/renewalEntryRules';
import { mostEntriesCleared } from '$lib/server/renewalsRegister/clearOutOfDateEntries';
import { textField } from '../actionTypes';

export const registerEntryIdField = textField("The row's id, as read_renewals_register gives it as entryId");

export const renewalEntryFields = {
	kind: { type: 'string', enum: [...renewalKinds], description: 'What it is: insurance, accreditation, membership, vehicle_tax, mot or software_subscription' },
	title: textField(`The policy, scheme, membership, vehicle registration or product, at most ${renewalEntryLimits.longestTitle} characters`),
	holder: { type: 'string', enum: [...renewalHolders], description: "ours when it is the organisation's own, supplier when it is a supplier's or partner's" },
	supplierName: textField(`The supplier whose it is, at most ${renewalEntryLimits.longestSupplierName} characters; left empty when it is ours`),
	expiresOn: textField('The day it expires, as YYYY-MM-DD. Vehicle tax and MOT dates are typed as the person gives them; nothing is looked up from the DVLA'),
	owner: textField('Who on the organisation keeps it up to date: their name, email or account id'),
	documentId: textField("The organisation document that evidences it, as its Documents page lists it; left out when there is none yet")
};

export const renewalEntryRequired = ['kind', 'title', 'holder', 'expiresOn', 'owner'];

export const renewalFields = {
	entryId: textField("The row being renewed, as read_renewals_register gives it as entryId; it must be neither renewed already nor cleared"),
	expiresOn: textField('The day the renewal expires, as YYYY-MM-DD, after the day the row it renews expires'),
	owner: textField('Who keeps the renewal up to date, by name, email or account id; left out, the row it renews keeps its owner'),
	documentId: textField('The organisation document that evidences the renewal, as its Documents page lists it; left out when there is none yet')
};

export const clearedEntryIdsField = {
	type: 'array',
	items: { type: 'string' },
	description: `The rows to clear, between 1 and ${mostEntriesCleared}, each as list_out_of_date_renewals gives it; a row not out of date today is refused and nothing is cleared`
};
