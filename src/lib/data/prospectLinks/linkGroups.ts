/** Each linked firm's group: the company numbers of the other firms in it. A firm linked with none is not in the map. */
export type LinkGroups = Map<string, string[]>;

/** The other firms of the group the email must be regarding: every linked firm still on the list. */
export function firmsToCover(companyNumber: string, groups: LinkGroups, suppressed: Set<string>): string[] {
	const others = groups.get(companyNumber) ?? [];
	return others.filter((other) => !suppressed.has(other)).sort();
}

/** Whether an email is regarding exactly the firms its own firm is linked with now. */
export function isRegardingFirms(coveredCompanyNumbers: string[], toCover: string[]): boolean {
	const covered = [...coveredCompanyNumbers].sort();
	return covered.length === toCover.length && covered.every((companyNumber, index) => companyNumber === toCover[index]);
}

/** One row of linked_prospects (0316): a linked firm and the key its group shares. */
export type GroupMembership = { companyNumber: string; groupKey: string };

/** Each firm's group, from the key every member of it shares. */
export function groupsOf(memberships: GroupMembership[]): LinkGroups {
	const membersByKey = new Map<string, string[]>();
	for (const { companyNumber, groupKey } of memberships) membersByKey.set(groupKey, [...(membersByKey.get(groupKey) ?? []), companyNumber]);
	const groups: LinkGroups = new Map();
	for (const members of membersByKey.values()) members.forEach((member) => groups.set(member, members.filter((other) => other !== member)));
	return groups;
}
