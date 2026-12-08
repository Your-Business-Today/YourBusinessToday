/** A fact the page cannot state until someone confirms it, shown in brackets so nobody mistakes it for a promise. */
export function openFact(whatIsToBeConfirmed: string): string {
  return `[To confirm: ${whatIsToBeConfirmed}]`;
}
