import { Page } from '@playwright/test';
import { ApiScenario, expect, MockApi, test } from './helpers/mockApi';
import {
    axeTestUtenDekoratøren,
    checkbox,
    gåTil,
    knapp,
    lenke,
    radio,
    tekst,
    tekstSegmenter,
    testsBaseUrl,
} from './helpers/utils';
import {
    antallDagerMedStatus,
    fyllUtSteg,
    sendInn,
    velgDagKnapper,
    velgStatusForNesteDag,
} from './helpers/utfylling';
import { MeldekortDagStatus } from '../packages/common/src/typer/MeldekortBruker';
import { MeldekortUtfyltDTO } from '../packages/common/src/typer/BrukersMeldekortUtfylling';
import { ErrorCodes } from '../packages/client/src/utils/apiClient';
import { nyMeldekortTilUtfylling } from './test-data-generators/MeldekortTestData';
import { nyMeldekortBruker } from './test-data-generators/MeldekortBrukerTestData';

// Utfylling av mange dager via modalen tar tid, særlig i Safari
test.describe.configure({ timeout: 60_000 });

// 14 dager uten noen besvarte, og maks 10 dager som kan fylles ut
const meldekort = nyMeldekortTilUtfylling();

const startUtfylling = async (page: Page, mockApi: MockApi, scenario: ApiScenario = {}) => {
    await mockApi({ meldekort: [meldekort], ...scenario });
    await gåTil(page, `/${meldekort.id}/fyll-ut`);
};

test.describe('Meldekort steg', () => {
    test.beforeEach(async ({ page, mockApi }) => {
        await startUtfylling(page, mockApi);
    });

    test('Viser antall tiltaksdager og antall registrerte dager', async ({ page }) => {
        await expect(
            page.getByText(tekst('antallTiltaksdager', { antall: meldekort.maksAntallDager })),
        ).toBeVisible();
        await expect(
            page.getByText(
                tekst('antallDagerRegistrert', { antall: 0, maks: meldekort.maksAntallDager }),
            ),
        ).toBeVisible();
        await axeTestUtenDekoratøren(page, 'Utfylling uten registrerte dager');
    });

    test('Kan ikke gå videre uten å fylle ut noen dager', async ({ page }) => {
        await knapp(page, 'neste').click();

        await expect(page.locator(':focus')).toContainText(tekst('forFaDagerTittel'));
        await expect(
            page.getByText(
                tekst('forFaDagerVarsel', { antall: 0, maks: meldekort.maksAntallDager }),
            ),
        ).toBeVisible();
        await expect(page).toHaveURL(/fyll-ut$/);
        await axeTestUtenDekoratøren(page, 'Utfylling uten utfylte dager');
    });

    test('Kan ikke gå videre før alle dagene er fylt ut', async ({ page }) => {
        const forFaDager = page.getByText(tekst('forFaDagerTittel'));

        for (let i = 0; i < meldekort.maksAntallDager - 1; ++i) {
            await velgStatusForNesteDag(page, 'utfyllingValgDeltatt');
        }
        await expect(forFaDager).toBeHidden();

        await knapp(page, 'neste').click();
        await expect(forFaDager).toBeVisible();
        await expect(
            page.getByText(
                tekst('forFaDagerVarsel', {
                    antall: meldekort.maksAntallDager - 1,
                    maks: meldekort.maksAntallDager,
                }),
            ),
        ).toBeVisible();
        await expect(page).toHaveURL(/fyll-ut$/);

        await velgStatusForNesteDag(page, 'utfyllingValgDeltatt');
        await expect(forFaDager).toBeHidden();
        await knapp(page, 'neste').click();
        await expect(page).toHaveURL(/send-inn$/);
    });

    test('Kan ikke gå videre med for mange dager utfylt', async ({ page, mockApi }) => {
        // Med helg kan alle 14 dagene fylles ut, mens maks er 10
        await startUtfylling(page, mockApi, {
            bruker: nyMeldekortBruker({ kanSendeInnHelgForMeldekort: true }),
        });

        for (let i = 0; i < meldekort.maksAntallDager + 1; ++i) {
            await velgStatusForNesteDag(page, 'utfyllingValgDeltatt');
        }

        const forMangeDager = page.getByText(
            tekst('forMangeDagerBesvart', { maks: meldekort.maksAntallDager }),
        );
        await expect(forMangeDager).toBeVisible();

        await knapp(page, 'neste').click();
        await expect(page).toHaveURL(/fyll-ut$/);
    });

    test('Må velge status før lagring i modalen', async ({ page }) => {
        const dialog = page.getByRole('dialog');

        await velgDagKnapper(page).first().click();
        await expect(dialog).toBeVisible();
        await dialog.getByRole('button', { name: tekst('lagre') }).click();

        await expect(dialog.getByText(tekst('utfyllingModalIkkeValgt'))).toBeVisible();
        await axeTestUtenDekoratøren(page, 'Modal uten valgt status');

        await dialog.getByRole('button', { name: tekst('avbryt') }).click();
        await expect(dialog).toBeHidden();
        await expect(
            page.getByText(
                tekst('antallDagerRegistrert', { antall: 0, maks: meldekort.maksAntallDager }),
            ),
        ).toBeVisible();
    });

    test('Enter-tasten sender inn skjemaet i modalen', async ({ page }) => {
        const dialog = page.getByRole('dialog');

        await velgDagKnapper(page).first().click();
        await expect(dialog).toBeVisible();

        await radio(page, 'utfyllingValgSyk').focus();
        await page.keyboard.press('Enter');
        await expect(dialog.getByText(tekst('utfyllingModalIkkeValgt'))).toBeVisible();

        await page.keyboard.press('Space');
        await expect(radio(page, 'utfyllingValgSyk')).toBeChecked();
        await page.keyboard.press('Enter');

        await expect(dialog).toBeHidden();
        await expect(page.getByText(tekst('statusSyk'), { exact: true })).toBeVisible();
    });

    test('Kan endre og nullstille en utfylt dag', async ({ page }) => {
        const dialog = page.getByRole('dialog');
        const endreKnapp = page.getByRole('button', { name: tekst('utfyllingPanelEndre') });

        await velgStatusForNesteDag(page, 'utfyllingValgSyk');
        await expect(endreKnapp).toHaveCount(1);

        await endreKnapp.click();
        await expect(radio(page, 'utfyllingValgSyk')).toBeChecked();
        await radio(page, 'utfyllingValgLønnetArbeid').click();
        await dialog.getByRole('button', { name: tekst('lagre') }).click();
        await expect(dialog).toBeHidden();
        await expect(
            page.getByText(tekst('utfyllingStatusLønnetArbeid'), { exact: true }),
        ).toBeVisible();

        await endreKnapp.click();
        await dialog.getByRole('button', { name: tekst('nullstill') }).click();
        await expect(dialog).toBeHidden();
        await expect(endreKnapp).toHaveCount(0);
    });

    test('Kan fylle ut fravær, lønn og deltakelse og gå til send-inn', async ({ page }) => {
        await fyllUtSteg(page, { fravær: 2, lønn: 1, deltatt: 7 });

        await expect(knapp(page, 'sendInn')).toBeVisible();
        await axeTestUtenDekoratøren(page, 'Send inn med fravær og lønn');
    });

    test('Kan sende inn et meldekort', async ({ page }) => {
        await fyllUtSteg(page, { fravær: 0, lønn: 0, deltatt: 10 });

        const innsendt = await sendInn(page);

        forventAntallDager(innsendt, { deltatt: 10, fravær: 0, lønn: 0, ikkeBesvart: 4 });
        expect(innsendt.flyt).toBe('V2');
        await axeTestUtenDekoratøren(page, 'Kvittering etter innsending');
    });

    test('Kan gå tilbake fra oppsummeringen og endre utfyllingen', async ({ page }) => {
        await fyllUtSteg(page, { fravær: 3, lønn: 0, deltatt: 7 });

        await knapp(page, 'forrige').click();
        await expect(page).toHaveURL(/fyll-ut$/);

        const endreKnapp = page.getByRole('button', { name: tekst('utfyllingPanelEndre') });
        for (let i = 0; i < 3; ++i) {
            await endreKnapp.nth(i).click();
            await radio(page, 'utfyllingValgDeltatt').click();
            await knapp(page, 'lagre').click();
            await expect(page.getByRole('dialog')).toBeHidden();
        }
        await knapp(page, 'neste').click();

        const innsendt = await sendInn(page);
        forventAntallDager(innsendt, { deltatt: 10, fravær: 0, lønn: 0, ikkeBesvart: 4 });
    });
});

test.describe('kontroll av helg av meldekortet', () => {
    const ukedag = 'Fredag 10. januar';
    const helgedager = [
        'Lørdag 11. januar',
        'Søndag 12. januar',
        'Lørdag 18. januar',
        'Søndag 19. januar',
    ];

    for (const kanFylleUtHelg of [false, true]) {
        test(`helgedager ${kanFylleUtHelg ? 'kan' : 'kan ikke'} fylles ut når saken ${kanFylleUtHelg ? '' : 'ikke '}tillater det`, async ({
            page,
            mockApi,
        }) => {
            const forventHelgedager = async () => {
                await expect(page.getByText(ukedag, { exact: false }).first()).toBeVisible();
                for (const helgedag of helgedager) {
                    const helg = page.getByText(helgedag, { exact: false });
                    if (kanFylleUtHelg) {
                        await expect(helg.first()).toBeVisible();
                    } else {
                        await expect(helg).toHaveCount(0);
                    }
                }
            };

            await startUtfylling(page, mockApi, {
                bruker: nyMeldekortBruker({ kanSendeInnHelgForMeldekort: kanFylleUtHelg }),
            });

            await forventHelgedager();
            await fyllUtSteg(page, { fravær: 0, lønn: 0, deltatt: meldekort.maksAntallDager });

            await expect(page).toHaveURL(/send-inn$/);
        });
    }
});

test.describe('Send inn - feilmeldinger ved innsending', () => {
    // Backend-meldingen skal IKKE vises til bruker - vi viser vår egen lokaliserte tekst
    const startUtfyllingMedSendInnFeil = async (
        page: Page,
        mockApi: MockApi,
        kode: ErrorCodes,
        status = 409,
    ) =>
        startUtfylling(page, mockApi, {
            sendInnSvar: {
                status,
                body: { kode, melding: 'Intern backend-melding som ikke skal vises' },
            },
        });

    const fyllUtOgSendInn = async (page: Page) => {
        await fyllUtSteg(page, { fravær: 0, lønn: 0, deltatt: 10 });
        await expect(page).toHaveURL(/send-inn$/);
        await checkbox(page, 'oppsummeringBekrefterRiktigeOpplysninger').click();
        await knapp(page, 'sendInn').click();
    };

    test('viser melding om at meldekortet allerede er sendt inn, med lenke til innsendte meldekort', async ({
        page,
        mockApi,
    }) => {
        await startUtfyllingMedSendInnFeil(page, mockApi, ErrorCodes.meldekort_allerede_mottatt);
        await fyllUtOgSendInn(page);

        await expect(
            page.getByText(tekstSegmenter('innsendingFeiletAlleredeMottatt')[0]),
        ).toBeVisible();

        await lenke(page, 'tilInnsendteMeldekort').click();
        await expect(page).toHaveURL(`${testsBaseUrl}/innsendte`);
    });

    test('viser melding om utdatert meldekort, med lenke tilbake til oversikten', async ({
        page,
        mockApi,
    }) => {
        await startUtfyllingMedSendInnFeil(page, mockApi, ErrorCodes.meldekort_deaktivert);
        await fyllUtOgSendInn(page);

        await expect(
            page.getByText(tekstSegmenter('innsendingFeiletMeldekortUtdatert')[0]),
        ).toBeVisible();

        await lenke(page, 'tilbakeTilOversikten').click();
        await expect(page).toHaveURL(`${testsBaseUrl}/`);
    });

    test('viser generell teknisk feil uten navigasjonslenke, og blir værende på send-inn-steget', async ({
        page,
        mockApi,
    }) => {
        await startUtfyllingMedSendInnFeil(page, mockApi, ErrorCodes.uventet_feil_ved_lagring, 500);
        await fyllUtOgSendInn(page);

        await expect(
            page.getByText(tekstSegmenter('innsendingFeiletTekniskFeil')[0]),
        ).toBeVisible();
        await expect(lenke(page, 'tilbakeTilOversikten')).toBeHidden();
        await expect(lenke(page, 'tilInnsendteMeldekort')).toBeHidden();
        await expect(page).toHaveURL(/send-inn$/);
    });
});

const forventAntallDager = (
    innsendt: MeldekortUtfyltDTO,
    forventet: { deltatt: number; fravær: number; lønn: number; ikkeBesvart: number },
) => {
    const antall = (status: MeldekortDagStatus) => antallDagerMedStatus(innsendt, status);

    expect({
        deltatt: antall(MeldekortDagStatus.DELTATT_UTEN_LØNN_I_TILTAKET),
        fravær: antall(MeldekortDagStatus.FRAVÆR_SYK),
        lønn: antall(MeldekortDagStatus.DELTATT_MED_LØNN_I_TILTAKET),
        ikkeBesvart: antall(MeldekortDagStatus.IKKE_BESVART),
    }).toEqual(forventet);
};
