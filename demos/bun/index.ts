import { bloImage } from "blo";

const SQUARE_WIDTH = 3;

function renderImage([data, palette]: ReturnType<typeof bloImage>) {
  let output = "";
  const currentLine: string[] = [];

  const squares = palette.map(([hue, saturation, lightness]) => {
    const rgb = hsl2rgb(hue, saturation / 100, lightness / 100);
    const [r, g, b] = rgb.map((value) => Math.floor(value * 255));
    return `\x1b[48;2;${r};${g};${b}m${" ".repeat(SQUARE_WIDTH)}\x1b[0m`;
  });

  for (let i = 0; i < data.length; i++) {
    currentLine[i % 4] = squares[data[i]];
    if (i % 4 === 3) {
      output += currentLine.join("");
      output += currentLine.reverse().join("");
      output += "\n";
    }
  }
  return output;
}

function renderIcon(address: `0x${string}`) {
  console.log(
    renderImage(bloImage(address)),
    `\n${address}`,
  );
}

// https://stackoverflow.com/a/64090995
// input: h as an angle in [0,360] and s,l in [0,1]
// output: r,g,b in [0,1]
function hsl2rgb(h: number, s: number, l: number) {
  const a = s * Math.min(l, 1 - l);
  const f = (n: number, k = (n + h / 30) % 12) => (
    l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
  );
  return [f(0), f(8), f(4)];
}

renderIcon("0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045");
