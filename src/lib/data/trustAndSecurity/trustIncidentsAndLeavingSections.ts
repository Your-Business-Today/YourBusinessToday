import { companyDetails } from "$lib/data/companyDetails";
import type { LegalSection } from "$lib/data/legalDocument";
import { openFact } from "./openFact";

export const trustIncidentsAndLeavingSections: LegalSection[] = [
  {
    heading: "If something goes wrong",
    paragraphs: [
      `Tell us at ${companyDetails.consultingEmail}.`,
      "If a breach touches your business’s personal data, we tell you within 24 hours of finding out, so your own 72 hours to tell the Information Commissioner can start.",
      "We tell you what happened, whose data and how much, what it is likely to mean, what we are doing about it and who to talk to at YBT. More follows as we learn it.",
    ],
    listItems: [
      `Phone number to call: ${openFact("the number a client calls")}`,
      `security.txt: ${openFact("published at yourbusiness.today/.well-known/security.txt")}`,
    ],
  },
  {
    heading: "When you leave",
    paragraphs: [
      "When the engagement ends you get a full export of your data. We delete it within 30 days of delivering the export, and the backups expire after that. You get a certificate of deletion once it is done.",
    ],
  },
  {
    heading: "What we do not do yet",
    paragraphs: [
      "We say plainly what we do not hold yet, so you can weigh it.",
    ],
    listItems: [
      openFact(
        "what we do not hold yet, such as ISO 27001 or SOC 2, and anything else we do not do yet",
      ),
    ],
  },
];
