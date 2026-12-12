import type { BackgroundRun } from './backgroundRun';

/** What asking for a background run did. */
export const backgroundStartKinds = { alreadyRunning: 'alreadyRunning', started: 'started', refused: 'refused' } as const;

export type BackgroundStartKind = (typeof backgroundStartKinds)[keyof typeof backgroundStartKinds];

/** What asking did, with the run already going or the one before the run it started, and why it was refused when it was. */
export type BackgroundStart = { kind: BackgroundStartKind; run: BackgroundRun | null; reason: string };
