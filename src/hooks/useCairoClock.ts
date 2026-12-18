import { useMemo } from 'react';

/**
 * Returns a DST-accurate Cairo timezone label (e.g. "Cairo, Egypt (UTC+2)" or "(UTC+3)")
 * without running a 1-second timer or hardcoding EET during summer DST (EEST).
 */
export function useCairoTimezone(): string {
  return useMemo(() => {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Africa/Cairo',
        timeZoneName: 'shortOffset',
      }).formatToParts(new Date());
      const tzPart = parts.find((p) => p.type === 'timeZoneName')?.value;
      const offset = tzPart ? tzPart.replace('GMT', 'UTC') : 'UTC+2';
      return `Cairo, Egypt (${offset})`;
    } catch {
      return 'Cairo, Egypt (UTC+2)';
    }
  }, []);
}
