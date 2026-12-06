import { escapeHtml } from '$lib/data/escapeHtml';
import type { ServiceEndEmail } from '$lib/data/serviceEnding/serviceEndConfirmation';
import { renderEmailFrame } from '$lib/server/email/emailFrame';
import { emailStyles } from '$lib/server/email/emailLook';

const lineBreak = '\n';
const letterWidth = 560;

/** The confirmation as the client reads it: each paragraph as it was drafted, in the site's email frame. */
export function renderServiceEndEmail(email: ServiceEndEmail): string {
	const paragraphs = email.paragraphs.map(paragraphHtml).join('');
	return renderEmailFrame(paragraphs, letterWidth);
}

function paragraphHtml(paragraph: string): string {
	const lines = paragraph.split(lineBreak).map(escapeHtml).join('<br />');
	return `<p style="${emailStyles.text}">${lines}</p>`;
}
