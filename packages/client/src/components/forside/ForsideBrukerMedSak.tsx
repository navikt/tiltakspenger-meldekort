import { BrukerNavn, MeldekortBrukerMedSak } from '@meldekort/common/typer/meldekort-bruker';
import { TekstSegmenter } from '@components/tekst/TekstSegmenter';
import { IkkeKlarTilUtfylling } from '@components/forside/ikke-klar-til-utfylling/IkkeKlarTilUtfylling';
import { TilUtfylling } from '@components/forside/til-utfylling/TilUtfylling';
import { InternLenke } from '@components/lenke/InternLenke';
import { getPath, siteRoutePaths } from '@meldekort/common/siteRoutePaths';
import { Tekst } from '@components/tekst/Tekst';
import { BodyShort, GuidePanel, Heading } from '@navikt/ds-react';
import { MeldekortStatus } from '@meldekort/common/typer/MeldekortBruker';
import { EksternLenke } from '@components/lenke/EksternLenke';
import { useSpråk } from '@context/språk/useSpråk';
import { formatterDatoNumerisk } from '@utils/datetime';

import style from './Forside.module.css';

type Props = {
    meldekortBruker: MeldekortBrukerMedSak;
};

export const ForsideBrukerMedSak = ({ meldekortBruker }: Props) => {
    const { nesteMeldekort, navn } = meldekortBruker;
    const { getTekstForSpråk, valgtSpråk } = useSpråk();

    const meldekortTilUtfylling =
        nesteMeldekort?.status === MeldekortStatus.KAN_UTFYLLES ? nesteMeldekort : undefined;

    return (
        <>
            <GuidePanel poster={true} className={style.guide}>
                <BodyShort size={'large'} weight={'semibold'} spacing={true}>
                    {navn ? (
                        <Tekst
                            id={'forsideHilsenMedNavn'}
                            resolverProps={{ navn: fulltNavn(navn) }}
                        />
                    ) : (
                        <Tekst id={'forsideHilsen'} />
                    )}
                </BodyShort>
                <EksternLenke href={'https://www.nav.no/kontaktoss'}>
                    {getTekstForSpråk({ id: 'forsideGuidePanelLenkeTekst' })}
                </EksternLenke>
            </GuidePanel>

            {meldekortTilUtfylling && (
                <div className={style.meldekortTittel}>
                    <Heading level={'2'} size={'medium'} spacing={true}>
                        <Tekst
                            id={'forsideMeldekortTittel'}
                            resolverProps={{
                                uke1: meldekortTilUtfylling.uke1,
                                uke2: meldekortTilUtfylling.uke2,
                            }}
                        />
                    </Heading>
                    <BodyShort size={'small'}>
                        {`${formatterDatoNumerisk({ dato: meldekortTilUtfylling.fraOgMed, locale: valgtSpråk })} - ${formatterDatoNumerisk({ dato: meldekortTilUtfylling.tilOgMed, locale: valgtSpråk })}`}
                    </BodyShort>
                </div>
            )}

            <TekstSegmenter id={'forsideIngress'} spacing={true} />

            {meldekortTilUtfylling ? (
                <TilUtfylling nesteMeldekort={meldekortTilUtfylling} />
            ) : (
                <IkkeKlarTilUtfylling meldekortBruker={meldekortBruker} />
            )}

            <InternLenke
                path={getPath(siteRoutePaths.innsendte)}
                locale={valgtSpråk}
                className={style.tidligere}
            >
                <Tekst id={'forsideSeOgEndre'} />
            </InternLenke>
        </>
    );
};

const fulltNavn = ({ fornavn, mellomnavn, etternavn }: BrukerNavn) =>
    [fornavn, mellomnavn, etternavn].filter(Boolean).join(' ');
