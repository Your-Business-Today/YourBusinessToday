# Leads that never sign

Chunk A3 of the brain and workflows plan (task c008a282, migration 0490) carries out "If you do not go ahead" in the first terms. Jeremy and Nigel agreed the days: 60 to choose after a lead first sees its roadmap, then 30 to delete, with a person pressing Delete.

## When a lead has said No

Worked out each time it is read, never stored (`src/lib/data/leadNo/leadNoStanding.ts`), from four routes. The earliest No counts.

| Route | Counts as a No on | Deletion due by |
| --- | --- | --- |
| The latest quote sent was declined | the day it was declined | 30 days later |
| The lead told us, and staff recorded it (`lead_refusals`) | the day they told us | 30 days later |
| No choice 60 days after the lead first saw its AI-first map (0480) | day 60 | day 90 |
| The lead's organisation never had its first terms accepted | 90 days after it opened | that same day |

A lead that accepted a quote, or a company on the Clients register, has gone ahead and nothing is ever due.

## Deleting

Nothing deletes by itself. The lead's page (section *If they do not go ahead*) and `read_lead_deletion` show the certificate of deletion drafted from what the lead holds (`lead_material_counts`); `list_leads_due_for_deletion` lists every lead due. A person reads it and presses Delete (or says yes to `delete_lead_data`). That removes the organisation's stored files, then `clear_lead_material` in one transaction clears the pre-onboarding answers, deletes the organisation with its brain, maps, domain, connectors, documents and chats, and keeps the record in `lead_data_deletions` with the certificate. The certificate is then emailed to the lead's primary contact, or else the first contact with an email, copied to consulting@, as the first terms promise; `certificate_sent_to` and `certificate_sent_at` (0491) keep where it went. Where no contact has an email or the email fails, the deletion still stands and the lead's page says the certificate is still to send by hand. The company stays on the register with its quotes and first terms links, which are Your Business Today's own records.

An organisation with a project, or holding records always kept (books, a board, staff), is refused, and a person clears it by hand.
