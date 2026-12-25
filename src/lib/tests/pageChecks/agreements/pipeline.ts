import {
  madeUpFirmReadyToSend,
  madeUpFirmToFollowUp,
  madeUpPickedFirmName,
  madeUpPickedFirmNumber,
} from "../madeUp/madeUpPipeline";
import { madeUpStaffMember } from "../madeUp/madeUpStaffMember";
import { nothingProspectedYet } from "../madeUp/madeUpProspecting";
import { madeUpTogether } from "../standIn/madeUpData";
import type { PageAgreement } from "./pageAgreement";

const footerOpening =
  "Why this email: we read Kestrel Lane Kitchens Ltd’s details";

export const pipelineAgreement: PageAgreement = {
  route: "/clients/pipeline",
  agreed:
    "The sales Pipeline: every picked firm counted by stage, the firms at one stage, and one firm open to its email exactly as it will leave, its footer below the drafted words, and above them a key saying what each finding number stands for and that the numbers are not sent. Its closing paragraph can be rewritten alone. The email can carry one picture that opens a page of ours, and can be given its test round and version, and the sent emails are counted by round and version. One copy can be sent as a test to an address of ours, to see whether it lands in the inbox. A firm at Sent that has not answered can be followed up in the same thread.",
  visits: [
    {
      name: "with one firm’s email ready to send",
      address: `/clients/pipeline?firm=${madeUpPickedFirmNumber}`,
      isSignedIn: true,
      isEmpty: false,
      madeUp: () => madeUpFirmReadyToSend,
      mustShow: [
        "Ready to send",
        madeUpPickedFirmName,
        "Your quotes",
        "They are not sent.",
        "In the news",
      ],
      mustOffer: ["Line up to send", "Send now", "Picture", "Rewrite the close", "Test round", "Test rounds", "Send a test"],
    },
    {
      name: "with a firm at Sent to follow up",
      address: `/clients/pipeline?stage=sent&firm=${madeUpPickedFirmNumber}`,
      isSignedIn: true,
      isEmpty: false,
      madeUp: () => madeUpFirmToFollowUp,
      mustShow: [madeUpPickedFirmName, "Your quotes"],
      mustOffer: ["Change the follow-up", "Send follow-up"],
    },
    {
      name: "with nothing picked yet",
      address: "/clients/pipeline",
      isSignedIn: true,
      isEmpty: true,
      madeUp: () => madeUpTogether(madeUpStaffMember, nothingProspectedYet),
      mustShow: ["Ready to send"],
      mustOffer: ["Pick more now"],
    },
  ],
};

export const pickedFirmAgreement: PageAgreement = {
  route: "/clients/picked/[companyNumber]",
  agreed:
    "A picked firm’s own page: its directors, what we hold on them, the warmest way in and its email exactly as it will leave, footer and all, with a press that sends a copy as a test to an address of ours.",
  visits: [
    {
      name: "with its email drafted",
      address: `/clients/picked/${madeUpPickedFirmNumber}`,
      isSignedIn: true,
      isEmpty: false,
      madeUp: () => madeUpFirmReadyToSend,
      mustShow: [
        madeUpPickedFirmName,
        "Your quotes",
        footerOpening,
        "number 17329446",
        "Stop emails from us here",
      ],
      mustOffer: ["Send now", "Send a test", "Rewrite the close"],
    },
  ],
};
