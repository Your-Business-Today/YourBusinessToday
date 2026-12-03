import type { YbtCommand } from './ybtCommand';

/** The command that has a director's Claude write this week's YBT Weekly by the newsletter skill and take it to the list on their yes. */
export const newsletterCommand: YbtCommand = {
	name: 'ybt-newsletter',
	title: 'YBT newsletter: write this week’s YBT Weekly',
	description:
		'Write this week’s YBT Weekly by the newsletter skill: this week’s AI news, each story tied back to what YBT can do, shown to you, then a test, your approval and the send.',
	text:
		'Write this week’s YBT Weekly. First run read_newsletter_skill and follow every line of it. ' +
		'Read this week’s news as it says, then keep the issue with draft_newsletter_issue and show it to me with read_newsletter_issue, whole. ' +
		'Rewrite it as I say with draft_newsletter_issue and its issueId. On my word, send a test with send_newsletter_test to the address I give. ' +
		'Approve it with approve_newsletter_issue only when I say it can go, and send it with send_newsletter_issue only on my yes, running it again until it says everyone has it.'
};
