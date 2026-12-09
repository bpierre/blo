export const iconGoal = 1_000_000;
// Identicon pixels across every chart bar, whatever its width.
export const printColumns = 200;
// Trace steps per identicon pixel.
export const printScale = 2;

export function finishTime(seconds: number) {
  if (seconds < 60) return seconds.toFixed(2) + "s";
  const whole = Math.round(seconds);
  return Math.floor(whole / 60) + "m " + (whole % 60) + "s";
}
