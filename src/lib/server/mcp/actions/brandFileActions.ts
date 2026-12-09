import { brandHolderOfInput, productProjectIdField } from './brandHolderOfInput';
import { describeBrandFiles } from './describeBrandFiles';
import { documentOwnerKinds, type DocumentOwner } from '$lib/projectDocuments/documentOwner';
import { loadBrandFileStandings } from '$lib/server/brandFiles/loadBrandFileStandings';
import { moduleAction } from '../organisationModuleGate';
import { objectSchema, readOptionalText, type McpAction } from '../actionTypes';
import { organisationDocumentNames, productDocumentNames } from './documentHomes';
import { organisationIdField } from './organisationDetailsFields';

const brandModule = 'brand';

/** Reads an organisation's or a product's brand files, slot by slot, over the organisation's for a product. */
export const readBrandFilesAction: McpAction = moduleAction(brandModule, {
	name: 'read_brand_files',
	area: 'brand',
	audience: 'everyone',
	isWrite: false,
	summary: 'an organisation’s or a product’s brand files, platform by platform: each one’s size, file types and largest weight, and which are kept or missing',
	guidance:
		'Call this before making or adding a logo, a profile picture, a header, a cover, a brand sheet or a social kit, and make each file to the size listed. ' +
		'A product’s files read over its organisation’s: where the product keeps none, the organisation’s is used.',
	inputSchema: objectSchema({ organisationId: organisationIdField, projectId: productProjectIdField }, ['organisationId']),
	run: async (caller, input, organisation) => {
		const holder = await brandHolderOfInput(caller, input, organisation);
		if ('refusal' in holder) return holder.refusal;
		const organisationOwner: DocumentOwner = { kind: documentOwnerKinds.organisation, id: organisation.id };
		const projectId = readOptionalText(input, 'projectId');
		if (projectId === null) {
			const page = await loadBrandFileStandings(caller.supabase, organisationOwner, null);
			const named = { name: organisation.name, fallbackName: null, addAction: organisationDocumentNames.add, idField: 'organisationId' };
			return describeBrandFiles(named, page);
		}
		const productOwner: DocumentOwner = { kind: documentOwnerKinds.project, id: projectId };
		const page = await loadBrandFileStandings(caller.supabase, productOwner, organisationOwner);
		const named = { name: holder.name, fallbackName: organisation.name, addAction: productDocumentNames.add, idField: 'projectId' };
		return describeBrandFiles(named, page);
	}
});
