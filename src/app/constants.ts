import { Verdict } from "./types";

export const VERDICT_VALUES: { key: string, value:Verdict }[] = [
    { key: 'safe', value: 'safe' },
    { key: 'unsafe', value: 'unsafe' },
    { key: 'unknown', value: 'unknown' }
];
