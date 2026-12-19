<div align="center">
<img width="860" alt="blo" src="https://github.com/bpierre/blo/assets/36158/7ddc0bf0-076d-4c5a-8624-cc8646e4c5aa">
  <br><strong><a href="https://blo.bpier.re">blo</a></strong> is a tiny, extremely fast Ethereum identicon generator.
  <br><br>
</div>

<p align=center><a href="https://www.npmjs.com/package/blo"><img src="https://img.shields.io/npm/v/blo?colorB=007ec6" alt="npm version"></a> <a href="https://bundlejs.com/?q=blo"><img src="https://deno.bundlejs.com/badge?q=blo" alt="Bundle size"></a> <a href="https://github.com/bpierre/blo/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/blo?colorB=007ec6" alt="License: MIT"></a></p>

- **[730 bytes](#library-comparison)** gzipped, with zero dependencies.
- **[Fastest](#library-comparison)** of six JavaScript libraries tested.
- Returns an SVG data URI ready for `img.src`.
- Works in browsers, Bun and Node.js (no DOM required).

Used by [MetaMask](https://github.com/MetaMask/metamask-design-system/blob/e15e499e13b7244459e4286a75305c9fc833266a/packages/design-system-react/src/components/temp-components/Blockies/Blockies.tsx#L13), [Safe](https://github.com/safe-global/safe-wallet-monorepo/blob/00626fe252b3c9fb28c7e0b409abee39a179e1c6/packages/views/src/components/common/Identicon/index.tsx#L19) and [Aave](https://github.com/aave/interface/blob/605f189cf9067139429f2902352e97b712690882/src/components/UserDisplay.tsx#L36).

## Getting Started

```sh
npm install blo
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

In our [Chrome benchmark](#benchmark), `blo()` generated **4.4× as many icons per second** as the next fastest JavaScript library tested.

| Library                                       | Time for 1M icons[^1] |  Gzip[^2] | Output       | Requires    |
| --------------------------------------------- | --------------------: | --------: | ------------ | ----------- |
| **blo**                                       |            **3.01 s** | **730 B** | SVG          | JS only     |
| [blo/wasm](#experimental-wasm) (experimental) |                0.73 s |   3,470 B | SVG          | JS + Wasm   |
| blockies-react-svg                            |               13.14 s |   1,095 B | SVG          | React       |
| ethereum-blockies-base64                      |                7m 24s |   2,761 B | PNG          | JS only     |
| blockies-ts                                   |               13m 54s |   1,272 B | PNG (Canvas) | DOM         |
| @download/blockies                            |                14m 3s |     658 B | PNG (Canvas) | DOM         |
| react-blockies                                |               14m 13s |   2,310 B | PNG (Canvas) | React + DOM |

[^1]: Estimated time to generate one million data URIs at the measured rate, excluding display time.
[^2]: Minified with esbuild and gzipped, excluding React. See [how we measured size](./benchmark/browser/README.md#bundle-sizes).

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
