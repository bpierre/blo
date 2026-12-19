# Contributing to blo

## Build

Install Node.js, pnpm and stable Rust. From the repository root, run

```sh
rustup target add wasm32-unknown-unknown
pnpm install --frozen-lockfile
pnpm build
```

This builds the JavaScript and Wasm entries used by the demos.

## Tests

Run `pnpm test` to rebuild both entries, check their outputs and initialization,
and test the browser benchmark runner and website.

With the `v2.1.0` tag available locally, run `pnpm test:baseline` after the build
to compare both entries against that release.

## Benchmarks

Follow the [browser benchmark setup](./benchmark/browser) to install the extra
dependencies and run the comparison. Those dependencies also enable
`pnpm check:tooling`.

For the command-line comparison, install Bun and run `pnpm --dir benchmark bench`
after building blo and installing the benchmark dependencies.

## Website

Install Bun and run `pnpm site:dev` for local development or `pnpm site:build`
to build the static site.
