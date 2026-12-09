import { BodyShort, FormSummary, HStack, VStack } from '@navikt/ds-react';
import {
    Meldekort,
    MeldekortDag,
    MeldekortDagStatus,
} from '@meldekort/common/typer/MeldekortBruker';
import { getPathForMeldekortSteg } from '@meldekort/common/siteRoutePaths';
import { InternLenke } from '@components/lenke/InternLenke';
import { Tekst } from '@components/tekst/Tekst';
import {
    dagStatusMedFravær,
    delOppIUker,
    statusTilTekstId,
} from '@components/kalender/meldekortDagUtils';
import { formatterDatoNumerisk, getUkenummer } from '@utils/datetime';
import { useSpråk } from '@context/språk/useSpråk';
import { StatiskTekstId } from '@tekster/typer';

import style from './OppsummeringPanel.module.css';

type Props = {
    meldekort: Meldekort;
    maksAntallDager: number;
    kanFylleUtHelg: boolean;
};

export const OppsummeringPanel = ({ meldekort, maksAntallDager, kanFylleUtHelg }: Props) => {
    const uker = delOppIUker(meldekort.dager, kanFylleUtHelg);

    const antallDagerDeltatt = meldekort.dager.filter(
        (dag) => dag.status === MeldekortDagStatus.DELTATT_UTEN_LØNN_I_TILTAKET,
    ).length;

    const fraværUker = filtrerUker(uker, (dag) => dagStatusMedFravær.has(dag.status));
    const lønnUker = filtrerUker(
        uker,
        (dag) => dag.status === MeldekortDagStatus.DELTATT_MED_LØNN_I_TILTAKET,
    );

    return (
        <FormSummary>
            <FormSummary.Header>
                <FormSummary.Heading level={'3'}>
                    <Tekst id={'oppsummeringPanelTittel'} />
                </FormSummary.Heading>
            </FormSummary.Header>
            <FormSummary.Answers>
                <FormSummary.Answer>
                    <Label tekstId={'oppsummeringAntallDeltatt'} meldekortId={meldekort.id} />
                    <FormSummary.Value>
                        <Tekst
                            id={'oppsummeringAntallDeltattVerdi'}
                            resolverProps={{ antall: antallDagerDeltatt, maks: maksAntallDager }}
                        />
                    </FormSummary.Value>
                </FormSummary.Answer>
                {fraværUker.length > 0 && (
                    <FormSummary.Answer>
                        <Label tekstId={'oppsummeringFravær'} meldekortId={meldekort.id} />
                        <FormSummary.Value>
                            <DagerPerUke uker={fraværUker} visStatus />
                        </FormSummary.Value>
                    </FormSummary.Answer>
                )}
                {lønnUker.length > 0 && (
                    <FormSummary.Answer>
                        <Label tekstId={'oppsummeringLønnetArbeid'} meldekortId={meldekort.id} />
                        <FormSummary.Value>
                            <DagerPerUke uker={lønnUker} />
                        </FormSummary.Value>
                    </FormSummary.Answer>
                )}
            </FormSummary.Answers>
        </FormSummary>
    );
};

type Uke = {
    alleDager: MeldekortDag[];
    valgteDager: MeldekortDag[];
};

const filtrerUker = (uker: MeldekortDag[][], filter: (dag: MeldekortDag) => boolean): Uke[] =>
    uker
        .map((dager) => ({ alleDager: dager, valgteDager: dager.filter(filter) }))
        .filter((uke) => uke.valgteDager.length > 0);

const Label = ({ tekstId, meldekortId }: { tekstId: StatiskTekstId; meldekortId: string }) => {
    const { valgtSpråk, getTekstForSpråk } = useSpråk();

    return (
        <FormSummary.Label>
            <HStack justify={'space-between'} gap={'space-8'} wrap={false}>
                <Tekst id={tekstId} />
                <InternLenke
                    path={getPathForMeldekortSteg('utfylling', meldekortId)}
                    locale={valgtSpråk}
                    aria-label={getTekstForSpråk({
                        id: 'oppsummeringEndreSR',
                        resolverProps: { felt: getTekstForSpråk({ id: tekstId }) },
                    })}
                    className={style.endre}
                >
                    <Tekst id={'endre'} />
                </InternLenke>
            </HStack>
        </FormSummary.Label>
    );
};

const DagerPerUke = ({ uker, visStatus }: { uker: Uke[]; visStatus?: boolean }) => {
    const { valgtSpråk, getTekstForSpråk } = useSpråk();

    return (
        <VStack className={style.uker}>
            {uker.map(({ alleDager, valgteDager }) => (
                <div key={alleDager[0].dag} className={style.uke}>
                    <BodyShort weight={'semibold'} spacing>
                        <Tekst
                            id={'oppsummeringUke'}
                            resolverProps={{
                                uke: getUkenummer(alleDager[0].dag),
                                fraOgMed: formatterDatoNumerisk({
                                    dato: alleDager[0].dag,
                                    locale: valgtSpråk,
                                }),
                                tilOgMed: formatterDatoNumerisk({
                                    dato: alleDager[alleDager.length - 1].dag,
                                    locale: valgtSpråk,
                                }),
                            }}
                        />
                    </BodyShort>
                    <ul className={style.dager}>
                        {valgteDager.map((dag) => {
                            const datoTekst = formatterDatoNumerisk({
                                dato: dag.dag,
                                medUkeDag: true,
                                locale: valgtSpråk,
                            });
                            return (
                                <li key={dag.dag}>
                                    {visStatus
                                        ? `${datoTekst} – ${getTekstForSpråk({ id: statusTilTekstId[dag.status] })}`
                                        : datoTekst}
                                </li>
                            );
                        })}
                    </ul>
                </div>
            ))}
        </VStack>
    );
};
