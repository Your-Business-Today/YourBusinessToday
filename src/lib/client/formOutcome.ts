const lowestRefusalStatus = 400;

/** Whether the page's status says the form's action refused, rather than did what was asked. */
export function isRefusalStatus(status: number): boolean {
	return status >= lowestRefusalStatus;
}
