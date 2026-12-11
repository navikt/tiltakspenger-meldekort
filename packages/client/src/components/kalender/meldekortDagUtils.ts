import React, { SVGProps } from 'react';
import { MeldekortSteg } from '@meldekort/common/typer/BrukersMeldekortUtfylling';
import {
    BabyWrappedFillIcon,
    CheckmarkCircleFillIcon,
    FirstAidFillIcon,
    MinusCircleIcon,
    QuestionmarkDiamondIcon,
    SunFillIcon,
    XMarkOctagonFillIcon,
} from '@navikt/aksel-icons';
import { TekstId } from '@tekster/typer';
import { MeldekortDagStatus } from '@meldekort/common/typer/MeldekortBruker';

import style from './meldekortDagStyleFelles.module.css';

export const meldekortStatusTilStyle: Record<MeldekortDagStatus, string> = {
    [MeldekortDagStatus.DELTATT_UTEN_LØNN_I_TILTAKET]: style.deltattUtenLønn,
    [MeldekortDagStatus.DELTATT_MED_LØNN_I_TILTAKET]: style.deltattMedLønn,
    [MeldekortDagStatus.FRAVÆR_SYK]: style.syk,
    [MeldekortDagStatus.FRAVÆR_SYKT_BARN]: style.syktBarn,
    [MeldekortDagStatus.FRAVÆR_STERKE_VELFERDSGRUNNER_ELLER_JOBBINTERVJU]:
        style.sterkeVelferdsgrunnerEllerJobbintervju,
    [MeldekortDagStatus.FRAVÆR_GODKJENT_AV_NAV]: style.fraværGodkjentAvNav,
    [MeldekortDagStatus.FRAVÆR_ANNET]: style.fraværAnnet,
    [MeldekortDagStatus.IKKE_BESVART]: style.ikkeBesvart,
    [MeldekortDagStatus.IKKE_TILTAKSDAG]: style.ikkeTiltaksdag,
    [MeldekortDagStatus.IKKE_RETT_TIL_TILTAKSPENGER]: style.ikkeBesvart,
} as const;

export const statusTilIkon: Record<
    MeldekortDagStatus,
    React.FunctionComponent<SVGProps<SVGSVGElement>>
> = {
    [MeldekortDagStatus.DELTATT_UTEN_LØNN_I_TILTAKET]: CheckmarkCircleFillIcon,
    [MeldekortDagStatus.DELTATT_MED_LØNN_I_TILTAKET]: XMarkOctagonFillIcon,
    [MeldekortDagStatus.FRAVÆR_SYK]: FirstAidFillIcon,
    [MeldekortDagStatus.FRAVÆR_SYKT_BARN]: BabyWrappedFillIcon,
    [MeldekortDagStatus.FRAVÆR_STERKE_VELFERDSGRUNNER_ELLER_JOBBINTERVJU]: SunFillIcon,
    [MeldekortDagStatus.FRAVÆR_GODKJENT_AV_NAV]: SunFillIcon,
    [MeldekortDagStatus.FRAVÆR_ANNET]: XMarkOctagonFillIcon,
    [MeldekortDagStatus.IKKE_BESVART]: QuestionmarkDiamondIcon,
    [MeldekortDagStatus.IKKE_TILTAKSDAG]: MinusCircleIcon,
    [MeldekortDagStatus.IKKE_RETT_TIL_TILTAKSPENGER]: QuestionmarkDiamondIcon,
} as const;

export const statusTilTekstId: Record<MeldekortDagStatus, TekstId> = {
    [MeldekortDagStatus.DELTATT_UTEN_LØNN_I_TILTAKET]: 'statusDeltatt',
    [MeldekortDagStatus.DELTATT_MED_LØNN_I_TILTAKET]: 'statusDeltattMedLønn',
    [MeldekortDagStatus.FRAVÆR_SYK]: 'statusSyk',
    [MeldekortDagStatus.FRAVÆR_SYKT_BARN]: 'statusSyktBarn',
    [MeldekortDagStatus.FRAVÆR_STERKE_VELFERDSGRUNNER_ELLER_JOBBINTERVJU]:
        'statusSterkeVelferdsgrunnerEllerJobbintervju',
    [MeldekortDagStatus.FRAVÆR_GODKJENT_AV_NAV]: 'statusGodkjentFravær',
    [MeldekortDagStatus.FRAVÆR_ANNET]: 'statusAnnetFravær',
    [MeldekortDagStatus.IKKE_BESVART]: 'statusIkkeBesvart',
    [MeldekortDagStatus.IKKE_TILTAKSDAG]: 'statusIkkeTiltaksdag',
    [MeldekortDagStatus.IKKE_RETT_TIL_TILTAKSPENGER]: 'statusIkkeRettTilTiltakspenger',
} as const;

/**
 * Kortere/annerledes statustekster for dagpanelene i utfyllingen. Statuser som ikke kan velges i utfyllingen
 * bruker de samme tekstene som ellers.
 */
export const utfyllingStatusTilTekstId: Record<MeldekortDagStatus, TekstId> = {
    ...statusTilTekstId,
    [MeldekortDagStatus.DELTATT_UTEN_LØNN_I_TILTAKET]: 'utfyllingStatusDeltatt',
    [MeldekortDagStatus.DELTATT_MED_LØNN_I_TILTAKET]: 'utfyllingStatusLønnetArbeid',
    [MeldekortDagStatus.IKKE_BESVART]: 'utfyllingStatusIkkeRegistrert',
} as const;

export const meldekortStegTilTekstId: Record<MeldekortSteg, TekstId> = {
    utfylling: 'utfyllingTittel',
    oppsummering: 'oppsummeringTittel',
    kvittering: 'kvitteringTittel',
} as const;

export const dagStatusMedFravær: ReadonlySet<MeldekortDagStatus> = new Set([
    MeldekortDagStatus.FRAVÆR_SYK,
    MeldekortDagStatus.FRAVÆR_SYKT_BARN,
    MeldekortDagStatus.FRAVÆR_STERKE_VELFERDSGRUNNER_ELLER_JOBBINTERVJU,
    MeldekortDagStatus.FRAVÆR_GODKJENT_AV_NAV,
    MeldekortDagStatus.FRAVÆR_ANNET,
]);

// Meldekortet har alltid 14 dager. Helgedagene vises bare hvis bruker kan fylle ut helg.
export const delOppIUker = <Dag>(dager: Dag[], kanFylleUtHelg: boolean): [Dag[], Dag[]] =>
    kanFylleUtHelg
        ? [dager.slice(0, 7), dager.slice(7, 14)]
        : [dager.slice(0, 5), dager.slice(7, 12)];
