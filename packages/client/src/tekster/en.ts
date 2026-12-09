import { Periode } from '@meldekort/common/typer/periode';
import { TeksterRecord } from '@tekster/typer';
import { formatterDato, getUkenummer } from '@utils/datetime';

const days = (antall: number) => `${antall} day${antall === 1 ? '' : 's'}`;

export const teksterEn = {
    neste: 'Next step',
    startUtfylling: 'Start filling out',
    forrige: 'Previous step',
    lagre: 'Save',
    nullstill: 'Reset',
    avbryt: 'Cancel',
    avbrytEndring: 'Cancel changes',
    avbrytUtfylling: 'Cancel report',
    sendInn: 'Submit',
    endre: 'Change',

    statusIkkeBesvart: 'No report',
    statusDeltatt: 'Participated',
    statusDeltattMedLønn: 'Received paid wage',
    statusSyk: 'Sick',
    statusSyktBarn: 'Sick child or sick child carer',
    statusSterkeVelferdsgrunnerEllerJobbintervju: 'Strong welfare reasons or job interview',
    statusGodkjentFravær: 'Absence approved by Nav',
    statusAnnetFravær: 'Other absence',
    statusIkkeTiltaksdag: 'No employment scheme activity',
    statusIkkeRettTilTiltakspenger: 'Not entitled',

    ikkeRett: 'Not entitled',

    forMangeDagerEnkel: ({ maks }: { maks: number }) =>
        `You have filled in too many days. Go back and remove days so that you have exactly ${days(maks)}.`,
    forFaDagerEnkel: ({ maks }: { maks: number }) =>
        `You have filled in too few days. Go back and add days so that you have exactly ${days(maks)}.`,
    forFaDagerVarsel: ({ antall, maks }: { antall: number; maks: number }) =>
        `You have only filled in ${antall} of ${days(maks)}. You must fill in all the days before you can submit the employment status form.`,
    ingenDagerFyltUt: 'You must select at least one day with absence, paid wage or participation.',
    antallTiltaksdager: ({ antall }: { antall: number }) =>
        `You have ${days(antall)} with employment scheme activities in this period.`,
    antallDagerRegistrert: ({ antall, maks }: { antall: number; maks: number }) =>
        `${antall} of ${days(maks)} reported`,
    forFaDagerBekreftelse:
        'You have not filled in all the days you are registered with employment scheme activities. Do you want to continue anyway?',
    forFaDagerBekreftelseFeil: 'You must confirm to continue',
    forMangeDagerBesvart: ({ maks }: { maks: number }) =>
        `Even if you participated on more days, you can only receive benefits for ${days(maks)} in this period. Remove days so that you have filled in exactly ${days(maks)}.`,

    sideTittel: 'Employment status form for employment scheme benefits',
    forsideHilsen: 'Hi!',
    forsideMeldekortTittel: ({ uke1, uke2 }: { uke1: number; uke2: number }) =>
        `Employment status form for week ${uke1} and ${uke2}`,
    forsideRiktigeOpplysningerTittel: 'Thank you for being honest',
    forsideRiktigeOpplysningerTekst: 'It is important that you give us correct information.',
    forsideRiktigeOpplysningerLenke:
        'Read more about the importance of giving correct information.',
    forsideGuidePanelLenkeTekst:
        'Please contact Nav if you are not sure how to fill out the employment status form.',
    forsideIngress: [
        'To receive employment scheme benefits, all scheme participants must submit an employment status form every 14 days. We use this information to calculate your employment scheme benefits. The payment is normally processed automatically.',
        'We share the information you provide in the employment status form with other systems within Nav, because this information is relevant for the follow-up you receive from Nav.',
    ],
    forsideBekrefterFeil: 'You must confirm to proceed',
    forsideSeOgEndre: 'See previous employment status form(s).',
    forsideIngenMeldekortSoknadUnderBehandling:
        'You have not received any employment status forms yet because Nav has not finished processing your application. ',
    forsideIngenMeldekort: 'You have no employment status forms ready for submission. ',
    forsideNesteMeldekort1: 'Your next employment status form can be submitted from ',
    forsideNesteMeldekort2: ' for the period ',
    forsideForrigeMeldekort1: 'Your previous submission was ',
    forsideForrigeMeldekort2: ' for the period ',
    forsideIkkeTiltakspenger:
        'No employment status forms found. If you received employment scheme benefits for periods earlier than the ones shown here, you can find those employment status forms in ',
    forsideHarArenaMeldekort:
        'You can find your employment status forms for employment scheme benefits in ',
    forsideArenaLenke: 'the previous (old) solution.',

    ukeMedNummer: ({ dato }: { dato: string }) => `Week ${getUkenummer(dato)}`,
    undertekstUker: ({ uke1, uke2 }: { uke1: number; uke2: number }) => `Week ${uke1} and ${uke2}`,
    undertekstDatoer: ({ fraOgMed, tilOgMed }: { fraOgMed: string; tilOgMed: string }) =>
        `${fraOgMed} to ${tilOgMed}`,

    fraværHjelpLesMerSyk: 'When do I select “sick”?',
    fraværHjelpLesMerSykListe: [
        'Please select “sick” if you were too sick to participate in the employment scheme activity. You may be entitled to employment scheme benefits when you are sick. It is therefore very important that you specify this on the form.',
        'You will be paid the full benefit for the first 3 days you are sick. If you are sick more than 3 days, you will receive 75 percent of the full benefit payment for the rest of the employer liability period. An employer liability period is a total of 16 business days.',
        'You need a medical certificate in order to be entitled to employment scheme benefits beyond 3 days.',
    ],

    fraværHjelpLesMerSyktBarn: 'When do I select “sick child or child carer”?',
    fraværHjelpLesMerSyktBarnListe: [
        'Please select “Sick child or child carer” if you were unable to participate because your child or your child carer was sick.',
        'The same rules apply when your child or child carer is sick as when you are sick. This means you are entitled to full payment for the first three days and then 75 percent for the rest of the employer liability period.',
        'You must submit a medical certificate for your child or a certificate from your child carer from day 4 in order to be entitled to employment scheme benefits beyond 3 days.',
    ],

    fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervju:
        'When should you choose “strong welfare reasons or job interview”?',
    fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeStart: [
        'You should choose this option if Nav has approved your absence from the programme on this day due to:',
    ],
    fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeÅrsaker: [
        'a job interview',
        'appointments with public support services',
        'a funeral or memorial service for an immediate family member',
        'other strong welfare reasons',
    ],
    fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeSlutt: [
        'Only your Nav counsellor can approve the absence — not the programme provider.',
    ],

    fraværHjelpLesMerFraværAnnet: 'When do I select “other absence”?',
    fraværHjelpLesMerFraværAnnetListe: [
        'Please select “other absence” if you were absent for all or part of a day with employment scheme activities.',
        'Please select “other absence” if you do not attend the agreed programme or activity, or if you do not participate in other activities that have been agreed with Nav.',
        'Please select “other absence” if you worked instead of participating in employment scheme activities. For example: Your agreed employment scheme participation is from 09:00 to 15:00, and you worked from 09:00 to 10:00 instead of participating in employment scheme activities the entire day.',
        'Please select “other absence” if you took time off/went on holiday outside of the scheduled holiday periods for the employment scheme.',
        'Please select “other absence” if you are waiting for approval of your absence. You can always change your employment status form later after your Nav counsellor has approved your absence.',
    ],

    utfyllingTittel: 'Fill out the employment status form',
    utfyllingIngress: 'Fill out the employment status form. Select what you did during the period.',
    utfyllingHjelpLesMer: 'Not sure which option to choose?',
    utfyllingHjelpLesMerTekst:
        'Select “participated” for days you participated in the employment scheme as agreed. If you did not participate, select the type of absence you had. If you received pay for work that is part of the employment scheme, select “paid work”. Under each option you will find more information about when to choose it. Contact your counsellor if you are still unsure.',
    utfyllingStatusIkkeRegistrert: 'Not reported',
    utfyllingStatusDeltatt: 'Participated',
    utfyllingStatusLønnetArbeid: 'Paid work',
    utfyllingPanelVelg: 'Select',
    utfyllingPanelEndre: 'Change',
    utfyllingPanelVelgSR: ({ datoTekst }: { datoTekst: string }) =>
        `${datoTekst} - Select what you did this day`,
    utfyllingPanelEndreSR: ({
        datoTekst,
        valgtStatusTekst,
    }: {
        datoTekst: string;
        valgtStatusTekst: string;
    }) => `${datoTekst} - Change. You have selected “${valgtStatusTekst}”`,

    utfyllingModalTittel: 'Select what you did this day',
    utfyllingModalIkkeValgt: 'You must select what you did this day.',
    utfyllingValgDeltatt: 'Participated',
    utfyllingValgDeltattBeskrivelse:
        'You participated in the employment scheme as agreed. Remember that self-directed activities that are part of the employment scheme should be reported as participated.',
    utfyllingValgDeltattLesMer: 'When do I select “participated”?',
    utfyllingValgDeltattLesMerListe: [
        'Please select “participated” if you participated in the employment scheme as agreed. This also applies to days when you carried out agreed self-directed activities as part of the employment scheme.',
    ],
    utfyllingValgSyk: 'Absence due to own illness',
    utfyllingValgSykBeskrivelse:
        'You did not participate in the employment scheme because you were sick.',
    utfyllingValgSykLesMer: 'When do I select “illness”?',
    utfyllingValgSyktBarn: 'Sick child or sick child carer',
    utfyllingValgSyktBarnLesMer: 'When do I select “sick child or sick child carer”?',
    utfyllingValgAnnetFravær: 'Other absence',
    utfyllingValgAnnetFraværBeskrivelse:
        'You were absent for all or part of the day, or did not carry out the agreed activity.',
    utfyllingValgAnnetFraværLesMer: 'When do I select “other absence”?',
    utfyllingValgAnnetFraværLesMerListe: [
        'Please select “other absence” if you were absent for all or part of a day with employment scheme activities.',
        'Please select “other absence” if you did not carry out the agreed activity or self-directed activity that is part of the employment scheme.',
        'Please select “other absence” if you worked instead of participating in employment scheme activities. For example: Your agreed employment scheme participation is from 09:00 to 15:00, and you worked from 09:00 to 10:00 instead of participating in employment scheme activities the entire day.',
        'Please select “other absence” if you took time off/went on holiday outside of the scheduled holiday periods for the employment scheme.',
        'Please select “other absence” if you are waiting for approval of your absence. You can always change your employment status form later after your Nav counsellor has approved your absence.',
    ],
    utfyllingValgLønnetArbeid:
        'Paid work as part of the employment scheme (not employment scheme benefits)',
    utfyllingValgLønnetArbeidBeskrivelse:
        'You have been in paid work for an employer, and the paid employment is part of the employment scheme.',
    utfyllingValgLønnetArbeidLesMer: 'When do I select “paid work”?',
    utfyllingValgLønnetArbeidLesMerListe: [
        'You participate in a follow-up scheme and your counsellor in the scheme follows you up in the paid employment. This means you have paid work as part of the follow-up in your employment scheme.',
    ],
    utfyllingValgLønnetArbeidLesMerEksempel: 'Examples:',
    utfyllingValgLønnetArbeidLesMerEksempelListe: [
        'You participate in the employment scheme Oppfølging or Arbeid med støtte. The scheme involves attendance, but mostly self-directed activities. You have been given paid work 2 days a week and work both day and evening. Your counsellor in the scheme follows you up in the employment. The work is therefore part of the follow-up in your employment scheme. You are therefore not entitled to employment scheme benefits for the days with paid work, regardless of whether the work is carried out during the day or in the evening.',
        'You receive ordinary pay for the time you participate in the employment scheme, for example from the employer where you carry out work training.',
        'You are in vocational education and training and have started paid work as an apprentice. You must select “paid work as part of the employment scheme” on the days you receive apprentice pay.',
    ],
    utfyllingValgSterkeVelferdsgrunnerEllerJobbintervju:
        'Approved absence due to strong welfare reasons or job interview',
    utfyllingValgSterkeVelferdsgrunnerEllerJobbintervjuBeskrivelse:
        'You have had absence approved by your counsellor at the Nav office, for example due to a doctor’s appointment, a funeral, illness in your immediate family or a job interview.',
    utfyllingValgSterkeVelferdsgrunnerEllerJobbintervjuLesMer:
        'When do I select “strong welfare reasons or job interview”?',

    oppsummeringTittel: 'Review and submit the employment status form',
    oppsummeringPanelTittel: 'Summary',
    oppsummeringAntallDeltatt: 'Number of days you participated in the employment scheme',
    oppsummeringAntallDeltattVerdi: ({ antall, maks }: { antall: number; maks: number }) =>
        `${antall} of ${maks}`,
    oppsummeringFravær: 'Days you were absent from the employment scheme in the period:',
    oppsummeringLønnetArbeid: 'Days you worked in the period:',
    oppsummeringUke: ({
        uke,
        fraOgMed,
        tilOgMed,
    }: {
        uke: number;
        fraOgMed: string;
        tilOgMed: string;
    }) => `Week ${uke} (${fraOgMed} - ${tilOgMed})`,
    oppsummeringEndreSR: ({ felt }: { felt: string }) =>
        `Change ${felt.replace(/:$/, '').toLowerCase()}`,
    oppsummeringBekrefterRiktigeOpplysninger: 'I confirm that I have provided correct information.',
    oppsummeringBekrefter: 'I confirm that the above information is correct.',
    oppsummeringBekrefterFeil: 'You must confirm in order to submit the employment status form',
    oppsummeringInnsendingFeilet: [
        'Something went wrong when submitting the employment status form. You can try again.',
        'If the problem continues, please contact your counsellor.',
    ],

    // Spesifikke feilmeldinger når en bruker sender inn et meldekort (førstgangsinnsending)
    innsendingFeiletAlleredeMottatt: [
        'This employment status form has already been submitted.',
        'You can find the forms you have submitted under “Submitted employment status forms”.',
    ],
    innsendingFeiletMeldekortUtdatert: [
        'This employment status form is no longer valid, because a newer version is available.',
        'Please go back to the overview and submit the newest form.',
    ],
    innsendingFeiletIkkeKlart: [
        'The employment status form is not ready for submission yet.',
        'Please wait a moment and try again. If the problem continues, contact your counsellor.',
    ],
    innsendingFeiletFantIkkeMeldekort: [
        'We could not find the employment status form you are trying to submit.',
        'Please go back to the overview and try again. If the problem continues, contact your counsellor.',
    ],
    innsendingFeiletTekniskFeil: [
        'A technical error occurred, and the employment status form was not submitted.',
        'Please try again shortly. If the problem continues, contact your counsellor.',
    ],
    tilbakeTilOversikten: 'Go to the overview',
    tilInnsendteMeldekort: 'Go to submitted employment status forms',

    kvitteringTittel: 'Summary',
    kvitteringTilbake: 'Back to the employment status form start page',
    kvittering: [
        'The employment status form was submitted to Nav.',
        'The payment will normally be processed automatically, and you will receive the money within three working days.',
        'If you have absences that must be approved by Nav, or if we need documentation from you, the payment may be processed manually by a caseworker, and it may take a bit longer before you receive the money.',
    ],

    tilbakeTilOversiktForNyKorrigering: 'Return to the overview to start a new edit',

    // Innsendte
    innsendteTittel: 'Submitted employment status forms',
    innsendteHeading: 'Here are all your submitted employment status forms',
    ingenInnsendteMeldekort: 'You have no submitted employment status forms',
    innsendteTilbake: 'Back to the employment status form homepage',
    alleInnsendt: ({ dato }: { dato: string }) => `Submitted ${dato}`,
    ikkeInnsendt: 'Not submitted',
    innsendtMeldekortAccordionHeader: ({
        uke1,
        uke2,
        fraOgMed,
        tilOgMed,
    }: {
        uke1: number;
        uke2: number;
        fraOgMed: string;
        tilOgMed: string;
    }) => `Employment status form week ${uke1} - ${uke2} (${fraOgMed} - ${tilOgMed})`,
    endreMeldekort: 'Edit employment status form',
    tidligereMeldekortForPeriode:
        'See previous employment status forms that have been submitted for the same period',

    //InnsendteMeldekortForKjede
    meldekortForKjedeHeaderUndertekst: (args: { periode: Periode }) =>
        `Here you can see submitted employment status forms for the period ${formatterDato({ dato: args.periode.fraOgMed, locale: 'en' })} - ${formatterDato({ dato: args.periode.tilOgMed, locale: 'en' })}.`,
    ingenInnsendteMeldekortForPerioden: 'No submitted employment status forms for this period.',
    sisteInnsendteMeldekortForPerioden: 'Last submitted employment status form for the period',
    tidligereInnsendteMeldekortForPerioden:
        'Previously submitted employment status forms for the period',
    sideForInnsendteMeldekort: 'Return to submitted employment status forms page',
    tilbakeTilInnsendte: 'Return to submitted employment status forms',

    //Arena
    alleUkjentArenaMeldekort:
        'If you received employment scheme benefits for periods earlier than the ones shown here, you can find those employment status forms in ',
    alleHarArenaMeldekort: 'Employment status forms for previous periods can be found in ',
    alleArenaLenke: 'the previous (old) solution',
    korrigeringLønnHeader: 'When do I select "received paid wage"?',
    korrigeringLønnBeskrivelse:
        'If you receive paid wage (not employment scheme benefits) as part of your programme, choose "Received paid wage".',
    korrigeringSykdomHeader: 'When do I select “sick”?',
    korrigeringFraværHeader: 'When do I select absence?',
    korrigeringTittel: 'Edit employment status form ',
    korrigeringBeskrivelseIngress: 'How to edit your employment status form',
    korrigeringBeskrivelse:
        'Below, you can see what you previously registered in the employment status form. Update the selections on the days where the information is incorrect. After you submit the changes, they will be processed before any adjustments are made to your payment.',
    korrigeringOppdatertAlert:
        'Your employment status form has been updated - The employment status form now contains the latest information registered. Verify that this is correct, or change the selections on the days that were registered incorrectly.',
    korrigeringSendMeldekortet: 'Submit the employment status form',
    korrigeringDagIngenEndring: 'no change',
    korrigeringDagIkkeEndret: 'Not changed',
    korrigeringDagEndretFra: 'Changed from',

    korrigeringUtfyllingFeilStatusMerknad: 'Note: The following days are not counted:',
    korrigeringUtfyllingFeilForMange: ({ utfylt, maks }: { utfylt: number; maks: number }) =>
        `You have registered too many days (${utfylt}). The maximum number is ${maks} days.`,
    korrigeringUtfyllingFeilForFå: ({ utfylt, maks }: { utfylt: number; maks: number }) =>
        `You have registered too few days. Only ${utfylt} out of ${maks} days have been answered.`,
    korrigeringUtfyllingFeilIngenEndring: 'No changes have been registered.',
    korrigeringIkkeSendt: 'The employment status form has not been submitted.',
    korrigeringOppsummering: 'Summary of edited employment status form',
    korrigeringKvittering:
        'You have submitted the changes to your employment status form. The changes will be processed manually by a caseworker, and the processing may take a few days. ',
    korrigeringKvitteringMeldingSaksbehandler:
        'You will either receive a message from the caseworker at ',
    korrigeringKvitteringForsideLenke: 'nav.no/minside',
    korrigeringKvitteringUtbetaling: ', or you can check any payments at ',
    korrigeringKvitteringUtbetalingerLenke: 'nav.no/minside/utbetalinger',
    korrigeringIngenEndringer: 'You have not made any changes to this employment status form. ',
    korrigeringIngenEndringerTilbake: 'Return to edit employment status form',

    juleferieInfo:
        'If your programme is closed due to the Christmas holidays, you must report “participated” for the days you were scheduled to attend the programme. 🎄🎅🤶',
    påskeferieInfo:
        'If your employment scheme is closed due to the Easter holidays, you must report “participated” for the days you were scheduled to attend the scheme. 🐣🐇🪺',
    sommerferieInfoStart:
        'You must submit an employment status form even during the summer holidays. ' +
        'The rules for employment scheme benefits during the summer holidays depend on which scheme you are participating in. ' +
        'You are not entitled to employment scheme benefits if you are on holiday, and you must report this as other absence. ' +
        'As a general rule, training schemes do not give the right to employment scheme benefits during the summer holidays. You must tick other absence, unless the scheme has lasted for more than one school year and ',
    sommerferieInfoListe: [
        'you are unable to work for health reasons, or',
        'you are not entitled to holiday paid wage',
    ],
    sommerferieInfoLesMer:
        'Other schemes may give the right to employment scheme benefits if the organiser has a joint holiday period. In that case, you must tick participated. Read more at ',
    sommerferieInfoLenkeTekst: 'Holiday and holiday paid wage',
    sommerferieInfoLenkeUrl: 'https://www.nav.no/feriepenger/en#employment-scheme-benefit',
} as const satisfies TeksterRecord;
