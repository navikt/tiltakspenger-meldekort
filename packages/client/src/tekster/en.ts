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
    statusDeltattMedLønn: 'Paid work',
    statusSyk: 'Sick',
    statusSyktBarn: 'Sick child or sick child carer',
    statusSterkeVelferdsgrunnerEllerJobbintervju: 'Strong welfare reasons or job interview',
    statusGodkjentFravær: 'Absence approved by Nav',
    statusAnnetFravær: 'Other absence',
    statusIkkeTiltaksdag: 'No employment scheme activity',
    statusIkkeRettTilTiltakspenger: 'Not entitled',

    ikkeRett: 'Not entitled',

    forMangeDagerEnkel: ({ maks }: { maks: number }) =>
        `You have filled out too many days. Go back and remove days so that you have exactly ${days(maks)}.`,
    forFaDagerEnkel: ({ maks }: { maks: number }) =>
        `You have filled out too few days. Go back and add days so that you have exactly ${days(maks)}.`,
    forFaDagerTittel: 'You must answer for all the days',
    forFaDagerVarsel: ({ antall, maks }: { antall: number; maks: number }) =>
        `You can get benefits for ${days(maks)} in these two weeks, but you have only answered for ${antall}. Answer for ${days(maks - antall)} more to submit the form.`,
    ingenDagerFyltUt: 'You must select at least one day with absence, paid work or participation.',
    antallTiltaksdager: ({ antall }: { antall: number }) =>
        `You have ${days(antall)} with employment scheme activities in this period.`,
    antallDagerRegistrert: ({ antall, maks }: { antall: number; maks: number }) =>
        `${antall} of ${days(maks)} reported`,
    forMangeDagerBesvart: ({ maks }: { maks: number }) =>
        `Even if you participated on more days, you can only get benefits for ${days(maks)} in this period. Remove days so that you have filled out exactly ${days(maks)}.`,

    sideTittel: 'Employment status form for employment scheme benefits',
    forsideHilsen: 'Hi!',
    forsideMeldekortTittel: ({ uke1, uke2 }: { uke1: number; uke2: number }) =>
        `Employment status form for weeks ${uke1} and ${uke2}`,
    forsideRiktigeOpplysningerTittel: 'Thank you for being honest',
    forsideRiktigeOpplysningerTekst: 'It is important that you give us correct information.',
    forsideRiktigeOpplysningerLenke: 'Read more about why you must give correct information.',
    forsideAutomatiskBehandlingTittel: 'Automatic processing of employment status forms',
    forsideAutomatiskBehandlingAvsnitt: [
        'Nav may process your employment status form automatically. This means a system makes the decision using the rules in the law, without a caseworker reviewing your case.',
        'The system uses the information you give in the form. Nav also gets information from other sources, such as other benefits you get from us in the same period.',
        'If the information is unclear or the system cannot decide the case, a caseworker will review your form.',
    ],
    forsideAutomatiskBehandlingListe: [
        'You can ask a caseworker to review your form.',
        'You can get an explanation of the decision.',
        'You can tell us if you disagree, and you can appeal the decision.',
    ],
    forsideAutomatiskBehandlingPersonvern: 'Read more about how Nav handles personal data in',
    forsideAutomatiskBehandlingPersonvernLenke: 'the privacy policy',
    forsideGuidePanelLenkeTekst:
        'Contact Nav if you are not sure how to fill out the employment status form.',
    forsideIngress: [
        'To get employment scheme benefits, you must submit an employment status form every 14 days. We use this information to calculate your payment. Payments are usually processed automatically.',
        'We share the information from your form with other systems in Nav because it is used for the follow-up you get from Nav.',
    ],
    forsideBekrefterFeil: 'You must confirm to proceed.',
    forsideSeOgEndre: 'See previous employment status forms.',
    forsideNyUtfyllingInfo:
        'We have made it easier to fill out the employment status form. You answer the same questions as before, but in a single step.',
    forsideIngenMeldekortSoknadUnderBehandling:
        'You have not received any employment status forms yet because Nav has not finished processing your application. ',
    forsideIngenMeldekort: 'You have no employment status forms ready for submission. ',
    forsideNesteMeldekort1: 'Your next employment status form can be submitted from ',
    forsideNesteMeldekort2: ' for the period ',
    forsideForrigeMeldekort1: 'Your previous submission was on ',
    forsideForrigeMeldekort2: ' for the period ',
    forsideIkkeTiltakspenger:
        'No employment status forms found. If you received employment scheme benefits earlier, you can find your employment status forms in ',
    forsideHarArenaMeldekort:
        'You can find your employment status forms for employment scheme benefits in ',
    forsideArenaLenke: 'the old service.',

    ukeMedNummer: ({ dato }: { dato: string }) => `Week ${getUkenummer(dato)}`,
    undertekstUker: ({ uke1, uke2 }: { uke1: number; uke2: number }) => `Weeks ${uke1} and ${uke2}`,
    undertekstDatoer: ({ fraOgMed, tilOgMed }: { fraOgMed: string; tilOgMed: string }) =>
        `${fraOgMed} to ${tilOgMed}`,

    fraværHjelpLesMerSykListe: [
        'Select “own illness” if you were too sick to take part in the employment scheme. You can still get benefits when you are sick, so it is important to report this.',
        'You get full payment for the first 3 days you are sick. If you are sick for more than 3 days, you get 75 percent of full payment for the rest of the first 16 working days (the employer liability period).',
        'You need a doctor’s note (medical certificate) to get benefits for more than 3 days.',
    ],

    fraværHjelpLesMerSyktBarnListe: [
        'Select “sick child or sick child carer” if you could not take part because your child or child carer was sick.',
        'The same rules apply as when you are sick yourself. You get full payment for the first 3 days, and 75 percent for the rest of the first 16 working days (the employer liability period).',
        'From day 4, you must send a doctor’s note for your child, or a note from your child carer, to get benefits for more than 3 days.',
    ],

    fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeStart: [
        'Select this option if Nav has approved your absence from the programme on this day because of:',
    ],
    fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeÅrsaker: [
        'a job interview',
        'an appointment with public health or support services',
        'a funeral or memorial service for close family',
        'other serious personal or family reasons (strong welfare reasons)',
    ],
    fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeSlutt: [
        'Only your Nav counsellor can approve the absence — not the programme provider.',
    ],

    fraværHjelpLesMerFraværAnnetListe: [
        'You were absent for all or part of a scheme day.',
        'You did not attend the agreed programme or activity, or did not do other activities agreed with Nav.',
        'You worked instead of taking part in the scheme. Example: Your agreed time is 09:00–15:00, and you worked 09:00–10:00 instead of attending for the full agreed time.',
        'You took time off or went on holiday outside the scheduled holiday periods.',
        'You are waiting for Nav to approve your absence. You can change the form later once your Nav counsellor has approved it.',
    ],

    utfyllingTittel: 'Fill out the employment status form',
    utfyllingIngress: 'Fill out the employment status form. Select what you did during the period.',
    utfyllingHjelpLesMer: 'Not sure which option to choose?',
    utfyllingStatusIkkeRegistrert: 'Not reported',
    utfyllingStatusDeltatt: 'Participated',
    utfyllingStatusLønnetArbeid: 'Paid work',
    utfyllingPanelVelg: 'Select',
    utfyllingPanelEndre: 'Change',
    utfyllingPanelVelgSR: ({ datoTekst }: { datoTekst: string }) =>
        `${datoTekst} - Select what you did on this day`,
    utfyllingPanelEndreSR: ({
        datoTekst,
        valgtStatusTekst,
    }: {
        datoTekst: string;
        valgtStatusTekst: string;
    }) => `${datoTekst} - Change. You have selected “${valgtStatusTekst}”`,

    utfyllingModalTittel: 'Select what you did on this day',
    utfyllingModalIkkeValgt: 'You must select what you did on this day.',
    utfyllingValgDeltatt: 'Participated',
    utfyllingValgDeltattBeskrivelse:
        'You took part in the employment scheme as agreed. Self-directed activities that are part of the scheme also count as participated.',
    utfyllingValgDeltattLesMer: 'When do I select “participated”?',
    utfyllingValgDeltattLesMerListe: [
        'Select “participated” if you took part in the scheme as agreed. This includes days when you did agreed self-directed activities as part of the scheme.',
    ],
    utfyllingValgSyk: 'Absence due to own illness',
    utfyllingValgSykBeskrivelse:
        'You did not participate in the employment scheme because you were sick.',
    utfyllingValgSykLesMer: 'When do I select “own illness”?',
    utfyllingValgSyktBarn: 'Sick child or sick child carer',
    utfyllingValgSyktBarnLesMer: 'When do I select “sick child or sick child carer”?',
    utfyllingValgAnnetFravær: 'Other absence',
    utfyllingValgAnnetFraværBeskrivelse:
        'You were absent for all or part of the day, or did not do the agreed activity.',
    utfyllingValgAnnetFraværLesMer: 'When do I select “other absence”?',
    utfyllingValgAnnetFraværLesMerListe: [
        'You were absent for all or part of a scheme day.',
        'You did not do the agreed activity or self-directed activity that is part of the scheme.',
        'You worked instead of taking part in the scheme. Example: Your agreed time is 09:00–15:00, and you worked 09:00–10:00 instead of attending for the full agreed time.',
        'You took time off or went on holiday outside the scheduled holiday periods.',
        'You are waiting for Nav to approve your absence. You can change the form later once your Nav counsellor has approved it.',
    ],
    utfyllingValgLønnetArbeid:
        'Paid work as part of the employment scheme (not employment scheme benefits)',
    utfyllingValgLønnetArbeidBeskrivelse:
        'You did paid work for an employer, and this job is part of your employment scheme.',
    utfyllingValgLønnetArbeidLesMer: 'When do I select “paid work”?',
    utfyllingValgLønnetArbeidLesMerListe: [
        'You are in a follow-up scheme, and your counsellor supports you in your paid job. This means the paid work is part of your scheme.',
    ],
    utfyllingValgLønnetArbeidLesMerEksempel: 'Examples:',
    utfyllingValgLønnetArbeidLesMerEksempelListe: [
        'You are in the scheme “Oppfølging” or “Arbeid med støtte”. The scheme includes in-person meetings, but mostly self-directed activities. You have paid work 2 days a week, working both day and evening, and your counsellor supports you in the job. The work is part of your scheme. You cannot get employment scheme benefits for days you do paid work, even if you work in the evening.',
        'You get regular pay for the time you take part in the scheme, for example from the employer where you do work training.',
        'You are in vocational training and have started paid work as an apprentice. Select “paid work as part of the employment scheme” on the days you get apprentice pay.',
    ],
    utfyllingValgSterkeVelferdsgrunnerEllerJobbintervju:
        'Approved absence due to strong welfare reasons or job interview',
    utfyllingValgSterkeVelferdsgrunnerEllerJobbintervjuBeskrivelse:
        'Your Nav counsellor has approved your absence, for example for a doctor’s appointment, a funeral, illness in your close family, or a job interview.',
    utfyllingValgSterkeVelferdsgrunnerEllerJobbintervjuLesMer:
        'When do I select “strong welfare reasons or job interview”?',

    oppsummeringTittel: 'Review and submit the employment status form',
    oppsummeringPanelTittel: 'Summary',
    oppsummeringDeltatt: 'Days you participated in the employment scheme:',
    oppsummeringFravær: 'Days you were absent from the employment scheme in the period:',
    oppsummeringLønnetArbeid: 'Days with paid work as part of the employment scheme:',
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
    oppsummeringBekrefterFeil: 'You must confirm before you can submit the form.',
    oppsummeringInnsendingFeilet: [
        'Something went wrong when submitting the form. You can try again.',
        'If the problem continues, contact your counsellor.',
    ],

    // Spesifikke feilmeldinger når en bruker sender inn et meldekort (førstgangsinnsending)
    innsendingFeiletAlleredeMottatt: [
        'This employment status form has already been submitted.',
        'You can find the forms you have submitted under “Submitted employment status forms”.',
    ],
    innsendingFeiletMeldekortUtdatert: [
        'This employment status form is no longer valid because a newer version is available.',
        'Go back to the start page and submit the newest form.',
    ],
    innsendingFeiletIkkeKlart: [
        'The employment status form is not ready for submission yet.',
        'Wait a moment and try again. If the problem continues, contact your counsellor.',
    ],
    innsendingFeiletFantIkkeMeldekort: [
        'We could not find the employment status form you are trying to submit.',
        'Go back to the start page and try again. If the problem continues, contact your counsellor.',
    ],
    innsendingFeiletTekniskFeil: [
        'A technical error occurred, and the form was not submitted.',
        'Try again in a few minutes. If the problem continues, contact your counsellor.',
    ],
    tilbakeTilOversikten: 'Go to the start page',
    tilInnsendteMeldekort: 'Go to submitted employment status forms',

    kvitteringTittel: 'Summary',
    kvitteringTilbake: 'Back to the employment status form start page',
    kvittering: [
        'Your employment status form has been sent to Nav.',
        'Payments are usually processed automatically, and you will get the money within 3 working days.',
        'If Nav needs to approve your absence, or if we need documents from you, a caseworker may handle your payment manually. It may then take a bit longer before you get the money.',
    ],

    tilbakeTilOversiktForNyKorrigering: 'Return to the start page to start a new edit',

    // Innsendte
    innsendteTittel: 'Submitted employment status forms',
    innsendteHeading: 'Here are all your submitted employment status forms',
    ingenInnsendteMeldekort: 'You have no submitted employment status forms',
    innsendteTilbake: 'Back to the employment status form start page',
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
    }) => `Employment status form weeks ${uke1} - ${uke2} (${fraOgMed} - ${tilOgMed})`,
    endreMeldekort: 'Edit employment status form',
    tidligereMeldekortForPeriode:
        'See previous employment status forms that have been submitted for the same period',

    //InnsendteMeldekortForKjede
    meldekortForKjedeHeaderUndertekst: (args: { periode: Periode }) =>
        `Here you can see submitted employment status forms for the period ${formatterDato({ dato: args.periode.fraOgMed, locale: 'en' })} - ${formatterDato({ dato: args.periode.tilOgMed, locale: 'en' })}.`,
    ingenInnsendteMeldekortForPerioden: 'No submitted employment status forms for this period.',
    sisteInnsendteMeldekortForPerioden: 'Latest submitted employment status form for the period',
    tidligereInnsendteMeldekortForPerioden:
        'Previously submitted employment status forms for the period',
    sideForInnsendteMeldekort: 'Return to submitted employment status forms page',
    tilbakeTilInnsendte: 'Return to submitted employment status forms',

    //Arena
    alleUkjentArenaMeldekort:
        'If you received employment scheme benefits for periods earlier than the ones shown here, you can find those employment status forms in ',
    alleHarArenaMeldekort: 'Employment status forms for previous periods can be found in ',
    alleArenaLenke: 'the old service',
    korrigeringLønnHeader: 'When do I select “paid work”?',
    korrigeringLønnBeskrivelse:
        'If you do paid work (not employment scheme benefits) as part of your programme, select “paid work”.',
    korrigeringSykdomHeader: 'When do I select “sick”?',
    korrigeringFraværHeader: 'When do I select absence?',
    korrigeringTittel: 'Edit employment status form',
    korrigeringBeskrivelseIngress: 'How to edit your employment status form',
    korrigeringBeskrivelse:
        'Below, you can see what you reported before. Change the days where the information is wrong. After you submit, Nav will review your changes before making any adjustment to your payment.',
    korrigeringOppdatertAlert:
        'Your form has been updated with the latest information. Check that everything is right, or change any days that are wrong.',
    korrigeringSendMeldekortet: 'Submit the employment status form',
    korrigeringDagIngenEndring: 'no change',
    korrigeringDagIkkeEndret: 'Not changed',
    korrigeringDagEndretFra: 'Changed from',

    korrigeringUtfyllingFeilStatusMerknad: 'Note: The following days are not counted:',
    korrigeringUtfyllingFeilForMange: ({ utfylt, maks }: { utfylt: number; maks: number }) =>
        `You have registered too many days (${utfylt}). The maximum number is ${days(maks)}.`,
    korrigeringUtfyllingFeilForFå: ({ utfylt, maks }: { utfylt: number; maks: number }) =>
        `You have registered too few days. You have only answered for ${utfylt} of ${days(maks)}.`,
    korrigeringUtfyllingFeilIngenEndring: 'No changes have been registered.',
    korrigeringIkkeSendt: 'The employment status form has not been submitted.',
    korrigeringOppsummering: 'Summary of edited employment status form',
    korrigeringKvittering:
        'Your changes have been sent to Nav. A caseworker will review them manually. This may take a few days. ',
    korrigeringKvitteringMeldingSaksbehandler: 'You will get a message from a caseworker on ',
    korrigeringKvitteringForsideLenke: 'nav.no/minside',
    korrigeringKvitteringUtbetaling: ', or you can check your payments on ',
    korrigeringKvitteringUtbetalingerLenke: 'nav.no/minside/utbetalinger',
    korrigeringIngenEndringer: 'You have not made any changes to this employment status form. ',
    korrigeringIngenEndringerTilbake: 'Return to edit employment status form',

    juleferieInfo:
        'If your programme is closed due to the Christmas holidays, report “participated” for the days you were scheduled to attend. 🎄🎅🤶',
    påskeferieInfo:
        'If your employment scheme is closed due to the Easter holidays, report “participated” for the days you were scheduled to attend. 🐣🐇🪺',
    sommerferieInfoStart:
        'You must submit an employment status form during the summer holidays too. ' +
        'The rules depend on which scheme you are in. ' +
        'You cannot get benefits when you are on holiday — report holiday days as “other absence”. ' +
        'Training schemes usually do not give benefits during the summer holidays. Select “other absence”, unless your scheme has lasted more than one school year and ',
    sommerferieInfoListe: [
        'you cannot work for health reasons, or',
        'you do not have the right to holiday pay',
    ],
    sommerferieInfoLesMer:
        'Other schemes may give benefits if the organiser is closed for the summer holidays. If so, select “participated”. Read more at ',
    sommerferieInfoLenkeTekst: 'Holiday and holiday pay',
    sommerferieInfoLenkeUrl: 'https://www.nav.no/feriepenger/en#employment-scheme-benefit',
} as const satisfies TeksterRecord;
