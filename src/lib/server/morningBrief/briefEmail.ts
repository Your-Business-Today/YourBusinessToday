import { formatBritishDate } from '$lib/data/britishDate';
import { escapeHtml } from '$lib/data/escapeHtml';
import { briefPageAddress, briefPages } from '$lib/data/morningBrief/briefAddresses';
import { briefEmailSectionsOf, type BriefEmailLine, type BriefEmailSection } from '$lib/data/morningBrief/briefEmailSections';
import { briefHeadings } from '$lib/data/morningBrief/briefHeadings';
import type { MorningBrief } from '$lib/data/morningBrief/morningBrief';
import { renderEmailFrame } from '$lib/server/email/emailFrame';
import { emailStyles } from '$lib/server/email/emailLook';
import type { TransactionalEmail } from '$lib/server/email/sendTransactionalEmail';

/** Where the email's links lead: the site's own address, before each page's path. */
export type BriefEmailAddressee = { to: string; siteOrigin: string };

const paragraphBreak = '\n\n';

function htmlLine(line: BriefEmailLine, siteOrigin: string): string {
	const address = escapeHtml(`${siteOrigin}${line.href}`);
	return `<li><a href="${address}" style="${emailStyles.link}">${escapeHtml(line.text)}</a></li>`;
}

function htmlSection(section: BriefEmailSection, siteOrigin: string): string {
	const lines = section.lines.map((line) => htmlLine(line, siteOrigin)).join('');
	return `<p style="${emailStyles.label}">${escapeHtml(section.heading)}</p><ul style="${emailStyles.list}">${lines}</ul>`;
}

function textSection(section: BriefEmailSection, siteOrigin: string): string {
	const lines = section.lines.map((line) => `- ${line.text}: ${siteOrigin}${line.href}`);
	return [section.heading, ...lines].join('\n');
}

export function briefEmailSubject(brief: MorningBrief): string {
	return `${briefHeadings.title} for ${brief.organisationName}, ${formatBritishDate(brief.today)}`;
}

function introductionOf(brief: MorningBrief): string {
	return `What needs you at ${brief.organisationName} today, read from its own records. Each line opens its page.`;
}

const choiceNote = "You chose to get this each morning. To stop it, untick the choice on the brief's page:";

/** One reader's brief as the morning email: plain figures, each linked to its page, and how to stop it. */
export function briefEmailOf(brief: MorningBrief, addressee: BriefEmailAddressee): TransactionalEmail {
	const { to, siteOrigin } = addressee;
	const sections = briefEmailSectionsOf(brief);
	const briefPage = `${siteOrigin}${briefPageAddress(brief.organisationId, briefPages.brief)}`;
	const subject = briefEmailSubject(brief);
	const html = renderEmailFrame(`
		<h1 style="${emailStyles.heading}">${escapeHtml(subject)}</h1>
		<p style="${emailStyles.text}">${escapeHtml(introductionOf(brief))}</p>
		${sections.map((section) => htmlSection(section, siteOrigin)).join('')}
		<p style="${emailStyles.smallPrint}">${escapeHtml(choiceNote)} <a href="${escapeHtml(briefPage)}" style="${emailStyles.link}">${escapeHtml(briefPage)}</a></p>`);
	const text = [subject, introductionOf(brief), ...sections.map((section) => textSection(section, siteOrigin)), `${choiceNote} ${briefPage}`].join(paragraphBreak);
	return { to, subject, html, text };
}
