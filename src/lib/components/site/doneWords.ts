const doneWordForWorkingWord: Record<string, string> = {
	'Adding…': 'Added',
	'Archiving…': 'Archived',
	'Calling…': 'Called',
	'Cancelling…': 'Cancelled',
	'Changing the date…': 'Date changed',
	'Checking with Starling…': 'Checked',
	'Closing…': 'Closed',
	'Connecting…': 'Connected',
	'Creating…': 'Created',
	'Disconnecting…': 'Disconnected',
	'Inviting…': 'Invited',
	'Keeping…': 'Kept',
	'Lining up…': 'Lined up',
	'Linking…': 'Linked',
	'Marking…': 'Marked',
	'Moving…': 'Moved',
	'Opening…': 'Opened',
	'Posting…': 'Posted',
	'Preparing…': 'Ready',
	'Putting back…': 'Put back',
	'Raising…': 'Raised',
	'Reading Companies House accounts…': 'Read',
	'Reading the register…': 'Read',
	'Reading…': 'Read',
	'Recording…': 'Recorded',
	'Removing…': 'Removed',
	'Resolving…': 'Resolved',
	'Saving…': 'Saved',
	'Sending…': 'Sent',
	'Setting up…': 'Set up',
	'Signing out…': 'Signed out',
	'Signing up…': 'Signed up',
	'Skipping…': 'Skipped',
	'Standing down…': 'Stood down',
	'Starting again…': 'Started again',
	'Starting your copy…': 'Started',
	'Starting…': 'Started',
	'Transferring…': 'Transferred',
	'Turning on…': 'Turned on',
	'Unlinking…': 'Unlinked',
	'Working it out…': 'Worked out'
};

const fallbackDoneWord = 'Done';

export function doneWordFor(workingWord: string): string {
	return doneWordForWorkingWord[workingWord] ?? fallbackDoneWord;
}
