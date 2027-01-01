// The sums for the GRA example. On its own, so that the calculator loads nothing else.
/** Monthly income tax bands for people who live in Ghana, from 1 September 2026 (Act 1178). Each size is the width of the band in cedis. The last one has no end. */
export const bands = [{ size: 588, rate: 0 }, { size: 80, rate: 5 }, { size: 100, rate: 10 }, { size: 2900, rate: 17.5 }, { size: 16000, rate: 25 }, { size: 30332, rate: 30 }, { size: Infinity, rate: 35 }];
export const taxOn = (income: number) => bands.reduce(({ left, tax }, b) => { const part = Math.min(left, b.size); return { left: left - part, tax: tax + part * b.rate / 100 }; }, { left: income, tax: 0 }).tax;
export const cedis = (n: number, pence = false) => `GH₵ ${n.toLocaleString('en-GB', { minimumFractionDigits: pence ? 2 : 0, maximumFractionDigits: pence ? 2 : 0 })}`;
const upTo = (i: number) => bands.slice(0, i + 1).reduce((t, b) => t + b.size, 0);
export const bandRows = bands.map((b, i) => [i === 0 ? `Up to ${cedis(upTo(0))}` : i === bands.length - 1 ? `Over ${cedis(upTo(i - 1))}` : `${cedis(upTo(i - 1))} to ${cedis(upTo(i))}`, b.rate ? `${b.rate}%` : 'No tax']);
