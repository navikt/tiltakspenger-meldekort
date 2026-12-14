import { Periode } from '@meldekort/common/typer/periode';
import { TekstResolver } from '@tekster/typer';
import { formatterDato, getUkenummer } from '@utils/datetime';

const dager = (antall: number) => `${antall} dag${antall === 1 ? '' : 'er'}`;

export const teksterNb = {
    neste: 'Neste steg',
    startUtfylling: 'Start utfylling',
    forrige: 'Forrige steg',
    lagre: 'Lagre',
    nullstill: 'Nullstill',
    avbryt: 'Avbryt',
    avbrytEndring: 'Avbryt endring',
    avbrytUtfylling: 'Avbryt utfylling',
    sendInn: 'Send inn',
    endre: 'Endre',

    statusIkkeBesvart: 'Ikke besvart',
    statusDeltatt: 'Deltok',
    statusDeltattMedLønn: 'Mottatt lønn',
    statusSyk: 'Syk',
    statusSyktBarn: 'Sykt barn eller syk barnepasser',
    statusSterkeVelferdsgrunnerEllerJobbintervju: 'Sterke velferdsgrunner eller jobbintervju',
    statusGodkjentFravær: 'Fravær godkjent av Nav',
    statusAnnetFravær: 'Annet fravær',
    statusIkkeTiltaksdag: 'Ikke tiltaksdag',
    statusIkkeRettTilTiltakspenger: 'Ikke rett',

    ikkeRett: 'Ikke rett',

    forMangeDagerEnkel: ({ maks }: { maks: number }) =>
        `Du har fylt ut for mange dager. Gå tilbake og fjern dager slik at du har nøyaktig ${dager(maks)}.`,
    forFaDagerEnkel: ({ maks }: { maks: number }) =>
        `Du har fylt ut for få dager. Gå tilbake og legg til dager slik at du har nøyaktig ${dager(maks)}.`,
    forFaDagerTittel: 'Du må svare for alle dagene',
    forFaDagerVarsel: ({ antall, maks }: { antall: number; maks: number }) =>
        `Du har rett til tiltakspenger for ${dager(maks)} i disse to ukene, men har bare svart for ${antall}. Svar for ${dager(maks - antall)} til, så kan du sende inn meldekortet.`,
    ingenDagerFyltUt: 'Du må fylle ut minst én dag med fravær, lønn eller deltakelse.',
    antallTiltaksdager: ({ antall }: { antall: number }) =>
        `Du har ${antall} tiltaksdag${antall === 1 ? '' : 'er'} i denne perioden.`,
    antallDagerRegistrert: ({ antall, maks }: { antall: number; maks: number }) =>
        `${antall} av ${dager(maks)} registrert`,
    forMangeDagerBesvart: ({ maks }: { maks: number }) =>
        `Selv om du har deltatt flere dager, kan du bare få tiltakspenger for ${dager(maks)} i denne perioden. Fjern dager slik at du har fylt ut nøyaktig ${dager(maks)}.`,

    sideTittel: 'Meldekort for tiltakspenger',
    forsideHilsen: 'Hei!',
    forsideMeldekortTittel: ({ uke1, uke2 }: { uke1: number; uke2: number }) =>
        `Meldekort for uke ${uke1} og ${uke2}`,
    forsideRiktigeOpplysningerTittel: 'Takk for at du er ærlig',
    forsideRiktigeOpplysningerTekst: 'Det er viktig at du gir oss riktige opplysninger.',
    forsideRiktigeOpplysningerLenke: 'Les mer om viktigheten av å gi riktige opplysninger.',
    forsideAutomatiskBehandlingTittel: 'Automatisk beregning av meldekort',
    forsideAutomatiskBehandlingAvsnitt: [
        'Nav kan behandle meldekortet ditt automatisk. Det betyr at avgjørelsen blir tatt av et system som bruker reglene i loven, uten at en saksbehandler har vurdert saken.',
        'Systemet bruker opplysningene du gir i meldekortet. I tillegg henter Nav opplysninger fra andre kilder, for eksempel om andre stønader du får fra oss i samme periode.',
        'Hvis opplysningene er uklare, eller systemet ikke kan avgjøre saken, vurderer en saksbehandler meldekortet ditt.',
    ],
    forsideAutomatiskBehandlingListe: [
        'Du kan be om at en saksbehandler vurderer meldekortet ditt.',
        'Du kan få en forklaring på avgjørelsen.',
        'Du kan si fra hvis du er uenig, og du kan klage på vedtaket.',
    ],
    forsideAutomatiskBehandlingPersonvern: 'Les mer om hvordan Nav behandler personopplysninger i',
    forsideAutomatiskBehandlingPersonvernLenke: 'personvernerklæringen',
    forsideGuidePanelLenkeTekst:
        'Ta kontakt med Nav hvis du er usikker på hvordan du skal fylle ut meldekortet.',
    forsideIngress: [
        'For å få utbetalt tiltakspenger må du som deltar på tiltak hos Nav, sende meldekort hver 14. dag. Vi bruker informasjonen til å regne ut hvor mye du skal ha utbetalt i tiltakspenger. Utbetalingen skjer normalt automatisk.',
        'Vi deler informasjon fra meldekortet med andre systemer i Nav fordi informasjonen har betydning for oppfølgingen du får av Nav.',
    ],
    forsideBekrefterFeil: 'Du må bekrefte for å gå videre',
    forsideSeOgEndre: 'Se meldekort du har sendt inn tidligere.',
    forsideNyUtfyllingInfo:
        'Vi har gjort det enklere å fylle ut meldekortet. Du må besvare det samme som før, men i ett enkelt steg.',
    forsideIngenMeldekortSoknadUnderBehandling:
        'Du har ikke fått noen meldekort enda fordi Nav ikke er ferdig med å behandle søknaden din. ',
    forsideIngenMeldekort: 'Du har ingen meldekort klare til innsending. ',
    forsideNesteMeldekort1: 'Ditt neste meldekort kan sendes inn fra ',
    forsideNesteMeldekort2: ' for perioden ',
    forsideForrigeMeldekort1: 'Din forrige innsending var ',
    forsideForrigeMeldekort2: ' for perioden ',
    forsideIkkeTiltakspenger:
        'Fant ingen meldekort for tiltakspenger. Dersom du tidligere har mottatt tiltakspenger, finner du meldekortene dine i ',
    forsideHarArenaMeldekort: 'Du kan finne meldekortene dine for tiltakspenger i ',
    forsideArenaLenke: 'den gamle løsningen for meldekort.',

    ukeMedNummer: ({ dato }: { dato: string }) => `Uke ${getUkenummer(dato)}`,
    undertekstUker: ({ uke1, uke2 }: { uke1: number; uke2: number }) => `Uke ${uke1} og ${uke2}`,
    undertekstDatoer: ({ fraOgMed, tilOgMed }: { fraOgMed: string; tilOgMed: string }) =>
        `${fraOgMed} til ${tilOgMed}`,

    fraværHjelpLesMerSykListe: [
        'Du skal velge «egen sykdom» hvis du har vært for syk til å kunne delta på tiltaksdagen. Du kan ha rett til tiltakspenger når du er syk. Det er derfor viktig at du melder om dette.',
        'Du får utbetalt full stønad de 3 første dagene du er syk. Er du syk mer enn 3 dager, får du utbetalt 75 prosent av full stønad resten av arbeidsgiverperioden (de første 16 virkedagene du er syk).',
        'Du må ha sykmelding for å ha rett til tiltakspenger i mer enn 3 dager.',
    ],

    fraværHjelpLesMerSyktBarnListe: [
        'Du skal velge «sykt barn eller syk barnepasser» hvis du ikke kunne delta på tiltaksdagen fordi barnet ditt eller barnets barnepasser var syk.',
        'Det er de samme reglene som gjelder for sykt barn/barnepasser som ved egen sykdom. Det vil si at du har rett til full utbetaling de 3 første dagene og 75 prosent resten av arbeidsgiverperioden (de første 16 virkedagene).',
        'Du må sende legeerklæring for barnet ditt eller bekreftelse fra barnepasseren fra dag 4 for å ha rett til tiltakspenger i mer enn 3 dager.',
    ],

    fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeStart: [
        'Du skal velge dette alternativet hvis Nav har godkjent at du har fravær fra tiltaket denne dagen på grunn av:',
    ],
    fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeÅrsaker: [
        'jobbintervju',
        'timeavtaler i det offentlige hjelpeapparatet',
        'begravelse eller bisettelse i den nærmeste familien din',
        'andre sterke velferdsgrunner',
    ],
    fraværHjelpLesMerSterkeVelferdsgrunnerEllerJobbintervjuListeSlutt: [
        'Det er kun Nav-veilederen din som kan godkjenne fraværet, ikke tiltaksarrangøren.',
    ],

    fraværHjelpLesMerFraværAnnetListe: [
        'Du skal velge «annet fravær» hvis du har vært fraværende hele eller deler av den aktuelle tiltaksdagen.',
        'Du skal velge «annet fravær» hvis du ikke møter opp til avtalt tiltak eller aktivitet, eller ikke gjennomfører andre aktiviteter som er avtalt med Nav.',
        'Du skal velge «annet fravær» hvis du har arbeidet i stedet for å delta på tiltaket. For eksempel: Du har avtalt tiltakstid 09–15 og arbeidet fra 09–10 i stedet for å delta hele den avtalte tiden på tiltaket.',
        'Du skal velge «annet fravær» hvis du har hatt fri/ferie utenom planlagt ferieperiode for tiltaket.',
        'Du skal velge «annet fravær» hvis du venter på godkjenning av fravær. Du kan endre meldekortet senere når fraværet er godkjent av Nav-veilederen din.',
    ],

    utfyllingTittel: 'Fyll ut meldekort',
    utfyllingIngress: 'Fyll ut meldekortet. Velg hva du har gjort i perioden.',
    utfyllingHjelpLesMer: 'Er du usikker på hva du skal velge?',
    utfyllingStatusIkkeRegistrert: 'Ikke registrert',
    utfyllingStatusDeltatt: 'Deltatt',
    utfyllingStatusLønnetArbeid: 'Lønnet arbeid',
    utfyllingPanelVelg: 'Velg',
    utfyllingPanelEndre: 'Endre',
    utfyllingPanelVelgSR: ({ datoTekst }: { datoTekst: string }) =>
        `${datoTekst} - Velg hva du gjorde denne dagen`,
    utfyllingPanelEndreSR: ({
        datoTekst,
        valgtStatusTekst,
    }: {
        datoTekst: string;
        valgtStatusTekst: string;
    }) => `${datoTekst} - Endre. Du har valgt «${valgtStatusTekst}»`,

    utfyllingModalTittel: 'Velg hva du gjorde denne dagen',
    utfyllingModalIkkeValgt: 'Du må velge hva du gjorde denne dagen.',
    utfyllingValgDeltatt: 'Deltatt',
    utfyllingValgDeltattBeskrivelse:
        'Du har deltatt i tiltaket som avtalt. Husk at egenaktiviteter som inngår i tiltaket skal registreres som deltatt.',
    utfyllingValgDeltattLesMer: 'Når skal jeg velge «deltatt»?',
    utfyllingValgDeltattLesMerListe: [
        'Du skal velge «deltatt» hvis du har deltatt i tiltaket som avtalt. Dette gjelder også dager du har gjennomført avtalt egenaktivitet som en del av tiltaket.',
    ],
    utfyllingValgSyk: 'Fravær på grunn av egen sykdom',
    utfyllingValgSykBeskrivelse: 'Du deltok ikke i tiltaket fordi du var syk.',
    utfyllingValgSykLesMer: 'Når skal jeg velge «egen sykdom»?',
    utfyllingValgSyktBarn: 'Sykt barn eller syk barnepasser',
    utfyllingValgSyktBarnLesMer: 'Når skal jeg velge «sykt barn eller syk barnepasser»?',
    utfyllingValgAnnetFravær: 'Annet fravær',
    utfyllingValgAnnetFraværBeskrivelse:
        'Du var borte hele eller deler av tiltaksdagen eller gjennomførte ikke avtalt aktivitet.',
    utfyllingValgAnnetFraværLesMer: 'Når skal jeg velge «annet fravær»?',
    utfyllingValgAnnetFraværLesMerListe: [
        'Du skal velge «annet fravær» hvis du har vært fraværende hele eller deler av den aktuelle tiltaksdagen.',
        'Du skal føre «annet fravær» hvis du ikke har gjennomført avtalt aktivitet eller egenaktivitet som er en del av tiltaket.',
        'Du skal velge «annet fravær» hvis du har arbeidet i stedet for å delta på tiltaket. For eksempel: Du har avtalt tiltakstid 09–15 og arbeidet fra 09–10 i stedet for å delta hele den avtalte tiden på tiltaket.',
        'Du skal velge «annet fravær» hvis du har hatt fri/ferie utenom planlagt ferieperiode for tiltaket.',
        'Du skal velge «annet fravær» hvis du venter på godkjenning av fravær. Du kan endre meldekortet senere når fraværet er godkjent av Nav-veilederen din.',
    ],
    utfyllingValgLønnetArbeid: 'Lønnet arbeid som en del av tiltaket (ikke tiltakspenger)',
    utfyllingValgLønnetArbeidBeskrivelse:
        'Du har vært i lønnet arbeid hos en arbeidsgiver og det lønnede arbeidsforholdet er en del av tiltaket.',
    utfyllingValgLønnetArbeidLesMer: 'Når skal jeg velge «lønnet arbeid»?',
    utfyllingValgLønnetArbeidLesMerListe: [
        'Du deltar i et oppfølgingstiltak og veileder i tiltaket følger deg opp i det lønnede arbeidsforholdet. Du har dermed lønnet arbeid som en del av oppfølgingen i tiltaket ditt.',
    ],
    utfyllingValgLønnetArbeidLesMerEksempel: 'Eksempler:',
    utfyllingValgLønnetArbeidLesMerEksempelListe: [
        'Du deltar i tiltaket Oppfølging eller Arbeid med støtte. Tiltaket innebærer oppmøte, men mest egenaktivitet. Du har fått lønnet arbeid 2 dager i uken og arbeider både dag og kveld. Veileder i tiltaket følger deg opp i arbeidsforholdet. Arbeidet er dermed en del av oppfølgingen i tiltaket ditt. Du har derfor ikke rett til tiltakspenger for dagene med lønnet arbeid, uavhengig av om arbeidet gjennomføres på dagtid eller kveldstid.',
        'Du får ordinær lønn for tiden du deltar i tiltaket, for eksempel fra arbeidsgiveren der du gjennomfører arbeidstrening.',
        'Du er i fag- og yrkesopplæring og har startet i lønnet arbeid som lærling. Du må velge «lønnet arbeid som en del av tiltaket» de dagene du mottar lærlinglønn.',
    ],
    utfyllingValgSterkeVelferdsgrunnerEllerJobbintervju:
        'Godkjent fravær av sterke velferdsgrunner eller jobbintervju',
    utfyllingValgSterkeVelferdsgrunnerEllerJobbintervjuBeskrivelse:
        'Du har hatt fravær som er godkjent av veilederen din på Nav-kontoret, for eksempel på grunn av legetime, begravelse, sykdom i nær familie eller jobbintervju.',
    utfyllingValgSterkeVelferdsgrunnerEllerJobbintervjuLesMer:
        'Når skal jeg velge «sterke velferdsgrunner eller jobbintervju»?',

    oppsummeringTittel: 'Se over og send inn meldekort',
    oppsummeringPanelTittel: 'Oppsummering',
    oppsummeringDeltatt: 'Dager du deltok på tiltaket:',
    oppsummeringFravær: 'Dager du var borte fra tiltaket i perioden:',
    oppsummeringLønnetArbeid: 'Dager med lønnet arbeid som en del av tiltaket:',
    oppsummeringUke: ({
        uke,
        fraOgMed,
        tilOgMed,
    }: {
        uke: number;
        fraOgMed: string;
        tilOgMed: string;
    }) => `Uke ${uke} (${fraOgMed} - ${tilOgMed})`,
    oppsummeringEndreSR: ({ felt }: { felt: string }) =>
        `Endre ${felt.replace(/:$/, '').toLowerCase()}`,
    oppsummeringBekrefterRiktigeOpplysninger: 'Jeg bekrefter at jeg har gitt riktige opplysninger.',
    oppsummeringBekrefter: 'Jeg bekrefter at disse opplysningene stemmer',
    oppsummeringBekrefterFeil: 'Du må bekrefte for å sende meldekortet',
    oppsummeringInnsendingFeilet: [
        'Noe gikk galt ved innsending av meldekortet. Du kan prøve på nytt.',
        'Dersom problemet vedvarer, kontakt veilederen din.',
    ],

    // Spesifikke feilmeldinger ved innsending av meldekort
    innsendingFeiletAlleredeMottatt: [
        'Dette meldekortet er allerede sendt inn.',
        'Du finner meldekortene du har sendt inn under «Innsendte meldekort».',
    ],
    innsendingFeiletMeldekortUtdatert: [
        'Dette meldekortet er ikke lenger gyldig, fordi det har kommet en nyere versjon.',
        'Gå tilbake til oversikten og send inn det nyeste meldekortet.',
    ],
    innsendingFeiletIkkeKlart: [
        'Meldekortet er ikke klart til innsending ennå.',
        'Vent litt og prøv på nytt. Hvis problemet fortsetter, kontakt veilederen din.',
    ],
    innsendingFeiletFantIkkeMeldekort: [
        'Vi fant ikke meldekortet du prøver å sende inn.',
        'Gå tilbake til oversikten og prøv på nytt. Hvis problemet fortsetter, kontakt veilederen din.',
    ],
    innsendingFeiletTekniskFeil: [
        'Det oppstod en teknisk feil, og meldekortet ble ikke sendt inn.',
        'Prøv på nytt om litt. Hvis problemet fortsetter, kontakt veilederen din.',
    ],
    tilbakeTilOversikten: 'Gå til oversikten',
    tilInnsendteMeldekort: 'Gå til innsendte meldekort',

    kvitteringTittel: 'Oppsummering',
    kvitteringTilbake: 'Tilbake til startsiden for meldekort',
    kvittering: [
        'Meldekortet ble sendt inn til Nav.',
        'Utbetalingen vil normalt bli behandlet automatisk, og du vil få pengene innen tre virkedager.',
        'Hvis du har fravær som skal godkjennes av Nav eller vi trenger dokumentasjon fra deg, kan utbetalingen bli behandlet manuelt av en saksbehandler, og da kan det ta litt lengre tid før du får pengene.',
    ],

    tilbakeTilOversiktForNyKorrigering: 'Gå tilbake til oversikten for å starte en ny korrigering',

    // Innsendte
    innsendteTittel: 'Innsendte meldekort',
    innsendteHeading: 'Her er alle de innsendte meldekortene dine',
    ingenInnsendteMeldekort: 'Du har ingen innsendte meldekort',
    innsendteTilbake: 'Tilbake til startsiden for meldekort',
    alleInnsendt: ({ dato }: { dato: string }) => `Innsendt ${dato}`,
    ikkeInnsendt: 'Ikke innsendt',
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
    }) => `Meldekort uke ${uke1} - ${uke2} (${fraOgMed} - ${tilOgMed})`,
    endreMeldekort: 'Endre meldekort',
    tidligereMeldekortForPeriode:
        'Se tidligere meldekort som har blitt sendt inn for samme periode',

    //InnsendteMeldekortForKjede
    meldekortForKjedeHeaderUndertekst: (args: { periode: Periode }) =>
        `Her ser du innsendte meldekort for perioden ${formatterDato({ dato: args.periode.fraOgMed, locale: 'nb' })} - ${formatterDato({ dato: args.periode.tilOgMed, locale: 'nb' })}.`,
    ingenInnsendteMeldekortForPerioden: 'Ingen innsendte meldekort for denne perioden.',
    sisteInnsendteMeldekortForPerioden: 'Siste innsendte meldekort for perioden',
    tidligereInnsendteMeldekortForPerioden: 'Tidligere innsendte meldekort for perioden',
    sideForInnsendteMeldekort: 'Tilbake til side for innsendte meldekort',
    tilbakeTilInnsendte: 'Tilbake til innsendte meldekort',

    //Arena
    alleUkjentArenaMeldekort:
        'Dersom du fikk tiltakspenger i perioder før de som vises her, finner du meldekortene i den ',
    alleHarArenaMeldekort: 'Meldekort fra tidligere perioder finner du i den ',
    alleArenaLenke: 'gamle løsningen for meldekort',
    korrigeringLønnHeader: 'Når skal jeg velge mottatt lønn?',
    korrigeringLønnBeskrivelse:
        'Hvis du får lønn (ikke tiltakspenger) som en del av tiltaket ditt velger du «Lønn».',
    korrigeringSykdomHeader: 'Når skal jeg velge sykdom?',
    korrigeringFraværHeader: 'Når skal jeg velge fravær?',
    korrigeringTittel: 'Endre meldekort',
    korrigeringBeskrivelseIngress: 'Slik endrer du meldekortet',
    korrigeringBeskrivelse:
        'Nedenfor ser du hva du har tidligere registrert i meldekortet. Endre valgene på de dagene som er feilregistrert. Etter du har sendt inn endringen vil endringen saksbehandles før det eventuelt blir endringer i utbetalingen din.',
    korrigeringOppdatertAlert:
        'Meldekortet ditt har blitt oppdatert - Meldekortet inneholder nå de seneste opplysningene registrert. Verifiser at disse er korrekt, eller endre valgene på de dagene som er feilregistrert.',
    korrigeringSendMeldekortet: 'Send meldekortet',
    korrigeringDagIngenEndring: 'ingen endring',
    korrigeringDagIkkeEndret: 'Ikke endret',
    korrigeringDagEndretFra: 'Endret fra',

    korrigeringUtfyllingFeilStatusMerknad: 'Merk: Følgende dager blir ikke regnet med:',
    korrigeringUtfyllingFeilForMange: ({ utfylt, maks }: { utfylt: number; maks: number }) =>
        `Du har registrert for mange dager (${utfylt}). Maks antall er ${maks} dager.`,
    korrigeringUtfyllingFeilForFå: ({ utfylt, maks }: { utfylt: number; maks: number }) =>
        `Du har registrert for få dager. Kun ${utfylt} av ${maks} dager besvart`,
    korrigeringUtfyllingFeilIngenEndring: 'Ingen endringer er registrert.',
    korrigeringIkkeSendt: 'Meldekortet er ikke sendt inn.',
    korrigeringOppsummering: 'Oppsummering av endret meldekort',
    korrigeringKvittering:
        'Du har sendt inn endringene på meldekortet. Endringene behandles manuelt av en saksbehandler, og behandlingen kan ta noen dager. ',
    korrigeringKvitteringMeldingSaksbehandler: 'Du vil enten få melding fra saksbehandleren på ',
    korrigeringKvitteringForsideLenke: 'nav.no/minside',
    korrigeringKvitteringUtbetaling: ' eller se eventuell utbetaling via ',
    korrigeringKvitteringUtbetalingerLenke: 'nav.no/minside/utbetalinger',
    korrigeringIngenEndringer: 'Du har ikke gjort noen endringer på dette meldekortet. ',
    korrigeringIngenEndringerTilbake: 'Gå tilbake til korrigering av meldekortet',

    juleferieInfo:
        'Dersom tiltaket ditt er stengt på grunn av juleferie skal du melde «deltok» på dagene du skulle vært i tiltak. 🎄🎅🤶',
    påskeferieInfo:
        'Hvis tiltaket ditt er stengt på grunn av påskeferie, skal du melde «deltok» på dagene du skulle vært på tiltak. 🐣🐇🪺',
    sommerferieInfoStart:
        'Du må sende meldekort også i sommerferien. Reglene for tiltakspenger i sommerferien varierer etter hvilket tiltak man deltar på. ' +
        'Du har ikke rett til tiltakspenger hvis du har ferie, og du skal oppgi det som annet fravær. ' +
        'Opplæringstiltak gir som hovedregel ingen tiltakspenger i sommerferien, og du må krysse for annet fravær med mindre tiltaket har vart over ett skoleår og ',
    sommerferieInfoListe: [
        'du enten ikke kan arbeide av helsemessige årsaker eller',
        'ikke har krav på feriepenger',
    ],
    sommerferieInfoLesMer:
        'Andre tiltak kan gi rett til tiltakspenger hvis arrangøren har fellesferie, og du må da krysse av for deltatt. Les mer på ',
    sommerferieInfoLenkeTekst: 'Ferie og feriepenger',
    sommerferieInfoLenkeUrl: 'https://www.nav.no/feriepenger#tiltakspenger',
} as const satisfies TeksterBaseRecord;

type TeksterBaseRecord = Record<string, string | string[] | TekstResolver>;
