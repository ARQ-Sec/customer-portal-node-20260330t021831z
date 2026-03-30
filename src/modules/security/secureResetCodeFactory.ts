import { randomInt } from 'crypto';
export function issueSecureResetCode(): string { return `${randomInt(100000, 999999)}`; }
