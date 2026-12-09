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

test('Skal ikke ha UU-feil', async ({ page }) => {
    await axeTestUtenDekoratøren(page, 'Forsiden');
});
