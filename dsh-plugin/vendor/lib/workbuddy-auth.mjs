/** A credential owned and refreshed by the dsh-connect-workbuddy vault. */
export function isDshVaultAuth(document) {
  return document?.version === 1
    && typeof document.accountId === 'string' && document.accountId.length > 0
    && Number.isFinite(document.refreshedAtMs) && document.refreshedAtMs > 0;
}

/** WorkBuddy login files use Unix milliseconds, while vaults and JWTs use seconds. */
export function authExpiryMs(value) {
  if (typeof value !== 'number' && typeof value !== 'string') return 0;
  const time = Number(value);
  if (!Number.isFinite(time) || time <= 0 || time > 8.64e15) return 0;
  return time < 1e12 ? time * 1000 : time;
}
