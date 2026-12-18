import { seedDemoBusiness } from '$lib/data/demo/seed/seedDemoBusiness';
import { firstDemoKind } from '$lib/data/demo/demoKinds';
import { templateRooms } from '$lib/data/chat/chatRoomRules';
import { deadlinesHolding } from './madeUpDeadlines';
import { madeUpOrganisationId } from './madeUpStaffMember';
import { madeUpProjectId, projectHolding } from './madeUpProject';
import { madeUpTogether, type MadeUpData } from '../standIn/madeUpData';

export const madeUpDemoToken = '0123456789abcdef01234567';
export const madeUpRoomId = '99999999-9999-4999-8999-000000000001';
export const madeUpChatbotId = '99999999-9999-4999-8999-000000000002';

const held = { organisation_id: madeUpOrganisationId };

function moduleOn(module: string) {
	return { ...held, module, is_on: true };
}

const rooms = templateRooms.map(({ name, purpose, isGeneral }, index) => ({
	...held,
	id: index === 0 ? madeUpRoomId : `99999999-9999-4999-8999-00000000010${index}`,
	name,
	purpose,
	parent_room_id: null,
	is_general: isGeneral,
	archived_at: null
}));

/** The organisation with Brand on and nothing of its brand kept yet. */
export function brandHolding(): MadeUpData {
	return deadlinesHolding({ organisation_modules: [moduleOn('brand')] });
}

/** The made-up project, under the organisation, with the organisation's Brand on and nothing kept yet. */
export function projectBrandHolding(): MadeUpData {
	return madeUpTogether(projectHolding([]), { tables: { organisation_modules: [moduleOn('brand')] } });
}

/** The organisation with Chat on and its template rooms open, none with a message yet. */
export function chatRoomHolding(): MadeUpData {
	const chatOn = deadlinesHolding({ organisation_modules: [moduleOn('chat')], chat_rooms: rooms });
	return madeUpTogether(chatOn, { functions: { ...chatOn.functions, chat_unread_counts: [] } });
}

/** The organisation with Your Business Brain on and one chatbot nobody has asked anything yet. */
export function chatbotHolding(): MadeUpData {
	const chatbot = { ...held, id: madeUpChatbotId, name: 'Pricing helper', purpose: 'Answers how a job is priced.', made_at: '2026-12-01T09:00:00Z' };
	return deadlinesHolding({ organisation_modules: [moduleOn('business_brain')], business_brain_chatbots: [chatbot] });
}

/** A demo copy started today, as the public demo page reads it under its token. */
export function demoCopyHolding(): MadeUpData {
	const business = seedDemoBusiness(firstDemoKind, '2026-12-18');
	return { tables: { demo_businesses: [{ token: madeUpDemoToken, business }] }, functions: {} };
}

export { madeUpProjectId };
