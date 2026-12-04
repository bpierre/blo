import { createIcon } from "@download/blockies";
import makeBlockiesUrl from "blockies-react-svg/dist/es/makeBlockiesUrl.mjs";
import { create } from "blockies-ts";
import makeBlockie from "ethereum-blockies-base64";
import ReactBlockies from "react-blockies";

import { type Address, blo } from "blo";
import { blo as bloWasm } from "blo/wasm";

export { init } from "blo/wasm";
export const iconSize = 128;
const gridSize = 8;
const scale = iconSize / gridSize;

// The legacy CommonJS package exposes its component under `default` when
// imported from an ES module. Support both package interop shapes.
const Identicon = (ReactBlockies as typeof ReactBlockies & {
  default?: typeof ReactBlockies;
}).default ?? ReactBlockies;

// 8×8 icons at 128 raster pixels, displayed at 64×64 as in the original page.
export const libraries: Record<string, (address: Address) => string> = {
  "blo": (address) => blo(address, iconSize),
  "blo/wasm": (address) => bloWasm(address, iconSize),
  "ethereum-blockies-base64": (address) => makeBlockie(address.toLowerCase()),
  "blockies-react-svg": (address) => makeBlockiesUrl(address, gridSize, false, scale),
  "@download/blockies": (address) =>
    createIcon({
      seed: address.toLowerCase(),
      size: gridSize,
      scale,
    }).toDataURL(),
  "blockies-ts": (address) =>
    create({
      seed: address.toLowerCase(),
      size: gridSize,
      scale,
    }).toDataURL(),
  "react-blockies": (address) => {
    const canvas = document.createElement("canvas");
    Identicon.prototype.generateIdenticon.call({ identicon: canvas }, {
      seed: address.toLowerCase(),
      size: gridSize,
      scale,
    });
    return canvas.toDataURL();
  },
};
