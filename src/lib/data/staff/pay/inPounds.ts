const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

/** An amount in pounds and pence, as £2,329.06. */
export const inPounds = (amount: number) => pounds.format(amount);
