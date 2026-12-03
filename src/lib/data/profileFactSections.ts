import type { CredentialKind, PositionKind } from './profileFactRules';

/** Which positions the person page shows under Career, and which under Education and qualifications. */
export const careerKinds: PositionKind[] = ['job', 'board_seat', 'membership', 'volunteering'];
export const educationKinds: PositionKind[] = ['education'];

/** Credentials shown under Education and qualifications; the rest are shown under Skills. */
export const qualificationKinds: CredentialKind[] = ['qualification'];
