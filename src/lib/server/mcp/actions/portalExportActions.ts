import { businessBrainFileLimits, businessBrainUploadLinkLifetimeHours } from '$lib/data/businessBrainFileRules';
import { clientIdField, describeVisitorStanding, withPortalVisitor } from '../portalVisitorAccess';
import { clientExportWords } from '$lib/data/clientExport/clientExportWords';
import { describeByteCount } from '$lib/data/taskAttachmentRules';
import { formatBritishDate } from '$lib/data/britishDate';
import { grantClientExportUpload, recordClientExportUpload } from '$lib/server/portal/leadView/clientExportUpload';
import { objectSchema, readText, textField } from '../actionTypes';
import { readClientExports } from '$lib/server/portal/leadView/readClientExports';
import { validateRecordId } from '$lib/data/isUuid';
import type { McpAction } from '../actionTypes';
import type { McpCaller } from '../resolveMcpCaller';
import type { PortalVisitor } from '$lib/portal/portalVisitor';

const sendGuidance =
	'Send only a file the person asked you to send. PUT its bytes to the link as it is answered, then record it with record_my_export_upload. ' +
	'A lead sends nothing until the first terms are accepted; the answer says so.';
const fileFields = {
	clientId: clientIdField,
	filename: textField('What the file is called, such as how-we-work.docx'),
	mimeType: textField('The type of the file, such as application/pdf'),
	byteCount: { type: 'number', description: `Its size in bytes, at most ${businessBrainFileLimits.largestByteCount}` }
};

/** A client contact's export, sent and listed as the Send an export page of their portal does. */
export const portalExportActions: McpAction[] = [
	{
		name: 'list_my_exports',
		area: 'support',
		audience: 'everyone',
		isWrite: false,
		summary: 'for a client contact: the files your business has sent Your Business Today to be mapped from, and whether another can be sent',
		inputSchema: objectSchema({ clientId: clientIdField }),
		run: async (caller, input) => withPortalVisitor(caller, input, listMyExports)
	},
	{
		name: 'grant_my_export_upload',
		area: 'support',
		audience: 'everyone',
		isWrite: true,
		summary: 'for a client contact: open the link one file about your own business is sent to, for Your Business Today to map it from',
		guidance: sendGuidance,
		inputSchema: objectSchema(fileFields, ['filename', 'mimeType', 'byteCount']),
		run: async (caller, input) => withPortalVisitor(caller, input, (visitor) => grantMyExport(caller, visitor, input))
	},
	{
		name: 'record_my_export_upload',
		area: 'support',
		audience: 'everyone',
		isWrite: true,
		summary: 'for a client contact: keep the file that arrived at the link grant_my_export_upload opened',
		inputSchema: objectSchema({ clientId: clientIdField, fileId: textField('The file id, as grant_my_export_upload gave it') }, ['fileId']),
		run: async (caller, input) => withPortalVisitor(caller, input, (visitor) => recordMyExport(caller, visitor, readText(input, 'fileId')))
	}
];

async function listMyExports(visitor: PortalVisitor): Promise<string> {
	const { hold, sent } = await readClientExports(visitor.clientId);
	const files = sent.map((file) => `- ${file.filename} (${describeByteCount(file.byteCount)}), sent ${formatBritishDate(file.recordedAt)}`);
	const listed = files.length === 0 ? [clientExportWords.nothingSent] : files;
	return [describeVisitorStanding(visitor), ...listed, ...(hold === null ? [] : [hold])].join('\n');
}

async function grantMyExport(caller: McpCaller, visitor: PortalVisitor, input: Record<string, unknown>): Promise<string> {
	const described = { filename: readText(input, 'filename'), mimeType: readText(input, 'mimeType'), byteCount: Number(input.byteCount) };
	const grant = await grantClientExportUpload({ clientId: visitor.clientId, accountId: caller.accountId }, described);
	if ('refusal' in grant) return grant.refusal;
	return (
		`PUT the bytes of ${described.filename} to ${grant.uploadUrl} within ${businessBrainUploadLinkLifetimeHours} hours, ` +
		`then call record_my_export_upload with fileId ${grant.fileId}.`
	);
}

async function recordMyExport(caller: McpCaller, visitor: PortalVisitor, fileId: string): Promise<string> {
	const idRefusal = validateRecordId('fileId', fileId);
	if (idRefusal !== null) return idRefusal;
	const refusal = await recordClientExportUpload({ clientId: visitor.clientId, accountId: caller.accountId }, fileId);
	if (refusal !== null) return refusal.refusal;
	return clientExportWords.sent;
}
