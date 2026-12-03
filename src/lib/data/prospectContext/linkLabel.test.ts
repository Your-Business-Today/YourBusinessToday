import { describe, expect, it } from 'vitest';
import { linkLabelOf } from './linkLabel';

describe('the label a link typed into a person’s box is given', () => {
	it('is the site it goes to', () => {
		expect(linkLabelOf('https://www.linkedin.com/in/sam-lee')).toBe('linkedin.com');
		expect(linkLabelOf('https://twitter.com/samlee')).toBe('twitter.com');
	});
});
