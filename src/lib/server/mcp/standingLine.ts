type Standing = { isAdmin: boolean; isStaff: boolean };

const buildingIsOurs =
	'You are not Your Business Today staff: you raise what is wanted or wrong and answer what is asked of ' +
	'you, and Your Business Today builds it in queue order. How a build is scheduled, sized, claimed or ' +
	'merged is never yours to ask for or to change, and nobody is asked to switch anything on for work to be built.';

/** What the caller's standing with Your Business Today means for them, said once in their context. */
export function standingLine(caller: Standing): string {
	if (caller.isAdmin)
		return 'You are an administrator at Your Business Today, with the clients register and admin as well.';
	if (caller.isStaff) return 'You are staff at Your Business Today, with the clients register as well.';
	return buildingIsOurs;
}
