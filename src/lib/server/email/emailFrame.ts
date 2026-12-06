import { emailColours as colours, emailFonts, emailStyles } from './emailLook';

const narrowWidth = 520;

const pageStyle = `margin:0;padding:32px 16px;background-color:${colours.page};font-family:${emailFonts.text};`;
const bandStyle = `background-color:${colours.band};padding:16px 32px;border-radius:6px 6px 0 0;`;
const markStyle = `margin:0;font-family:${emailFonts.text};font-size:22px;line-height:24px;font-weight:bold;letter-spacing:-0.5px;color:${colours.bandInk};`;
const panelStyle = `background-color:${colours.surface};border:1px solid ${colours.line};border-top:0;border-radius:0 0 6px 6px;padding:32px;`;

/** The YBT mark as it stands on the band: the letters in the band's ink and the full stop in its own red. */
export function markOnBandHtml(): string {
	return `YBT<span style="color:${colours.markOnBand};">.</span>`;
}

/** Every YBT email's frame: the grey page, the navy band carrying the mark, and the white panel holding the email. */
export function renderEmailFrame(contentHtml: string, maxWidth = narrowWidth): string {
	return `
<div style="${pageStyle}">
	<div style="max-width:${maxWidth}px;margin:0 auto;">
		<div style="${bandStyle}"><p style="${markStyle}">${markOnBandHtml()}</p></div>
		<div style="${panelStyle}">
			${contentHtml}
		</div>
	</div>
</div>`;
}

/** The one primary action an email offers. */
export function emailButtonHtml(href: string, label: string): string {
	return `<a href="${href}" style="${emailStyles.button}">${label}</a>`;
}

/** The button's address spelled out beneath it, for the mail programs that draw no button. */
export function fallbackLinkHtml(href: string): string {
	return `<p style="${emailStyles.smallPrint}">
			If the button doesn't work, open this link: <br />
			<a href="${href}" style="${emailStyles.link}">${href}</a>
		</p>`;
}
