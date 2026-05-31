export function parseQuery(input) {
  const raw = input == null ? '' : String(input);
  const trimmed = raw.trim();
  const tokens = trimmed.length === 0 ? [] : trimmed.split(/\s+/);
  return {
    raw: trimmed,
    tokens,
    isEmpty: tokens.length === 0,
    lowercase: trimmed.toLowerCase()
  };
}
