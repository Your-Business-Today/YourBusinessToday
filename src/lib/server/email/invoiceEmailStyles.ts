import { emailColours, emailFonts } from './emailLook';

/** The invoice email's colours: Head Office's ink on white paper, so the copy a customer prints or forwards reads as the page does. */
const invoicePalette = {
	paper: emailColours.surface,
	desk: emailColours.page,
	rule: emailColours.line,
	ink: emailColours.ink,
	softInk: emailColours.inkMuted,
	faintInk: emailColours.inkSubtle,
	link: emailColours.action
} as const;

const figures = `font-family:${emailFonts.figures};`;

/** Every inline style the invoice email uses, because mail programs draw inline styles and little else. */
export const invoiceEmailStyles = {
	desk: `margin:0;padding:32px 16px;background-color:${invoicePalette.desk};font-family:${emailFonts.text};`,
	paper: `max-width:640px;margin:0 auto;background-color:${invoicePalette.paper};border:1px solid ${invoicePalette.rule};border-radius:6px;padding:32px;`,
	seller: `margin:0 0 4px;font-size:20px;font-weight:bold;color:${invoicePalette.ink};`,
	title: `margin:0 0 16px;font-size:24px;font-weight:bold;color:${invoicePalette.ink};`,
	text: `margin:0 0 16px;font-size:15px;line-height:1.6;color:${invoicePalette.softInk};`,
	stamp: `margin:0 0 16px;font-size:15px;font-weight:bold;color:${invoicePalette.ink};`,
	label: `margin:24px 0 8px;font-size:13px;font-weight:600;color:${invoicePalette.faintInk};`,
	partyName: `margin:0 0 4px;font-size:16px;font-weight:bold;color:${invoicePalette.ink};`,
	detail: `margin:0 0 4px;font-size:14px;line-height:1.5;color:${invoicePalette.softInk};`,
	table: 'width:100%;border-collapse:collapse;margin:24px 0 8px;',
	headCell: `padding:8px 4px;border-bottom:1px solid ${invoicePalette.rule};background-color:${emailColours.raised};font-size:13px;font-weight:600;text-align:left;color:${invoicePalette.ink};`,
	headFigure: `padding:8px 4px;border-bottom:1px solid ${invoicePalette.rule};background-color:${emailColours.raised};font-size:13px;font-weight:600;text-align:right;color:${invoicePalette.ink};`,
	cell: `padding:8px 4px;border-bottom:1px solid ${invoicePalette.rule};font-size:14px;color:${invoicePalette.ink};`,
	figure: `padding:8px 4px;border-bottom:1px solid ${invoicePalette.rule};${figures}font-size:14px;text-align:right;color:${invoicePalette.ink};`,
	totalCell: `padding:8px 4px;font-size:15px;font-weight:bold;color:${invoicePalette.ink};`,
	totalFigure: `padding:8px 4px;${figures}font-size:15px;font-weight:bold;text-align:right;color:${invoicePalette.ink};`,
	link: `color:${invoicePalette.link};`,
	smallPrint: `margin:24px 0 0;font-size:12px;line-height:1.6;color:${invoicePalette.faintInk};`
} as const;
