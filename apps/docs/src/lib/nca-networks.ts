// The network tests for the third quarter of 2026, from "Quality of Service Test Results for Q3 2026" on nca.gov.gh.
// For each town: 1 met the standard, 0 missed it, 2 NCA could not decide. The report has no 4G tests for AT.
import rows from './nca-tests.json';
export const tests = [
  { id: 'setup', label: 'Calls connect', miss: 'calls are slow to connect', rule: 'At least 95% of calls connect in under 10 seconds.' },
  { id: 'voice', label: 'Clear calls', miss: 'calls are not clear', rule: 'The sound scores more than 3.5 out of 5.' },
  { id: '3g', label: '3G signal', miss: 'weak 3G signal', rule: 'The signal is stronger than -105 dBm.' },
  { id: 'data3', label: '3G speed', miss: 'slow 3G', rule: 'Downloads run faster than 1 Mbps on average.' },
  { id: '4g', label: '4G signal', miss: 'weak or no 4G signal', rule: 'The signal is stronger than -120 dBm.' },
  { id: 'data4', label: '4G speed', miss: 'slow 4G', rule: 'Downloads run at 5 Mbps or more on average.' },
  { id: 'access', label: '4G connects', miss: '4G is slow to connect', rule: 'At least 95% of tries connect in under 5 seconds.' },
  { id: 'delay', label: '4G delay', miss: 'long delay on 4G', rule: 'The delay is 80 milliseconds or less.' },
] as const;
export const operators = ['MTN', 'Telecel', 'AT'] as const;
type Results = Partial<Record<(typeof tests)[number]['id'], number>>;
export const towns = (rows as unknown as [string, string, Record<(typeof operators)[number], Results>][]).map(([region, name, by]) => ({ region, name, id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), by }));
export const regions = [...new Set(towns.map((t) => t.region))];
export const passed = (op: (typeof operators)[number], id: (typeof tests)[number]['id']) => towns.filter((t) => t.by[op][id] === 1).length;
export const has = (op: (typeof operators)[number], id: (typeof tests)[number]['id']) => towns.some((t) => t.by[op][id] !== undefined);
