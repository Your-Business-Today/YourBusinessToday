import { credentialKindLabels, positionKindLabels } from '$lib/data/profileFactRules';
import { heldBetween, spokenProfileDate } from '$lib/data/profileFactDisplay';
import type { HeldCredential, HeldPosition, ProfileFacts } from '$lib/server/network/profileFactRecords';

/** What screenshots of the person's profile gave, each fact naming its capture, as read_person gives it. */
export function describeProfileFacts(facts: ProfileFacts): string {
	const { fields, positions, credentials } = facts;
	const { headline, location, about } = fields;
	return [
		'From screenshots of their profile (list_captures lists them):',
		`Headline: ${headline ?? 'none kept'}`,
		`Location: ${location ?? 'none kept'}`,
		`About: ${about ?? 'none kept'}`,
		'Positions:',
		positions.length === 0 ? 'None kept.' : positions.map(describePosition).join('\n'),
		'Credentials:',
		credentials.length === 0 ? 'None kept.' : credentials.map(describeCredential).join('\n')
	].join('\n');
}

function describePosition(position: HeldPosition): string {
	const title = position.title ?? positionKindLabels[position.kind];
	const when = heldBetween(position);
	const dates = when === '' ? '' : `, ${when}`;
	return `- ${positionKindLabels[position.kind]}: ${title} at ${position.organisationName}${dates} — capture ${position.captureId}`;
}

function describeCredential(credential: HeldCredential): string {
	const detail = credential.detail === null ? '' : ` (${credential.detail})`;
	const awarded = credential.awardedOn === null ? '' : `, ${spokenProfileDate(credential.awardedOn)}`;
	return `- ${credentialKindLabels[credential.kind]}: ${credential.label}${detail}${awarded} — capture ${credential.captureId}`;
}
