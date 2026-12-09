import { useId, useRef, useState } from 'react';
import { BodyLong, ReadMore, VStack } from '@navikt/ds-react';
import { Infokort } from '@components/infokort/Infokort';
import { Kalender } from '@components/kalender/Kalender';
import { useMeldekortUtfylling } from '@context/meldekort-utfylling/useMeldekortUtfylling';
import { Tekst } from '@components/tekst/Tekst';
import { DagerUtfyltTeller } from '@components/fyll-ut/dager-utfylt-teller/DagerUtfyltTeller';
import { MeldekortStegWrapper } from '@components/fyll-ut/MeldekortStegWrapper';
import { MeldekortStegButtons } from '@components/fyll-ut/MeldekortStegButtons';
import { useInitMeldekortSteg } from '@components/fyll-ut/useInitMeldekortSteg';
import { TidsstyrteMeldekortVarsler } from '@components/varsler/TidsstyrteMeldekortVarsler';
import { BekreftelseCheckbox } from '@components/bekreftelse/BekreftelseCheckbox';
import { useRouting } from '@routing/useRouting';
import { getPath, getPathForMeldekortSteg, siteRoutePaths } from '@meldekort/common/siteRoutePaths';
import { antallDagerValidering } from '@utils/utfyllingValidering';
import { Meldekort } from '@meldekort/common/typer/MeldekortBruker';
import { useSpråk } from '@context/språk/useSpråk';
import { UtfyllingModal } from './modal/UtfyllingModal';

import style from './Steg1_Utfylling.module.css';

type SSRProps = {
    brukersMeldekort: Meldekort;
    kanFylleUtHelg: boolean;
};

export const Steg1_Utfylling = ({ brukersMeldekort, kanFylleUtHelg }: SSRProps) => {
    const { meldekortUtfylling } = useMeldekortUtfylling();

    useInitMeldekortSteg(brukersMeldekort, 'utfylling');

    if (!meldekortUtfylling) {
        return null;
    }

    return (
        <Utfylling
            brukersMeldekort={brukersMeldekort}
            meldekortUtfylling={meldekortUtfylling}
            kanFylleUtHelg={kanFylleUtHelg}
        />
    );
};

const Utfylling = ({
    brukersMeldekort,
    meldekortUtfylling,
    kanFylleUtHelg,
}: SSRProps & { meldekortUtfylling: Meldekort }) => {
    const { navigate } = useRouting();
    const { setMeldekortSteg } = useMeldekortUtfylling();
    const { getTekstForSpråk } = useSpråk();

    const varselRef = useRef<HTMLDivElement>(null);
    const bekreftForFåDagerId = useId();

    const [visAntallDagerFeil, setVisAntallDagerFeil] = useState(false);
    const [forFåDagerBekreftet, setForFåDagerBekreftet] = useState(false);
    const [visForFåDagerFeil, setVisForFåDagerFeil] = useState(false);

    const {
        antallDagerBesvart,
        harForMangeDagerBesvart,
        harIngenDagerBesvart,
        harForFaDagerBesvart,
    } = antallDagerValidering(brukersMeldekort, meldekortUtfylling);

    const skalBekrefteForFåDager = harForFaDagerBesvart && antallDagerBesvart > 0;

    const gåTilNesteSteg = () => {
        if (harIngenDagerBesvart || harForMangeDagerBesvart) {
            setVisAntallDagerFeil(true);
            setTimeout(() => varselRef.current?.focus());
            return false;
        }

        if (skalBekrefteForFåDager && !forFåDagerBekreftet) {
            setVisForFåDagerFeil(true);
            document.getElementById(bekreftForFåDagerId)?.focus();
            return false;
        }

        setMeldekortSteg('oppsummering');
        navigate(getPathForMeldekortSteg('oppsummering', meldekortUtfylling.id));
        return true;
    };

    return (
        <MeldekortStegWrapper
            info={
                <Infokort variant={'info'}>
                    <VStack gap={'space-8'}>
                        <BodyLong>
                            <Tekst
                                id={'antallTiltaksdager'}
                                resolverProps={{ antall: brukersMeldekort.maksAntallDager }}
                            />
                        </BodyLong>
                        <TidsstyrteMeldekortVarsler meldekort={brukersMeldekort} utenInfokort />
                    </VStack>
                </Infokort>
            }
        >
            <BodyLong spacing>
                <Tekst id={'utfyllingIngress'} />
            </BodyLong>
            <ReadMore header={getTekstForSpråk({ id: 'utfyllingHjelpLesMer' })}>
                <Tekst id={'utfyllingHjelpLesMerTekst'} />
            </ReadMore>

            <Kalender
                meldekort={meldekortUtfylling}
                steg={'utfylling'}
                kanFylleUtHelg={kanFylleUtHelg}
                className={style.kalender}
            />

            <DagerUtfyltTeller
                brukersMeldekort={brukersMeldekort}
                meldekortUtfylling={meldekortUtfylling}
                visValideringsfeil={visAntallDagerFeil}
                className={style.teller}
                ref={varselRef}
            />

            {skalBekrefteForFåDager && (
                <div className={style.bekreftelse}>
                    <BekreftelseCheckbox
                        id={bekreftForFåDagerId}
                        label={<Tekst id={'forFaDagerBekreftelse'} />}
                        checked={forFåDagerBekreftet}
                        onChange={(checked) => {
                            setForFåDagerBekreftet(checked);
                            setVisForFåDagerFeil(false);
                        }}
                        error={
                            visForFåDagerFeil &&
                            !forFåDagerBekreftet && <Tekst id={'forFaDagerBekreftelseFeil'} />
                        }
                    />
                </div>
            )}

            <div className={style.knapper}>
                <MeldekortStegButtons
                    onNesteClick={gåTilNesteSteg}
                    onAvbrytClick={() => {
                        setMeldekortSteg('utfylling');
                        navigate(getPath(siteRoutePaths.forside));
                    }}
                />
            </div>

            <UtfyllingModal />
        </MeldekortStegWrapper>
    );
};
