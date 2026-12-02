import { escapeHtml } from '$lib/data/escapeHtml';
import type { ServiceEndEmail } from '$lib/data/serviceEnding/serviceEndConfirmation';

const lineBreak = '\n';

/** The confirmation as the client reads it: each paragraph as it was drafted, in the site's email frame. */
export function renderServiceEndEmail(email: ServiceEndEmail): string {
	const paragraphs = email.paragraphs.map(paragraphHtml).join('');
	return `
<div style="margin:0;padding:32px 16px;background-color:#0b0e16;font-family:Arial,Helvetica,sans-serif;">
	<div style="max-width:560px;margin:0 auto;background-color:#141927;border:1px solid #242c40;border-radius:16px;padding:32px;">
		<p style="margin:0 0 24px;font-size:20px;font-weight:bold;color:#eef1f8;">
			YBT<span style="color:#ff4d5e;">.</span>
		</p>
		${paragraphs}
	</div>
</div>`;
}

function paragraphHtml(paragraph: string): string {
	const lines = paragraph.split(lineBreak).map(escapeHtml).join('<br />');
	return `<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#c9d2e6;">${lines}</p>`;
}
