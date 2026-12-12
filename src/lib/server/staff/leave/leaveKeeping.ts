/** What a holiday command came to: done, with what to tell the person, or refused with the reason. */
export type LeaveKeeping = { isKept: true; message: string } | { isKept: false; refusal: string };

export const keptLeave = (message: string): LeaveKeeping => ({ isKept: true, message });

export const refusedLeave = (refusal: string): LeaveKeeping => ({ isKept: false, refusal });
