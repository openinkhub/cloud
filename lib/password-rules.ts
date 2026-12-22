// The same rules as the Engine (src/portal/password.ts): shown while the customer types.
export const RULES: [string, (p: string) => boolean][] = [
  ['At least 10 characters', (p) => p.length >= 10],
  ['One lowercase letter (a-z)', (p) => /[a-z]/.test(p)],
  ['One capital letter (A-Z)', (p) => /[A-Z]/.test(p)],
  ['One number (0-9)', (p) => /\d/.test(p)],
  ['One special character, for example ! @ # $ % & *', (p) => /[^A-Za-z0-9\s]/.test(p)],
];
export const missingRules = (p: string) => RULES.filter(([, ok]) => !ok(p)).map(([l]) => l);
