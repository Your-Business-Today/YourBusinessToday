import { companyDetails } from "$lib/data/companyDetails";
import type { LegalSection } from "$lib/data/legalDocument";
import { openFact } from "./openFact";

const icoRegisterAddress = "https://ico.org.uk/ESDWebPages/Search";
const iasmeRegisterAddress =
  "https://iasme.co.uk/cyber-essentials/certified-organisations/";

export const trustHowWeWorkSections: LegalSection[] = [
  {
    heading: "How we work",
    paragraphs: [
      "This page covers yourbusiness.today and every client portal we build and run. It says how your data is kept safe, so you do not have to ask.",
    ],
    listItems: [
      "Nothing is sent, paid or posted without a named person’s yes.",
      "Every action is recorded under the name of the person who took it.",
      "Your data stays yours, and you can take all of it with you when you leave.",
      `We are ${companyDetails.legalName}, a UK company registered in ${companyDetails.registeredIn} under number ${companyDetails.registrationNumber}, with a named director, and we host in the United Kingdom.`,
    ],
  },
  {
    heading: "Proof",
    paragraphs: [
      "Each fact below can be checked on the public register that holds it.",
    ],
    listItems: [
      `Cyber Essentials: certified. ${openFact("certificate number and its expiry date, and when this was last checked")}`,
      `Information Commissioner’s Office: registered under number ${companyDetails.icoRegistrationNumber}. ${openFact("when this was last checked")}`,
      `Cyber insurance: ${openFact("whether the page may say we hold it, without the limit")}`,
    ],
    links: [
      {
        label: "Search the Cyber Essentials register",
        href: iasmeRegisterAddress,
      },
      { label: "Search the ICO register", href: icoRegisterAddress },
    ],
  },
  {
    heading: "One record’s journey",
    paragraphs: [
      "Take a photo an engineer takes on site, and follow it to your portal.",
    ],
    listItems: [
      "On the phone: it is sent to your portal over an encrypted connection.",
      "In your portal: it is stored, encrypted, in the Azure subscription that runs your portal alone. Only the people your business has given a role that reaches that job can see it.",
      "With us: YBT staff working on your portal can reach it, and every time they do it is under their own name.",
      "When you leave: it goes to you in the full export, then it is deleted.",
    ],
  },
];
