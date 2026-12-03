import { Marked, type Tokens } from 'marked';
import { escapeHtml } from '$lib/data/escapeHtml';
import { newsletterStyles } from './newsletterEmailLook';

const safeLinkProtocol = /^(https?:|mailto:)/i;

const newsletterMarked = new Marked({
	gfm: true,
	renderer: {
		html: (token: Tokens.HTML | Tokens.Tag) => escapeHtml(token.text),
		image: (token: Tokens.Image) => escapeHtml(token.text),
		paragraph(token: Tokens.Paragraph) {
			return `<p style="${newsletterStyles.paragraph}">${this.parser.parseInline(token.tokens)}</p>`;
		},
		heading(token: Tokens.Heading) {
			return `<h2 style="${newsletterStyles.heading}">${this.parser.parseInline(token.tokens)}</h2>`;
		},
		blockquote(token: Tokens.Blockquote) {
			return `<blockquote style="${newsletterStyles.quote}">${this.parser.parse(token.tokens)}</blockquote>`;
		},
		hr: () => `<hr style="${newsletterStyles.rule}" />`,
		link(token: Tokens.Link) {
			const label = this.parser.parseInline(token.tokens);
			if (!safeLinkProtocol.test(token.href)) return label;
			return `<a href="${escapeHtml(token.href)}" style="${newsletterStyles.link}">${label}</a>`;
		}
	}
});

/** An issue's Markdown as email HTML: every block styled inline, raw HTML and pictures shown as text, only web and mail links kept. */
export function renderNewsletterBody(markdown: string): string {
	const html = newsletterMarked.parse(markdown, { async: false });
	return html.replaceAll('<ul>', `<ul style="${newsletterStyles.list}">`).replaceAll('<ol>', `<ol style="${newsletterStyles.list}">`);
}
