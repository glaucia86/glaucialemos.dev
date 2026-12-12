// Local, deterministic teaching examples. All money is in centavos.
export function dish(pricePerKilo: number, sale: number) {
  const cost = 800 + Math.round(pricePerKilo * 250 / 1000);
  return { cost, contribution: sale - cost, margin: (sale - cost) / sale };
}

export const budget = 1_000_000;
export function approvals(amount: number, serialized: boolean) {
  const first = amount > 0 && amount <= budget;
  const afterFirst = first ? budget - amount : budget;
  // Without a lock, both transactions read the same initial balance before either debit.
  const secondRead = serialized ? afterFirst : budget;
  const second = amount > 0 && amount <= secondRead;
  return { first, secondRead, second, balance: afterFirst - (second ? amount : 0) };
}

export const reviewCases = [
  { amount: 700000, expected: true },
  { amount: budget, expected: true },
  { amount: budget + 1, expected: false },
  { amount: 0, expected: false },
];

export function review(positive: boolean, inclusive: boolean) {
  return reviewCases.map(({ amount, expected }) => {
    const approved = (!positive || amount > 0) && (inclusive ? amount <= budget : amount < budget);
    return { amount, approved, expected, pass: approved === expected };
  });
}
