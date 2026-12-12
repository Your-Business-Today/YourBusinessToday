import type { MarkedDeadline } from '$lib/data/companyDeadlines/deadlineMarks';

/** The to-do a warning puts on each of its owners. */
export type WarningTodo = { title: string; notes: string; dueDate: string };

/** One warning to send: what it is kept as on the marks, its to-do, and whom it goes to. */
export type DeadlineWarning = { mark: MarkedDeadline; todo: WarningTodo; ownerAccountIds: string[] };
