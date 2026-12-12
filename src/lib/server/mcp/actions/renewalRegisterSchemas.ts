import { renewalEntryLimits, renewalHolders, renewalKinds } from '$lib/data/renewalsRegister/renewalEntryRules';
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
