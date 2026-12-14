import { describe, expect, it } from 'vitest';
import { approachFooterOf, stopLinkPlaceholder } from './approachFooter';

describe('the footer every approach email ends with', () => {
	it('shows a stand-in for the stop link wherever it is read before it leaves, so reading it stops nothing', () => {
		const footer = approachFooterOf('Brightwell Joinery Ltd', stopLinkPlaceholder);
		expect(footer).toContain('Brightwell Joinery Ltd’s details on its own website and at Companies House');
		expect(footer).toContain('number 17329446');
		expect(footer).toMatch(/Stop emails from us here and we will not write again: \[the firm’s own stop link\]$/);
		expect(footer).not.toContain('/approach/stop/');
	});

	it('speaks of your business where the register gives the firm no name', () => {
		expect(approachFooterOf('', stopLinkPlaceholder)).toContain('we read your business’s details');
	});
});
