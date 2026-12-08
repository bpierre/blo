export const iconGoal = 1_000_000;

export function finishTime(seconds: number) {
  if (seconds < 60) return seconds.toFixed(2) + "s";
  const whole = Math.round(seconds);
  return Math.floor(whole / 60) + "m " + (whole % 60) + "s";
}
