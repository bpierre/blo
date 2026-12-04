import { createAdapter } from "../../src/wasm/adapter.js";

/** Low-level experiment: supply bytes or a compiled module for a separate instance. */
export async function createBloWasm(source: BufferSource | WebAssembly.Module) {
  const instance = source instanceof WebAssembly.Module
    ? await WebAssembly.instantiate(source)
    : (await WebAssembly.instantiate(source)).instance;
  return createAdapter(instance);
}
