import { useRef, useState } from 'react';
import style from './Steg2_Oppsummering.module.css';
import { useMeldekortUtfylling } from '@context/meldekort-utfylling/useMeldekortUtfylling';
import { ErrorSummary } from '@navikt/ds-react';
import { Infokort } from '@components/infokort/Infokort';
import { BekreftelseCheckbox } from '@components/bekreftelse/BekreftelseCheckbox';
import { Tekst } from '@components/tekst/Tekst';
import { TekstSegmenter } from '@components/tekst/TekstSegmenter';

import { useRouting } from '@routing/useRouting';
import { MeldekortStegWrapper } from '@components/fyll-ut/MeldekortStegWrapper';

import { getPath, getPathForMeldekortSteg, siteRoutePaths } from '@meldekort/common/siteRoutePaths';
import { InternLenke } from '@components/lenke/InternLenke';
import { MeldekortStegButtons } from '@components/fyll-ut/MeldekortStegButtons';
import { antallDagerValidering } from '@utils/utfyllingValidering';
import { useInitMeldekortSteg } from '@components/fyll-ut/useInitMeldekortSteg';
import { OppsummeringError } from '@components/fyll-ut/steg-2-oppsummering/OppsummeringError';
import { TeksterProps, TekstId } from '@tekster/typer';
import { Meldekort } from '@meldekort/common/typer/MeldekortBruker';
import { OppsummeringPanel } from './oppsummering-panel/OppsummeringPanel';
import { ErrorCodes, useApiClient } from '@utils/apiClient';
import { useSpråk } from '@context/språk/useSpråk';
import { MeldekortUtfyltDTO } from '@meldekort/common/typer/BrukersMeldekortUtfylling';

type SSRProps = {
    brukersMeldekort: Meldekort;
    kanFylleUtHelg: boolean;
};

type ErrorSummaryItem = {
    tekst: TeksterProps<TekstId>;
    onClick?: () => void;
    href?: string;
};

/**
 * Oversetter feilkoden fra backend (se SendInnMeldekortRoute i tiltakspenger-meldekort-api)
 * til en brukervennlig tekst. Ukjente/uventede koder faller tilbake til en generell feilmelding.
 */
const innsendingFeilTekstId = (kode?: string): TekstId => {
    switch (kode) {
        case ErrorCodes.meldekort_allerede_mottatt:
            return 'innsendingFeiletAlleredeMottatt';
        case ErrorCodes.meldekort_deaktivert:
        case ErrorCodes.meldekortets_meldeperiode_er_erstattet:
            return 'innsendingFeiletMeldekortUtdatert';
        case ErrorCodes.meldekort_ikke_klart_til_innsending:
            return 'innsendingFeiletIkkeKlart';
        case ErrorCodes.fant_ikke_meldekort:
            return 'innsendingFeiletFantIkkeMeldekort';
        case ErrorCodes.fant_ikke_meldeperiode:
        case ErrorCodes.ugyldig_meldekort_innsending:
        case ErrorCodes.uventet_feil_ved_lagring:
            return 'innsendingFeiletTekniskFeil';
        default:
            return 'oppsummeringInnsendingFeilet';
    }
};

/**
 * Lenke som hjelper brukeren videre for feil der det finnes en naturlig neste handling.
 * Øvrige feil viser ingen lenke (returnerer null).
 */
type InnsendingFeilLenke = { path: string; tekstId: TekstId };

const innsendingFeilLenke = (kode?: string): InnsendingFeilLenke | null => {
    switch (kode) {
        // Meldekortet er utdatert eller borte → tilbake til oversikten for å sende inn nyeste meldekort
        case ErrorCodes.meldekort_deaktivert:
        case ErrorCodes.meldekortets_meldeperiode_er_erstattet:
        case ErrorCodes.fant_ikke_meldekort:
            return { path: getPath(siteRoutePaths.forside), tekstId: 'tilbakeTilOversikten' };
        // Allerede sendt inn → til siden for innsendte meldekort
        case ErrorCodes.meldekort_allerede_mottatt:
            return { path: getPath(siteRoutePaths.innsendte), tekstId: 'tilInnsendteMeldekort' };
        default:
            return null;
    }
};

export const Steg2_Oppsummering = ({ brukersMeldekort, kanFylleUtHelg }: SSRProps) => {
    const { base, navigate } = useRouting();
    const { meldekortUtfylling, setMeldekortSteg } = useMeldekortUtfylling();
    const { valgtSpråk } = useSpråk();
    const varselRef = useRef<HTMLDivElement>(null);
    const errorRef = useRef<HTMLDivElement>(null);
    const [harBekreftet, setHarBekreftet] = useState(false);
    const [visValideringsfeil, setVisValideringsfeil] = useState(false);
    const [errors, setErrors] = useState<ErrorSummaryItem[]>([]);

    useInitMeldekortSteg(brukersMeldekort, 'oppsummering');

    const apiClient = useApiClient({ url: `${base}/api/send-inn`, method: 'POST' });

    if (!meldekortUtfylling) return;

    const {
        antallDagerBesvart,
        harIngenDagerBesvart,
        harForMangeDagerBesvart,
        harForFaDagerBesvart,
    } = antallDagerValidering(brukersMeldekort, meldekortUtfylling);

    const tilbakeTilUtfylling = () => {
        setMeldekortSteg('utfylling');
        navigate(getPathForMeldekortSteg('utfylling', meldekortUtfylling.id));
    };

    const sendInn = () => {
        setMeldekortSteg('kvittering');
        apiClient.callApi({
            body: { ...meldekortUtfylling, locale: valgtSpråk } satisfies MeldekortUtfyltDTO,
            onSuccess: () => {
                navigate(getPathForMeldekortSteg('kvittering', meldekortUtfylling.id));
            },
            onError: () => {
                setMeldekortSteg('oppsummering');
                varselRef.current?.focus();
            },
        });
    };

    const validerMeldekortUtfylling = () => {
        const valideringsfeil: ErrorSummaryItem[] = [];
        const maks = brukersMeldekort.maksAntallDager;

        if (harIngenDagerBesvart) {
            valideringsfeil.push({
                onClick: tilbakeTilUtfylling,
                tekst: { id: 'ingenDagerFyltUt' },
            });
        } else if (harForMangeDagerBesvart) {
            valideringsfeil.push({
                onClick: tilbakeTilUtfylling,
                tekst: { id: 'forMangeDagerEnkel', resolverProps: { maks } },
            });
        } else if (harForFaDagerBesvart) {
            // Backend krever foreløpig at alle dagene er fylt ut når alle dagene gir rett
            valideringsfeil.push({
                onClick: tilbakeTilUtfylling,
                tekst: { id: 'forFaDagerEnkel', resolverProps: { maks } },
            });
        }

        setErrors(valideringsfeil);
        return valideringsfeil;
    };

    return (
        <MeldekortStegWrapper periodeUnderStegtittel>
            {harForFaDagerBesvart && !harIngenDagerBesvart && (
                <Infokort variant={'advarsel'} className={style.forFaDagerVarsel}>
                    <Tekst
                        id={'forFaDagerVarsel'}
                        resolverProps={{
                            antall: antallDagerBesvart,
                            maks: brukersMeldekort.maksAntallDager,
                        }}
                    />
                </Infokort>
            )}
            <OppsummeringPanel
                meldekort={meldekortUtfylling}
                maksAntallDager={brukersMeldekort.maksAntallDager}
                kanFylleUtHelg={kanFylleUtHelg}
            />
            <div className={style.bekreftelse}>
                <BekreftelseCheckbox
                    id={'bekreft'}
                    onChange={setHarBekreftet}
                    checked={harBekreftet}
                    label={<Tekst id={'oppsummeringBekrefterRiktigeOpplysninger'} />}
                    error={
                        !harBekreftet &&
                        visValideringsfeil && <Tekst id={'oppsummeringBekrefterFeil'} />
                    }
                />
            </div>
            {apiClient.apiStatus === 'error' && apiClient.response?.status === 'error' && (
                <Infokort variant={'feil'} className={style.varsel} ref={varselRef} tabIndex={-1}>
                    <TekstSegmenter
                        id={innsendingFeilTekstId(apiClient.response.error.errorBody.kode)}
                    />
                    {(() => {
                        const lenke = innsendingFeilLenke(apiClient.response.error.errorBody.kode);
                        return (
                            lenke && (
                                <InternLenke path={lenke.path} locale={valgtSpråk}>
                                    <Tekst id={lenke.tekstId} />
                                </InternLenke>
                            )
                        );
                    })()}
                </Infokort>
            )}
            {visValideringsfeil && errors.length > 0 && (
                <ErrorSummary className={style.varsel} ref={errorRef}>
                    {errors.map((error, index) => (
                        <OppsummeringError
                            key={`${index}-${error.tekst.id}`}
                            onClick={error.onClick}
                            tekst={error.tekst}
                            href={error.href}
                        />
                    ))}
                </ErrorSummary>
            )}
            <MeldekortStegButtons
                onNesteClick={() => {
                    if (!harBekreftet) {
                        setVisValideringsfeil(true);
                        return false;
                    }

                    if (validerMeldekortUtfylling().length > 0) {
                        setVisValideringsfeil(true);
                        setTimeout(() => errorRef.current?.focus());
                        return false;
                    }

                    sendInn();
                    return true;
                }}
                nesteButtonTekst={'sendInn'}
                nesteButtonLoading={apiClient.apiStatus === 'loading'}
                onForrigeClick={tilbakeTilUtfylling}
            />
        </MeldekortStegWrapper>
    );
};
