import { addressFormActions } from '$lib/server/approaches/addressFormActions';
import { approachFormActions } from '$lib/server/approaches/approachFormActions';
import { closeFormActions } from '$lib/server/approaches/closeFormActions';
import { pictureFormActions } from '$lib/server/approaches/pictures/pictureFormActions';
import { sendTestFormActions } from '$lib/server/approaches/sendTestFormActions';
import { testLabelFormActions } from '$lib/server/approaches/testLabelFormActions';
import { pickedProspectFormActions } from '$lib/server/pickedProspects/pickedProspectFormActions';
import { replyFormActions } from '$lib/server/preOnboarding/replyFormActions';
import { followUpFormActions } from '$lib/server/followUps/followUpFormActions';
import { linkFormActions } from '$lib/server/prospectLinks/linkFormActions';

/** Every form the firm card posts, so each page that shows the card answers all of them. */
export const firmCardFormActions = {
	...linkFormActions,
	...approachFormActions,
	...addressFormActions,
	...closeFormActions,
	...pictureFormActions,
	...testLabelFormActions,
	...sendTestFormActions,
	...followUpFormActions,
	...replyFormActions,
	...pickedProspectFormActions
};
