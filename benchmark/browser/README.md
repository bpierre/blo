# Browser benchmark

The original browser benchmark's centered white table, score bars, native Run
buttons, and two 64×64 previews per row, with a new runner and a Rust/Wasm row.

Libraries:

- blo (current package)
- blo/wasm (current package)
- ethereum-blockies-base64
- blockies-react-svg
- @download/blockies
- blockies-ts
- react-blockies

Install repository and benchmark dependencies and the Rust Wasm target, then
run from the repository root:

```sh
pnpm install
pnpm --dir benchmark install
rustup target add wasm32-unknown-unknown
pnpm run bench:browser
```

Open **http://127.0.0.1:5174**. Vite bundles the benchmark and all
seven libraries into one script. Both blo rows use the built package entries.
The JSON export includes Wasm initialization time and native base64 availability.
The adapter uses native byte-to-base64 encoding when available and the Wasm
encoder otherwise. No CDN is needed.

To repeat the [README comparison](../../README.md#benchmark), select **9** samples
and a minimum of **1000** calls per sample. Click **Run all** and keep Chrome in
the foreground. The [published results](./chrome-results.json) come from the
second of three runs on Chrome 159.0.8154.112 with Vite 8.4.4. That run had the
median throughput for both blo builds.

Use each row's **Run** button, or **Run all**. Select minimum calls per sample and
sample count underneath. The runner calibrates actual call counts to target
250 ms of generation per sample, so fast implementations aren't compared using
just a few timer ticks. After each completed sample, every row renders its first address in the **Sample**
column. **Example** keeps the fixed reference address. Hover over either icon to see its address. Score bars compare completed
throughput measurements. Stop discards incomplete results; JSON export includes
only completed results, with their raw sample timings, actual call counts, batch
sizes, and settings.

The old page measured React mounts. This replacement measures **data URI
generation**, including SVG/base64 or canvas/PNG encoding, and consumes every
output. DOM display and React mounting are excluded. Canvas libraries generate
128×128 raster images, displayed at 64×64, matching the original page's settings.
The React library's own canvas generator is called directly, as in the existing
CLI benchmark, without react-component-benchmark.

Runs warm each implementation, alternate measurement order between samples,
and report the median. All libraries in a Run all comparison receive the same
addresses, with equal call counts for blo and blo/wasm. Other libraries
use the same address prefixes with individually calibrated counts. Addresses are
generated before timing from one continuous sequence and are fresh on every run;
warmup and timed addresses are distinct. This prevents blockies-react-svg's
internal cache from substituting lookups for icon generation. Both Blo implementations
are checked for identical output before benchmarking and matching checksums
when run together.

DOM canvas APIs require the main browser thread. Warmup starts with one icon,
yields, and grows the batch until it can measure generation reliably. The runner yields between
calibrated batches targeting 50 ms so previews and Stop remain responsive. Yields,
address generation, and preview updates are excluded from timings. Keep the tab
visible and use larger sample counts for more stable measurements.

Choose a different port with:

```sh
BLO_BENCH_PORT=5180 pnpm run bench:browser
```

Changing Rust, TypeScript, or dependency versions requires rerunning the command
to rebuild. HTML and CSS edits need only a reload. The
all-library CLI benchmark in `benchmark/index.ts` uses the same adapters and image size. The separate
Rust/Wasm CLI experiment still benchmarks all three Blo APIs.

## Bundle sizes

The [comparison](../../README.md#library-comparison) measures each public import
in a separate browser bundle. We used esbuild 0.28.2 with `bundle: true`,
`minify: true`, `format: "esm"` and `external: ["react"]`, then counted the bytes
from Node’s `gzipSync` at its default level.

The entry files re-export `blo` from `blo`, `blo` and `init` from `blo/wasm`,
`createIcon` from `@download/blockies`, `create` from `blockies-ts`, or the default
export of each remaining package.

For React libraries, size covers the public component. The speed test calls the
underlying generator directly.
