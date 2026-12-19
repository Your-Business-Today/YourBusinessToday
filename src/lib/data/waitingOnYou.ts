/** The site's page of everything that waits on the signed-in person, as the connector's list_waiting_on_me lists it. */
export const waitingOnYouPath = '/waiting-on-you';

export const waitingOnYouLabel = 'Waiting on you';

/** One thing that waits on the person: what it is, where it is acted on, where it sits and what is said of it. */
export type WaitingRow = { key: string; title: string; href: string | null; place: string; detail: string };

/**
 * One section of the list under its heading, with how many it holds, what it says when it holds none, and
 * whether each row can be marked seen (what was said to the person), its key then naming the goal or task.
 */
export type WaitingPanel = { key: string; heading: string; count: number; rows: WaitingRow[]; emptyMessage: string; canMarkSeen: boolean };

/** One company's sections under the company's name, or the whole list under no heading when it is one company's. */
export type WaitingGroup = { key: string; heading: string | null; panels: WaitingPanel[] };

export type WaitingOnYouPage = { heading: string; groups: WaitingGroup[] };
