import { expect, test } from './helpers/mockApi';
import { axeTestUtenDekoratøren, gåTil, knapp, tekst, testsBaseUrl } from './helpers/utils';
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

test('Viser meldekortet som kan fylles ut', async ({ page }) => {
    await expect(
        page.getByRole('heading', {
            name: tekst('forsideMeldekortTittel', { uke1: meldekort.uke1, uke2: meldekort.uke2 }),
        }),
    ).toBeVisible();
    await expect(page.getByText(tekst('forsideRiktigeOpplysningerTittel'))).toBeVisible();
});

test('Kan navigere til meldekort utfyllingen', async ({ page }) => {
    await knapp(page, 'startUtfylling').click();
    await expect(page).toHaveURL(`${testsBaseUrl}/${meldekort.id}/fyll-ut`);
});

test('Viser hilsen uten navn når navnet mangler', async ({ page }) => {
    await expect(page.getByText(tekst('forsideHilsen'), { exact: true })).toBeVisible();
});

test('Viser hilsen med fullt navn', async ({ page, mockApi }) => {
    await mockApi({
        bruker: nyMeldekortBruker({
            nesteMeldekort: meldekort,
            navn: { fornavn: 'Kari', mellomnavn: 'Mellom', etternavn: 'Nordmann' },
        }),
        meldekort: [meldekort],
    });
    await gåTil(page, '/');

    await expect(
        page.getByText(tekst('forsideHilsenMedNavn', { navn: 'Kari Mellom Nordmann' })),
    ).toBeVisible();
});

test('Skal ikke ha UU-feil', async ({ page }) => {
    await axeTestUtenDekoratøren(page, 'Forsiden');
});
