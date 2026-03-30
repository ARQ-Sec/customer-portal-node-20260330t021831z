import { createCipheriv } from 'crypto';
export function cipher() { return createCipheriv('aes-128-ecb', Buffer.alloc(16), null); }
