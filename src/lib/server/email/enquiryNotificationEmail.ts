import { escapeHtml } from '$lib/data/escapeHtml';
import type { WebsiteEnquiry } from '$lib/data/enquiryForm';
import { emailButtonHtml, renderEmailFrame } from './emailFrame';
import { emailStyles } from './emailLook';

const detailLineStyle = `${emailStyles.text}margin-bottom:8px;`;
const labelStyle = `${emailStyles.label}margin-top:16px;`;
const answerStyle = `${emailStyles.text}margin:0;${emailStyles.strong}white-space:pre-wrap;`;

export function enquiryNotificationSubject(enquiry: WebsiteEnquiry): string {
	const sender = enquiry.company === '' ? enquiry.name : `${enquiry.name} at ${enquiry.company}`;
	return `Discovery call request from ${sender}`;
}

export function renderEnquiryNotificationEmail(enquiry: WebsiteEnquiry, clientUrl: string): string {
	return renderEmailFrame(`
		<h1 style="${emailStyles.heading}">Discovery call requested on the website</h1>
		${contactLines(enquiry)}
		${enquiry.whenSuits === '' ? '' : answerBlock('When suits them', enquiry.whenSuits)}
		${answerBlock('About their business', enquiry.message)}
		<p style="margin:24px 0 0;">${emailButtonHtml(clientUrl, 'Open the lead')}</p>`);
}

function contactLines(enquiry: WebsiteEnquiry): string {
	const company =
		enquiry.company === '' ? '' : `at <strong style="${emailStyles.strong}">${escapeHtml(enquiry.company)}</strong>`;
	return `
		<p style="${detailLineStyle}">
			<strong style="${emailStyles.strong}">${escapeHtml(enquiry.name)}</strong> ${company}
			— <a href="mailto:${escapeHtml(enquiry.email)}" style="${emailStyles.link}">${escapeHtml(enquiry.email)}</a>
		</p>
		<p style="${detailLineStyle}">Phone: ${escapeHtml(enquiry.phone)}</p>
		${enquiry.website === '' ? '' : `<p style="${detailLineStyle}">${escapeHtml(enquiry.website)}</p>`}`;
}

function answerBlock(label: string, answer: string): string {
	return `
		<p style="${labelStyle}">${label}</p>
		<p style="${answerStyle}">${escapeHtml(answer)}</p>`;
}
