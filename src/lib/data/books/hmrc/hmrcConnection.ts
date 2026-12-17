/** HMRC's two services: the sandbox, with its made-up companies, and the live one, once HMRC has granted YBT production credentials. */
export const HmrcEnvironment = { sandbox: 'sandbox', production: 'production' } as const;
export type HmrcEnvironment = (typeof HmrcEnvironment)[keyof typeof HmrcEnvironment];

/** Where an organisation's HMRC sign-in stands: which HMRC, and the day it was signed in. The tokens are never part of it. */
export type HmrcConnection = { environment: HmrcEnvironment; connectedOn: string };
