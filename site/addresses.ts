import type { Address } from "blo";

// Deterministic xorshift sequence of varied addresses, one seed per sequence.
export function addressSequence(seed = 0x6d2b79f5) {
  let state = seed >>> 0 || 0x6d2b79f5;
  return (count: number): Address[] =>
    Array.from({ length: count }, (): Address => {
      let hex = "";
      for (let i = 0; i < 5; i++) {
        state ^= state << 13;
        state ^= state >>> 17;
        state ^= state << 5;
        hex += (state >>> 0).toString(16).padStart(8, "0");
      }
      return `0x${hex}`;
    });
}
