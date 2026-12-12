import { defaultDaysOpen, documentSigningLimits as limits, everySigningOrder } from '$lib/data/documentSigningRules';
import { objectSchema, textField } from '../actionTypes';

const documentIdField = textField('The document id, as list_organisation_documents or list_project_documents gives it');
const requestIdField = textField('The signing request id, as read_document_signing gives it');

const signerSchema = objectSchema(
	{
		name: { type: 'string', description: `Their full name, at most ${limits.longestSignerName} characters`, maxLength: limits.longestSignerName },
		email: { type: 'string', description: 'The email address their link goes to', maxLength: limits.longestEmail }
	},
	['name', 'email']
);

export const sendForSigningSchema = objectSchema(
	{
		documentId: documentIdField,
		signers: {
			type: 'array',
			description: `Everyone asked to sign, in the order they sign: 1 to ${limits.mostSigners}. Include the sender's own signatory when the document needs both sides' signatures`,
			items: signerSchema,
			minItems: 1,
			maxItems: limits.mostSigners
		},
		signingOrder: { type: 'string', enum: everySigningOrder, description: 'in_order sends each signer their link once the one before has signed; all_at_once sends every link now' },
		expiresOn: textField(`The last day the links open, as YYYY-MM-DD, at most ${limits.longestDaysOpen} days ahead — left out, ${defaultDaysOpen} days from today`),
		message: { type: 'string', description: `A short note sent with the links, at most ${limits.longestMessage} characters`, maxLength: limits.longestMessage }
	},
	['documentId', 'signers', 'signingOrder']
);

export const readSigningSchema = objectSchema({ documentId: documentIdField }, ['documentId']);

export const remindSignerSchema = objectSchema(
	{ requestId: requestIdField, signerId: textField('The signer id, as read_document_signing gives it') },
	['requestId', 'signerId']
);

export const withdrawSigningSchema = objectSchema({ requestId: requestIdField }, ['requestId']);
