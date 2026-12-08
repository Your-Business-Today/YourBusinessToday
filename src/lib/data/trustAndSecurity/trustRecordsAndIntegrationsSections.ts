import type { LegalSection } from "$lib/data/legalDocument";
import { openFact } from "./openFact";

export const trustRecordsAndIntegrationsSections: LegalSection[] = [
  {
    heading: "Sensitive staff records",
    paragraphs: [
      "Some portals keep records about your own staff: incidents, absence, right to work checks and driving licence checks.",
    ],
    listItems: [
      "Who sees them: only the roles your business gives them to.",
      `How long they are kept: ${openFact("the keeping period for each kind of record")}`,
    ],
  },
  {
    heading: "Connections to other systems",
    paragraphs: [
      "Where your portal connects to another system, it does so with access your business grants, and your business can take it away.",
    ],
    listItems: [
      `Xero: ${openFact("what access we hold and how a client switches it off")}`,
      `Microsoft 365: ${openFact("what access we hold and how a client switches it off")}`,
      `Dwellant: ${openFact("what access we hold and how a client switches it off")}`,
      `OneTrace: ${openFact("what access we hold and how a client switches it off")}`,
    ],
  },
];
