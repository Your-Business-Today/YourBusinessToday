import { deadlinesHolding } from '../madeUp/madeUpDeadlines';
import { madeUpTogether } from '../standIn/madeUpData';
import { madeUpOrganisationId } from '../madeUp/madeUpStaffMember';
import type { PageAgreement } from './pageAgreement';

const roomId = '61616161-6161-4161-8161-000000000001';
const chatOn = { organisation_id: madeUpOrganisationId, module: 'chat', is_on: true };
const generalRoom = {
	id: roomId,
	organisation_id: madeUpOrganisationId,
	name: 'General',
	purpose: 'Everything the whole organisation should hear.',
	parent_room_id: null,
	is_general: true,
	archived_at: null
};

const quietRoomTables = { chat_messages: [], chat_decisions: [], chat_moves: [], chat_room_reads: [], chat_whiteboards: [] };
const nothingUnread = { chat_unread_counts: [], chat_unread_counts_for_reader: [], chat_unread_messages_for_reader: [], mark_chat_room_read: null };

function organisationChatting() {
	const organisation = deadlinesHolding({ organisation_modules: [chatOn], chat_rooms: [generalRoom], ...quietRoomTables });
	return madeUpTogether(organisation, { functions: { ...organisation.functions, ...nothingUnread } });
}

export const chatRoomAgreement: PageAgreement = {
	route: '/organisations/[organisationId=uuid]/chat/[roomId=uuid]',
	agreed: "One room of an organisation's chat: its messages as they come in, refreshed while the page is open, and a box to write in.",
	visits: [
		{
			name: 'the General room with nothing said yet',
			address: `/organisations/${madeUpOrganisationId}/chat/${roomId}`,
			isSignedIn: true,
			isEmpty: true,
			madeUp: organisationChatting,
			mustShow: ['General'],
			mustOffer: ['Send']
		}
	]
};
