# A business that opens itself

Anyone can connect their own Claude from `/connect` without writing to us first. An account nobody invited is no longer held at the contact page: it is sent to `/open-your-business`, carrying the page it asked for (the connector's sign-in, for one), where it finds its company on Companies House, reads the first terms for a business that connects by itself (`src/lib/data/selfDeclaredBusiness/selfConnectedFirstTerms.ts`) and accepts them.

Accepting opens a **new** organisation for the company, named as Companies House names it (with the company number after it where the name is taken), puts the account on it as manager, switches its Business Brain on and keeps the acceptance in `self_declared_businesses` (0498). It never joins an organisation that already exists: staff link the two.

Opening has no connector action, and `rules.json` records the page as exempt from the connector count: only an account still awaiting access can open a business, and the connector lets no such account in, so the connector can never be this door. It is the person's own acceptance of terms, as signing is.

## Held to its own business until staff link it

While its row has no `linked_at`, the account is **held** to that organisation:

- On the site (`holdAccountsToOwnBusiness`, in `hooks.server.ts`) it reaches the public site, its account, the terms, the connector's doors and its business's brain, domain and workflow map; any other page sends it to its brain.
- On the connector (`heldAccountActions.ts`) it is offered only the onboarding run, the brain, domain and workflow map actions and `list_organisations`, and `heldAccountGate.ts` refuses any action naming another organisation.
- Its brain keeps at most the pages, files and file size in `selfDeclaredLimits.ts`.

Its organisation is linked to no lead, so the lead's first-terms hold does not apply: its own acceptance was given on opening.
