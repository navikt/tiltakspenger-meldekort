import { expect, test } from '@playwright/test';
import { getUkenummer } from '../packages/client/src/utils/datetime';

test('ukenummer følger ISO-uker, slik som backend', () => {
    expect(getUkenummer('2026-12-28')).toBe(53);
    expect(getUkenummer('2027-01-03')).toBe(53);
    expect(getUkenummer('2027-01-04')).toBe(1);
    expect(getUkenummer('2027-03-22')).toBe(12);
});
