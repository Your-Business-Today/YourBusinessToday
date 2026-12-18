import { madeUpOrganisationId } from './madeUpStaffMember';
import type { MadeUpData, MadeUpRow } from '../standIn/madeUpData';

const expertisePartId = '59595959-5959-4959-8959-000000000001';

let pagesMadeUp = 0;

type DomainPageSketch = { slug: string; kind: string; title: string; summary: string; parent: string | null; facts: MadeUpRow };

const reference = (ref: string) => ({ name: `${ref}Id`, label: ref, type: 'reference', ref, isRequired: true, notes: '' });

const sketches: DomainPageSketch[] = [
	{ slug: 'jobs', kind: 'bounded_context', title: 'Jobs on site', summary: 'The work itself.', parent: null, facts: { isCoreDomain: true, subdomain: 'core' } },
	{ slug: 'clients', kind: 'bounded_context', title: 'Clients', summary: 'Who the work is for.', parent: null, facts: { subdomain: 'supporting' } },
	{ slug: 'money', kind: 'bounded_context', title: 'Money', summary: 'Invoices and payments.', parent: null, facts: { subdomain: 'generic' } },
	{ slug: 'job', kind: 'entity', title: 'Job', summary: 'The work done for a client at a property.', parent: 'jobs', facts: { fields: [reference('client')] } },
	{ slug: 'site-visit', kind: 'entity', title: 'Site visit', summary: 'A day on site for a job.', parent: 'jobs', facts: { fields: [reference('job')] } },
	{ slug: 'job-scheduled', kind: 'domain_event', title: 'Job scheduled', summary: 'A job is given its days.', parent: 'jobs', facts: { marksThingSlug: 'job' } },
	{ slug: 'client', kind: 'entity', title: 'Client', summary: 'Who the work is for.', parent: 'clients', facts: {} },
	{ slug: 'invoice', kind: 'entity', title: 'Invoice', summary: 'What a client is billed for a job.', parent: 'money', facts: { fields: [reference('job'), reference('client')] } }
];

function pageRow(sketch: DomainPageSketch, pageIds: Map<string, string>): MadeUpRow {
	const { slug, kind, title, summary, parent, facts } = sketch;
	const parentPageId = parent === null ? null : (pageIds.get(parent) ?? null);
	const held = { organisation_id: madeUpOrganisationId, part_id: expertisePartId, project_id: null };
	return { ...held, id: pageIds.get(slug), parent_page_id: parentPageId, kind, slug, title, summary, facts, position: 0 };
}

/** An organisation's domain filed in its brain: a core, a supporting and a generic area, four records and one event. */
export function madeUpDomainTables(): MadeUpData['tables'] {
	const pageIds = new Map(sketches.map(({ slug }) => [slug, `59595959-5959-4959-8959-${String((pagesMadeUp += 1)).padStart(12, '0')}`]));
	return {
		business_brains: [{ organisation_id: madeUpOrganisationId }],
		business_brain_parts: [{ organisation_id: madeUpOrganisationId, id: expertisePartId, kind: 'expertise' }],
		business_brain_pages: sketches.map((sketch) => pageRow(sketch, pageIds))
	};
}
