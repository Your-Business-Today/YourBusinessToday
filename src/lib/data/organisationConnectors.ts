/** What the columns of 0464 hold, stated once for the connector, and how many connectors one call records. */
export const organisationConnectorLimits = { longestName: 120, longestHolds: 500, mostRecordedAtOnce: 40 } as const;

/** A connector a person's Claude found switched on for a business, and what it holds of it. */
export type OrganisationConnector = { name: string; holds: string };
