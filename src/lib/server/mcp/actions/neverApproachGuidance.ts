/** How a staff member's Claude answers a person who asks what we hold about them. */
export const exportPersonNetworkGuidance =
	'For a person who asks what we hold about them, or a staff member checking it. It gives every ' +
	'screenshot kept on them, their profile, positions, credentials and connections, each naming the ' +
	'capture it came from and when that was supplied, and the lawful basis we keep it on. The person ' +
	'page has the same as a download. Sending it to the person is the staff member’s to do.';

/** How a staff member's Claude deletes a person from the prospect network. */
export const forgetPersonNetworkGuidance =
	'When a person asks us to delete what we hold about them (asked_to_be_forgotten), or says no to an ' +
	'approach (said_no). It deletes their screenshots with their files, their positions, credentials, ' +
	'profile fields and every connection they are at either end of, and clears their next step. Their ' +
	'name stays on the People register, marked never to be approached, so they are never approached ' +
	'again. It cannot be undone: say what will go and run it only on the staff member’s yes.';
