import { isSignOff } from './approachClose';
import { paragraphsOf } from './paragraphFindings';

/** How many of the email's paragraphs come before its picture: every one above the sign-off, or all when it has none. */
export function paragraphsBeforePicture(body: string): number {
	const paragraphs = paragraphsOf(body);
	const signOffPosition = paragraphs.findLastIndex(isSignOff);
	const isSignedAfterWords = signOffPosition > 0;
	return isSignedAfterWords ? signOffPosition : paragraphs.length;
}
