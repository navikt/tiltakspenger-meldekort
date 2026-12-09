import { expect, Page } from '@playwright/test';
import { getTekst } from '../../packages/client/src/tekster/tekster';
import { MeldekortDagStatus } from '../../packages/common/src/typer/MeldekortBruker';
import { MeldekortUtfyltDTO } from '../../packages/common/src/typer/BrukersMeldekortUtfylling';
import { checkbox, knapp, radio, tekst } from './utils';

const fraværValg = {
    [MeldekortDagStatus.FRAVÆR_SYK]: 'utfyllingValgSyk',
    [MeldekortDagStatus.FRAVÆR_SYKT_BARN]: 'utfyllingValgSyktBarn',
    [MeldekortDagStatus.FRAVÆR_STERKE_VELFERDSGRUNNER_ELLER_JOBBINTERVJU]:
        'utfyllingValgSterkeVelferdsgrunnerEllerJobbintervju',
    [MeldekortDagStatus.FRAVÆR_ANNET]: 'utfyllingValgAnnetFravær',
} as const;

export type Fraværstype = keyof typeof fraværValg;

type UtfyllingValgTekstId =
    (typeof fraværValg)[Fraværstype] | 'utfyllingValgDeltatt' | 'utfyllingValgLønnetArbeid';

/**
 * Fravær er enten et antall dager med sykdom, eller én dag per fraværstype i rekkefølge
 */
export type Utfylling = {
    fravær: number | Fraværstype[];
    lønn: number;
    deltatt: number;
};

// datoTekst varierer for hver dag, så vi matcher på alt utenom den
export const velgDagKnapper = (page: Page) =>
    page.getByRole('button', {
        name: getTekst({
            id: 'utfyllingPanelVelgSR',
            locale: 'nb',
            resolverProps: { datoTekst: '' },
        }),
        exact: false,
    });

/**
 * Velger status for neste dag som ikke er fylt ut
 */
export const velgStatusForNesteDag = async (page: Page, valg: UtfyllingValgTekstId) => {
    const dialog = page.getByRole('dialog');

    await velgDagKnapper(page).first().click();
    await expect(dialog).toBeVisible();
    await radio(page, valg).click();
    await knapp(page, 'lagre').click();
    await expect(dialog).toBeHidden();
};

/**
 * Fyller ut dagene i rekkefølge (fravær, lønn, deltatt) og går videre til oppsummeringen.
 * Bekrefter at bruker vil gå videre dersom det er fylt ut for få dager.
 */
export const fyllUtSteg = async (page: Page, utfylling: Utfylling) => {
    const fraværstyper: Fraværstype[] =
        typeof utfylling.fravær === 'number'
            ? Array<Fraværstype>(utfylling.fravær).fill(MeldekortDagStatus.FRAVÆR_SYK)
            : utfylling.fravær;

    const valg: UtfyllingValgTekstId[] = [
        ...fraværstyper.map((fraværstype) => fraværValg[fraværstype]),
        ...Array<UtfyllingValgTekstId>(utfylling.lønn).fill('utfyllingValgLønnetArbeid'),
        ...Array<UtfyllingValgTekstId>(utfylling.deltatt).fill('utfyllingValgDeltatt'),
    ];

    for (const v of valg) {
        await velgStatusForNesteDag(page, v);
    }

    const forFaDagerBekreftelse = checkbox(page, 'forFaDagerBekreftelse');
    if (await forFaDagerBekreftelse.isVisible()) {
        await forFaDagerBekreftelse.click();
    }

    await knapp(page, 'neste').click();
};

/**
 * Sjekker at innsending krever bekreftelse, sender inn, og returnerer det som ble sendt
 */
export const sendInn = async (page: Page): Promise<MeldekortUtfyltDTO> => {
    await expect(page).toHaveURL(/send-inn$/);

    const bekreftVarsel = page.getByText(tekst('oppsummeringBekrefterFeil'));

    await knapp(page, 'sendInn').click();
    await expect(bekreftVarsel).toBeVisible();

    await checkbox(page, 'oppsummeringBekrefterRiktigeOpplysninger').click();
    await expect(bekreftVarsel).toBeHidden();

    const sendInnRequest = page.waitForRequest((request) =>
        request.url().endsWith('/api/send-inn'),
    );
    await knapp(page, 'sendInn').click();
    await expect(page).toHaveURL(/kvittering$/);

    return (await sendInnRequest).postDataJSON();
};

export const antallDagerMedStatus = (innsendt: MeldekortUtfyltDTO, status: MeldekortDagStatus) =>
    innsendt.dager.filter((dag) => dag.status === status).length;
