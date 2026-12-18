import { describe, expect, it } from 'vitest';
import { inboundRouteOf, isNotOurs } from './inboundRoute';

describe('where a received email goes', () => {
	it.each([
		['an approach reply', ['consulting@reply.yourbusiness.today'], { isApproachReply: true, handles: [] }],
		['a company address', ['harbour-lane@mail.yourbusiness.today'], { isApproachReply: false, handles: ['harbour-lane'] }],
		['two company addresses, one twice', ['a-co@mail.yourbusiness.today', 'b-co@mail.yourbusiness.today', 'a-co@mail.yourbusiness.today'], { isApproachReply: false, handles: ['a-co', 'b-co'] }],
		['both at once', ['consulting@reply.yourbusiness.today', 'a-co@mail.yourbusiness.today'], { isApproachReply: true, handles: ['a-co'] }],
		['another product\'s domain', ['hello@in.entwined.pro'], { isApproachReply: false, handles: [] }],
		['a look-alike domain', ['a-co@mail.yourbusiness.today.evil.example'], { isApproachReply: false, handles: [] }],
		['no recipients', [], { isApproachReply: false, handles: [] }]
	])('reads %s', (_case, recipients, route) => {
		expect(inboundRouteOf(recipients)).toEqual(route);
	});

	it('leaves mail for no YBT domain alone', () => {
		expect(isNotOurs(inboundRouteOf(['hello@in.entwined.pro']))).toBe(true);
		expect(isNotOurs(inboundRouteOf(['a-co@mail.yourbusiness.today']))).toBe(false);
	});
});
