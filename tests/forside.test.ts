import { expect, test } from './helpers/mockApi';
import {
    axeTestUtenDekoratøren,
    checkbox,
    gåTil,
    knapp,
    tekst,
    testsBaseUrl,
} from './helpers/utils';
import { nyMeldekortTilUtfylling } from './test-data-generators/MeldekortTestData';
import { nyMeldekortBruker } from './test-data-generators/MeldekortBrukerTestData';

const meldekort = nyMeldekortTilUtfylling();

test.beforeEach(async ({ page, mockApi }) => {
    await mockApi({
        bruker: nyMeldekortBruker({ nesteMeldekort: meldekort }),
        meldekort: [meldekort],
    });
    await gåTil(page, '/');
});

test('Viser vedlikeholdsvarsel i stedet for å starte utfylling', async ({ page }) => {
    await expect(page.getByText(tekst('forsideVedlikeholdTittel'))).toBeVisible();
    await expect(page.getByText(tekst('forsideVedlikeholdTekst'))).toBeVisible();
    await expect(knapp(page, 'startUtfylling')).toBeHidden();
    await expect(checkbox(page, 'forsideBekrefter')).toBeHidden();
});

test('Påbegynt utfylling kan fortsatt fullføres', async ({ page }) => {
    await gåTil(page, `/${meldekort.id}/fraver`);
    await expect(page).toHaveURL(`${testsBaseUrl}/${meldekort.id}/fraver`);
    await expect(knapp(page, 'neste')).toBeVisible();
});

test('Skal ikke ha UU-feil', async ({ page }) => {
    await axeTestUtenDekoratøren(page, 'Forsiden');
});
