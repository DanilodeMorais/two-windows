/**
 * Two phones agree because their clocks agree. Most are right within a fraction of a second; some are minutes off.
 * Each answer of the web server carries the time it was sent, in whole seconds. That is enough to notice a clock that is wrong.
 */
export interface Answer { /** Clock of the device, before asking and after the answer. */ readonly asked: number; readonly came: number; /** The time in the answer, a whole second. */ readonly said: number }
/** Milliseconds to add to the device's clock. Zero when the answers allow the clock to be right. */
export function correction(answers: readonly Answer[]): number {
  let low = -Infinity, high = Infinity;
  for (const { asked, came, said } of answers) { low = Math.max(low, said - came); high = Math.min(high, said + 1000 - asked); }
  if (low > high || !Number.isFinite(low)) return 0;
  return low <= 0 && high >= 0 ? 0 : Math.round((low + high) / 2);
}
export async function askTime(address: string, times = 3): Promise<number> {
  const answers: Answer[] = [];
  for (let i = 0; i < times; i++) {
    try {
      const asked = Date.now(), { headers } = await fetch(`${address}?t=${asked}`, { method: 'HEAD', cache: 'no-store' }), came = Date.now(), said = Date.parse(headers.get('date') ?? '');
      if (said) answers.push({ asked, came, said });
    } catch { break; }
    if (i < times - 1) await new Promise((done) => setTimeout(done, 370));
  }
  return correction(answers);
}
