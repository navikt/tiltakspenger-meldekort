import { MeldekortDagStatus } from '@meldekort/common/typer/MeldekortBruker';
import { StatiskTekstId } from '@tekster/typer';

export type UtfyllingValg = {
    status: MeldekortDagStatus;
    tekstId: StatiskTekstId;
    beskrivelseId?: StatiskTekstId;
    lesMerTittelId: StatiskTekstId;
    lesMerInnhold: LesMerInnhold[];
};

// En "underliste" rendres som en innrykket liste under forrige liste
export type LesMerInnhold = { type: 'liste' | 'underliste' | 'avsnitt'; id: StatiskTekstId };

export const utfyllingValg: UtfyllingValg[] = [
    {
        status: MeldekortDagStatus.DELTATT_UTEN_LØNN_I_TILTAKET,
        tekstId: 'utfyllingValgDeltatt',
        beskrivelseId: 'utfyllingValgDeltattBeskrivelse',
        lesMerTittelId: 'utfyllingValgDeltattLesMer',
        lesMerInnhold: [{ type: 'liste', id: 'utfyllingValgDeltattLesMerListe' }],
    },
    {
        status: MeldekortDagStatus.FRAVÆR_SYK,
        tekstId: 'utfyllingValgSyk',
        beskrivelseId: 'utfyllingValgSykBeskrivelse',
        lesMerTittelId: 'utfyllingValgSykLesMer',
        lesMerInnhold: [{ type: 'liste', id: 'fraværHjelpLesMerSykListe' }],
    },
    {
        status: MeldekortDagStatus.FRAVÆR_SYKT_BARN,
        tekstId: 'utfyllingValgSyktBarn',
        lesMerTittelId: 'utfyllingValgSyktBarnLesMer',
        lesMerInnhold: [{ type: 'liste', id: 'fraværHjelpLesMerSyktBarnListe' }],
    },
    {
        status: MeldekortDagStatus.FRAVÆR_ANNET,
        tekstId: 'utfyllingValgAnnetFravær',
        beskrivelseId: 'utfyllingValgAnnetFraværBeskrivelse',
        lesMerTittelId: 'utfyllingValgAnnetFraværLesMer',
        lesMerInnhold: [{ type: 'liste', id: 'utfyllingValgAnnetFraværLesMerListe' }],
    },
    {
        status: MeldekortDagStatus.DELTATT_MED_LØNN_I_TILTAKET,
        tekstId: 'utfyllingValgLønnetArbeid',
        beskrivelseId: 'utfyllingValgLønnetArbeidBeskrivelse',
        lesMerTittelId: 'utfyllingValgLønnetArbeidLesMer',
        lesMerInnhold: [
            { type: 'liste', id: 'utfyllingValgLønnetArbeidLesMerListe' },
            { type: 'avsnitt', id: 'utfyllingValgLønnetArbeidLesMerEksempel' },
            { type: 'liste', id: 'utfyllingValgLønnetArbeidLesMerEksempelListe' },
        ],
    },
    {
        status: MeldekortDagStatus.FRAVÆR_STERKE_VELFERDSGRUNNER_ELLER_JOBBINTERVJU,
        tekstId: 'utfyllingValgSterkeVelferdsgrunnerEllerJobbintervju',
        beskrivelseId: 'utfyllingValgSterkeVelferdsgrunnerEllerJobbintervjuBeskrivelse',
        lesMerTittelId: 'utfyllingValgSterkeVelferdsgrunnerEllerJobbintervjuLesMer',
        lesMerInnhold: [
            {
                type: 'liste',
                id: 'fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeStart',
            },
            {
                type: 'underliste',
                id: 'fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeÅrsaker',
            },
            {
                type: 'liste',
                id: 'fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeSlutt',
            },
        ],
    },
];
