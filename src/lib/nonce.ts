import { randomUUID } from 'node:crypto';

const store = new Map();
const TTL_MS = 5 * 60 * 1000;

export function createNonce(publicKey) {
  const nonce = randomUUID();
  store.set(publicKey, { nonce, expiresAt: Date.now() + TTL_MS });
  return nonce;
}

export function consumeNonce(publicKey) {
  const entry = store.get(publicKey);
  if (!entry) return null;
  store.delete(publicKey);
  if (Date.now() > entry.expiresAt) return null;
  return entry.nonce;
}
