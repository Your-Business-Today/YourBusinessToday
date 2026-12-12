/** The kinds of thing the register keeps, as its kind column allows them. */
export const renewalKinds = ['insurance', 'accreditation', 'membership', 'vehicle_tax', 'mot', 'software_subscription'] as const;

export type RenewalKind = (typeof renewalKinds)[number];

export const renewalKindLabels: Record<RenewalKind, string> = {
	insurance: 'Insurance',
	accreditation: 'Accreditation',
	membership: 'Membership',
	vehicle_tax: 'Vehicle tax',
	mot: 'MOT',
	software_subscription: 'Software subscription'
};

/** Whose a row is: ours, or a named supplier's. */
export const renewalHolders = ['ours', 'supplier'] as const;

export type RenewalHolder = (typeof renewalHolders)[number];

export const renewalHolderLabels: Record<RenewalHolder, string> = { ours: 'Ours', supplier: "A supplier's" };

export const ourHolder: RenewalHolder = 'ours';

/** The longest each typed field may be, as its column allows. */
export const renewalEntryLimits = { longestTitle: 160, longestSupplierName: 160 } as const;
