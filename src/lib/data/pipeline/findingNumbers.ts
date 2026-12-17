import {
  noFindingUsed,
  researchTopicLabels,
  researchTopicOrder,
  type ParagraphFinding,
} from "../prospectResearch/researchTopics";

/** One number of the key beside an email: the finding it stands for, as the Findings list names it. */
export type FindingKeyEntry = { number: number; label: string };

/** The small number a line of the email carries, pointing at the finding it came from; null for a line from none. */
export function findingNumberOf(finding: ParagraphFinding): number | null {
  if (finding === noFindingUsed) return null;
  return researchTopicOrder.indexOf(finding) + 1;
}

/** Each finding an email's paragraphs use, once, in number order, so a reader can tell what the numbers mean. */
export function findingKeyOf(findings: ParagraphFinding[]): FindingKeyEntry[] {
  const key = researchTopicOrder.map((topic, index) => ({
    topic,
    number: index + 1,
    label: researchTopicLabels[topic],
  }));
  return key
    .filter(({ topic }) => findings.includes(topic))
    .map(({ number, label }) => ({ number, label }));
}
