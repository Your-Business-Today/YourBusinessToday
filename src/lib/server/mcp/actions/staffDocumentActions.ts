import { objectSchema, textField, type McpAction } from '../actionTypes';
import { moduleAction } from '../organisationModuleGate';
import { grantDocumentUpload, fetchStaffDocument, keepArrivedDocument } from './staffDocumentRuns';
import { staffDocumentProperties, staffMemberField, staffOrganisationField } from './staffSchemas';

const documentField = textField('The document, as read_staff_member gives its id');
const oneDocument = objectSchema(
	{
		organisationId: staffOrganisationField,
		staffMemberId: staffMemberField,
		documentId: documentField
	},
	['organisationId', 'staffMemberId', 'documentId']
);

export const staffDocumentActions: McpAction[] = [
	moduleAction('staff', {
		name: 'grant_staff_document_upload',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary:
			"describe a document for a person's staff record, such as a contract or right-to-work copy, and get the link its file is sent to; directors only",
		guidance: 'Send the file to the link with one HTTP PUT whose content-type is the mimeType given, then call record_staff_document.',
		inputSchema: objectSchema(
			{
				organisationId: staffOrganisationField,
				staffMemberId: staffMemberField,
				...staffDocumentProperties
			},
			['organisationId', 'staffMemberId', ...Object.keys(staffDocumentProperties)]
		),
		run: grantDocumentUpload
	}),
	moduleAction('staff', {
		name: 'record_staff_document',
		area: 'staff',
		audience: 'everyone',
		isWrite: true,
		summary: "keep a document on a person's staff record once its file has been sent to the link grant_staff_document_upload gave; directors only",
		inputSchema: oneDocument,
		run: keepArrivedDocument
	}),
	moduleAction('staff', {
		name: 'read_staff_document',
		area: 'staff',
		audience: 'everyone',
		isWrite: false,
		summary: 'get a short-lived link to one document on a staff record you may read',
		inputSchema: oneDocument,
		run: fetchStaffDocument
	})
];
