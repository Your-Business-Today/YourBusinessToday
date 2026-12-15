import { jbbArchiveAwaitingHolding } from '../madeUp/madeUpJbbArchive';
import { jbbArchiveMessagesHolding, madeUpConversationId } from '../madeUp/madeUpJbbArchiveMessages';
import type { PageAgreement } from './pageAgreement';

const keptAsItWas = 'Each conversation is kept as it was, to be read and never answered, reacted to or left.';

export const jbbArchiveMessagesAgreement: PageAgreement = {
	route: '/archive/jbb/messages',
	agreed: "The team's conversations as the portal kept them, the latest spoken in first, each with who was in it and how many messages.",
	visits: [
		{
			name: 'the conversations',
			address: '/archive/jbb/messages',
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveMessagesHolding,
			mustShow: ['Pat, Sam', 'Made-up office group'],
			mustOffer: ['Made-up office group'],
			rowsAreOnlyRead: keptAsItWas
		},
		{
			name: 'before the export has arrived',
			address: '/archive/jbb/messages',
			isSignedIn: true,
			isEmpty: true,
			madeUp: jbbArchiveAwaitingHolding,
			mustShow: ["The portal's export has not arrived yet"],
			mustOffer: ["Back to the archive's home"]
		}
	]
};

export const jbbArchiveConversationAgreement: PageAgreement = {
	route: '/archive/jbb/messages/[conversationId]',
	agreed: 'One conversation as the thread read, oldest first: who said what and when, the message each answered, any picture and the reactions.',
	visits: [
		{
			name: 'one conversation',
			address: `/archive/jbb/messages/${madeUpConversationId}`,
			isSignedIn: true,
			isEmpty: false,
			madeUp: jbbArchiveMessagesHolding,
			mustShow: ['Made-up is the skip on site?', 'Replying to Pat: Made-up is the skip on site?', 'Made-up yes, arrived this morning', 'Picture: skip.jpg', '👍 Pat'],
			mustOffer: ['← All conversations'],
			rowsAreOnlyRead: keptAsItWas
		}
	]
};
