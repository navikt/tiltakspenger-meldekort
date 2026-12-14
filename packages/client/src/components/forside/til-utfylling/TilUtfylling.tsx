import { useEffect } from 'react';
import { BodyLong, Button, Heading } from '@navikt/ds-react';
import { ArrowRightIcon } from '@navikt/aksel-icons';
import { Tekst } from '@components/tekst/Tekst';
import { EksternLenke } from '@components/lenke/EksternLenke';
import { useRouting } from '@routing/useRouting';
import { getPathForMeldekortSteg } from '@meldekort/common/siteRoutePaths';
import { addLocaleSuffix } from '@meldekort/common/urls';
import { useMeldekortUtfylling } from '@context/meldekort-utfylling/useMeldekortUtfylling';
import { Meldekort } from '@meldekort/common/typer/MeldekortBruker';
import { useSpråk } from '@context/språk/useSpråk';
import { AutomatiskBehandlingLesMer } from './AutomatiskBehandlingLesMer';

import style from './TilUtfylling.module.css';

const riktigeOpplysningerUrl = 'https://www.nav.no/endringer';

type Props = {
    nesteMeldekort: Meldekort;
};

export const TilUtfylling = ({ nesteMeldekort }: Props) => {
    const { setMeldekortSteg, setMeldekortUtfylling } = useMeldekortUtfylling();
    const { valgtSpråk, getTekstForSpråk } = useSpråk();
    const { navigate } = useRouting();

    useEffect(() => {
        setMeldekortUtfylling(nesteMeldekort);
        //eslint-disable-next-line react-hooks/exhaustive-deps
    }, [nesteMeldekort]);

    return (
        <>
            <div className={style.riktigeOpplysninger}>
                <Heading level={'3'} size={'xsmall'} spacing={true}>
                    <Tekst id={'forsideRiktigeOpplysningerTittel'} />
                </Heading>
                <BodyLong>
                    <Tekst id={'forsideRiktigeOpplysningerTekst'} />
                </BodyLong>
                <EksternLenke href={addLocaleSuffix(riktigeOpplysningerUrl, valgtSpråk)}>
                    {getTekstForSpråk({ id: 'forsideRiktigeOpplysningerLenke' })}
                </EksternLenke>
            </div>
            <AutomatiskBehandlingLesMer className={style.automatiskBehandling} />
            <Button
                className={style.knapp}
                variant={'primary'}
                icon={<ArrowRightIcon aria-hidden />}
                iconPosition={'right'}
                onClick={() => {
                    setMeldekortSteg('utfylling');
                    navigate(getPathForMeldekortSteg('utfylling', nesteMeldekort.id));
                }}
            >
                <Tekst id={'startUtfylling'} />
            </Button>
        </>
    );
};
