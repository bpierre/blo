<div align="center">
<img width="860" alt="blo" src="https://github.com/bpierre/blo/assets/36158/7ddc0bf0-076d-4c5a-8624-cc8646e4c5aa">
  <br><strong>blo</strong> is a small and fast library to generate Ethereum identicons.
  <br><a href="https://blo.bpier.re">blo.bpier.re</a>
  <br><br>
</div>

<p align=center><a href="https://www.npmjs.com/package/blo"><img src="https://img.shields.io/npm/v/blo?colorB=007ec6" alt="npm version"></a> <a href="https://bundlejs.com/?q=blo"><img src="https://deno.bundlejs.com/badge?q=blo" alt="Bundle size"></a> <a href="https://github.com/bpierre/blo/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/blo?colorB=007ec6" alt="License: MIT"></a></p>

## Features

- **[0.73 kB](#library-comparison)** gzipped for `blo()`, with zero dependencies.
- **[~300k icons/sec in Chrome](#benchmark)**.
- Sharp SVGs at any size.
- [TypeScript definitions](./src/types.ts) included.
- Works in browsers, Bun and Node.js.

## Getting Started

```sh
npm i blo
```

```ts
import { blo } from "blo";

img.src = blo("0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045");
```

### React

```tsx
<img src={blo(address)} alt={address} />
```

## Library Comparison

| Library                               |        Icons/s[^1] | Size                                                                                                       | Types                                        | Environment[^2]                                | Rendering |
| ------------------------------------- | -----------------: | ---------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ---------------------------------------------- | --------: |
| <b>blo</b>                            |            332,047 | [![](https://img.shields.io/badge/0.73kB-6ead0a)](https://bundlejs.com/?bundle&q=blo)[^3]                  | ![](https://img.shields.io/badge/yes-6ead0a) | ![](https://img.shields.io/badge/all-6ead0a)   |       SVG |
| <nobr>blo/wasm (experimental)</nobr>  |          1,376,761 | [![](https://img.shields.io/badge/3.47kB-ee4433)](./experimental/wasm/README.md)[^3]                       | ![](https://img.shields.io/badge/yes-6ead0a) | ![](https://img.shields.io/badge/all-6ead0a)   |       SVG |
| <nobr>ethereum-blockies-base64</nobr> |              2,250 | [![](https://img.shields.io/badge/2.75kB-ee4433)](https://bundlejs.com/?bundle&q=ethereum-blockies-base64) | ![](https://img.shields.io/badge/no-ee4433)  | ![](https://img.shields.io/badge/all-6ead0a)   |       PNG |
| <nobr>blockies-react-svg</nobr>       |             76,124 | [![](https://img.shields.io/badge/4.00kB-ee4433)](https://bundlejs.com/?bundle&q=blockies-react-svg)       | ![](https://img.shields.io/badge/yes-6ead0a) | ![](https://img.shields.io/badge/react-ee4433) |       SVG |
| <nobr>@download/blockies</nobr>       |              1,187 | [![](https://img.shields.io/badge/0.67kB-6ead0a)](https://bundlejs.com/?bundle&q=%40download%2Fblockies)   | ![](https://img.shields.io/badge/no-ee4433)  | ![](https://img.shields.io/badge/dom-ee4433)   |    Canvas |
| <nobr>blockies-ts</nobr>              |              1,200 | [![](https://img.shields.io/badge/1.31kB-6ead0a)](https://bundlejs.com/?bundle&q=blockies-ts)              | ![](https://img.shields.io/badge/yes-6ead0a) | ![](https://img.shields.io/badge/dom-ee4433)   |    Canvas |
| <nobr>react-blockies</nobr>           |              1,172 | [![](https://img.shields.io/badge/4.72kB-ee4433)](https://bundlejs.com/?bundle&q=react-blockies)           | ![](https://img.shields.io/badge/no-ee4433)  | ![](https://img.shields.io/badge/react-ee4433) |    Canvas |

[^1]: Median [data URI generation speed](#benchmark) in desktop Chrome.
[^2]: “All” means browsers, Bun and Node.js, with no framework required.
[^3]: Gzipped after esbuild minification of `blo` (JS) or `blo` and `init` (Wasm).

## API

<details>
<summary><b><code>blo(address: Address, size = 64): string</code></b></summary>
<br>

Returns an SVG data URI for `img.src`. Pass a size in pixels or resize the image with CSS.

</details>

<details>
<summary><b><code>bloSvg(address: Address, size = 64): string</code></b></summary>
<br>

Returns the SVG markup. The size is in pixels.

</details>

<details>
<summary><b><code>bloImage(address: Address): BloImage</code></b></summary>
<br>

Returns the [left half of the grid and the color palette](./src/types.ts). Mirror the grid to draw the right half.
The [Bun](./demos/bun) and [Node.js](./demos/node) demos draw icons in the terminal.

<img width="400" src="https://github.com/bpierre/blo/assets/36158/a7c86d01-f003-49d7-8f9e-93097b502872" alt="Ethereum identicon rendered in the terminal">

</details>

## Experimental Wasm

The [Wasm build](./experimental/wasm/README.md) has the same API and initializes automatically on first use.

```ts
import { blo, init } from "blo/wasm";

init(); // Optional
img.src = blo(address);
```

## Benchmark

Measured in Chrome 159 on Linux with an AMD Ryzen 7 PRO 7840U. Median of nine samples per library, measuring 128×128 data URI generation.

[Raw results](./benchmark/browser/chrome-results.json) · [Run the benchmark](./benchmark/browser)

## FAQ

### Does blo use the same algorithm as Etherscan and MetaMask?

Yes.

### Can I pass an ENS name?

Resolve the name first, then pass the address to `blo()`.

### Can I use other inputs?

You can use other strings as seeds. In TypeScript, prefix them with `0x` to match the `Address` type.

### Why blo?

It’s short for [blockies](https://github.com/ethereum/blockies).

## Acknowledgements

- blo is a modernized version of [ethereum-blockies-base64](https://github.com/MyCryptoHQ/ethereum-blockies-base64), which I think was based on [ethereum/blockies](https://github.com/ethereum/blockies).
- This README style was heavily inspired by [colord](https://github.com/omgovich/colord).
- The visual was made in collaboration with [@dizzypaty](https://twitter.com/dizzypaty) 💖.

## Contributing

[Build, test and run blo locally](./CONTRIBUTING.md).

## License

[MIT](./LICENSE)
