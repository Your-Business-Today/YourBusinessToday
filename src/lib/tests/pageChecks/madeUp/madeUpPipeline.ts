import { researchTopicOrder } from '$lib/data/prospectResearch/researchTopics';
import { approachStates } from '$lib/data/approaches/approachRules';
import { followUpStates } from '$lib/data/followUps/followUp';
import { madeUpStaffMember } from './madeUpStaffMember';
import { nothingProspectedYet } from './madeUpProspecting';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';

export const madeUpPickedFirmNumber = '09876543';
export const madeUpPickedFirmName = 'Kestrel Lane Kitchens Ltd';

const pickedAt = '2026-12-10T08:00:00Z';

const findingWords = [
	'Fits and refits kitchens for homes across Surrey, from survey to handover.',
	'Two directors run it; the elder founded it in 2009.',
	'Cash at bank of £410,000 and twelve staff in the last accounts.',
	'Won a regional award for a listed farmhouse kitchen this year.',
	'Quotes are typed by hand from site notes; we would automate the quote first.'
];

const findings = researchTopicOrder.map((topic, index) => ({
	company_number: madeUpPickedFirmNumber,
	topic,
	finding: findingWords[index],
	source_url: `https://kestrel-lane.example.test/${topic}`,
	recorded_at: pickedAt
}));

const approach = {
	id: '66666666-6666-4666-8666-000000000001',
	batch_id: '66666666-6666-4666-8666-000000000002',
	company_number: madeUpPickedFirmNumber,
	to_email: 'office@kestrel-lane.example.test',
	subject: 'Your quotes',
	body: 'Hello,\n\nI saw the farmhouse kitchen award. Well done.\n\nWe take the typing out of quotes. Would a short call help?\n\nNigel Reilly\nYour Business Today',
	state: approachStates.drafted,
	drafted_at: '2026-12-11T09:00:00Z',
	drafted_by: null,
	sent_at: null,
	opted_out_at: null,
	opt_out_token: '66666666-6666-4666-8666-000000000003',
	redraft_asked_at: null,
	redraft_note: null,
	paragraph_findings: ['none', 'in_the_news', 'how_it_runs', 'none'],
	covered_company_numbers: []
};

const pickedFirm = {
	picked_prospects: [{ company_number: madeUpPickedFirmNumber, cash: 410000, average_employees: 12, accounts_made_up_to: '2026-03-31', picked_at: pickedAt, email: approach.to_email, email_source_url: 'https://kestrel-lane.example.test/contact', email_searched_at: pickedAt }],
	register_companies: [{ company_number: madeUpPickedFirmNumber, name: madeUpPickedFirmName, registered_address: '4 Kestrel Lane, Guildford', postcode: 'GU1 1AA', outcode: 'GU1', sector: 'Kitchen fitting', company_status: 'active', sic_codes: ['43320'] }],
	prospect_research_findings: findings
};

const followUp = {
	id: '66666666-6666-4666-8666-000000000004',
	approach_id: approach.id,
	body: 'Hello,\n\nOne kitchen fitter we know now sends quotes the same day.\n\nNigel',
	state: followUpStates.drafted,
	drafted_at: '2026-12-17T09:00:00Z',
	sent_at: null
};

/** One picked firm with all five findings kept and its email drafted, waiting at Ready to send. */
export const madeUpFirmReadyToSend: MadeUpData = madeUpTogether(madeUpStaffMember, nothingProspectedYet, {
	tables: { ...pickedFirm, prospect_approaches: [approach] }
});

/** The same firm at Sent, not answered, with a follow-up written and waiting for someone to send it. */
export const madeUpFirmToFollowUp: MadeUpData = madeUpTogether(madeUpStaffMember, nothingProspectedYet, {
	tables: { ...pickedFirm, prospect_approaches: [{ ...approach, state: approachStates.sent, sent_at: '2026-12-12T09:00:00Z' }], approach_follow_ups: [followUp] }
});
