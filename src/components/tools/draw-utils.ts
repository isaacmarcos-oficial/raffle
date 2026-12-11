export const MAX_RESULTS = 1000;
export const BIGINT_ONE = BigInt(1);
export const MAX_RANDOM_RANGE = BigInt(2) ** BigInt(53);

export type DrawErrors = Record<string, string>;

export function randomBelow(limit: bigint): bigint {
  if (limit <= BigInt(0) || limit > MAX_RANDOM_RANGE) {
    throw new Error("Este intervalo é grande demais para sortear no navegador.");
  }

  const ceiling = MAX_RANDOM_RANGE - (MAX_RANDOM_RANGE % limit);
  const words = new Uint32Array(2);
  let candidate: bigint;

  do {
    globalThis.crypto.getRandomValues(words);
    candidate = (BigInt(words[0] & 0x1fffff) << BigInt(32)) | BigInt(words[1]);
  } while (candidate >= ceiling);

  return candidate % limit;
}

export function randomIndex(length: number): number {
  return Number(randomBelow(BigInt(length)));
}

export function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = randomIndex(index + 1);
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

export function readList(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function parseInteger(value: string): number | null {
  if (!/^-?\d+$/.test(value.trim())) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : null;
}
