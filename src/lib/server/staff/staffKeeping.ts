/** What keeping a person's record came to: kept, under the person's id, or refused with the reason. */
export type StaffKeeping = { isKept: true; staffMemberId: string } | { isKept: false; refusal: string };

export const keptStaffRecord = (staffMemberId: string): StaffKeeping => ({
	isKept: true,
	staffMemberId
});

export const refusedStaffRecord = (refusal: string): StaffKeeping => ({
	isKept: false,
	refusal
});
