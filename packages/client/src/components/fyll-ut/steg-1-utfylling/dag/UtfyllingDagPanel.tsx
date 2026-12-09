import { useMeldekortUtfylling } from '@context/meldekort-utfylling/useMeldekortUtfylling';
import { formatterDato } from '@utils/datetime';
import { BodyShort, Button } from '@navikt/ds-react';
import { CheckmarkCircleFillIcon } from '@navikt/aksel-icons';
import { classNames } from '@utils/classNames';
import { Tekst } from '@components/tekst/Tekst';
import { utfyllingStatusTilTekstId } from '@components/kalender/meldekortDagUtils';
import { MeldekortDag, MeldekortDagStatus } from '@meldekort/common/typer/MeldekortBruker';
import { useSpråk } from '@context/språk/useSpråk';

import style from './UtfyllingDagPanel.module.css';

type Props = {
    dag: MeldekortDag;
};

export const UtfyllingDagPanel = ({ dag }: Props) => {
    const { setValgtMeldekortDag } = useMeldekortUtfylling();
    const { valgtSpråk, getTekstForSpråk } = useSpråk();

    const { dag: dato, status } = dag;
    const erRegistrert = status !== MeldekortDagStatus.IKKE_BESVART;

    const datoTekst = formatterDato({
        dato,
        medUkeDag: true,
        medStorForbokstav: true,
        locale: valgtSpråk,
    });

    const statusTekst = getTekstForSpråk({ id: utfyllingStatusTilTekstId[status] });

    const skjermleserTekst = erRegistrert
        ? getTekstForSpråk({
              id: 'utfyllingPanelEndreSR',
              resolverProps: { datoTekst, valgtStatusTekst: statusTekst },
          })
        : getTekstForSpråk({ id: 'utfyllingPanelVelgSR', resolverProps: { datoTekst } });

    return (
        <div className={classNames(style.panel, erRegistrert && style.registrert)}>
            <div className={style.datoStatus}>
                <BodyShort className={style.dato}>
                    {erRegistrert && <CheckmarkCircleFillIcon className={style.ikon} aria-hidden />}
                    {`${datoTekst}:`}
                </BodyShort>
                <BodyShort weight={'semibold'}>{statusTekst}</BodyShort>
            </div>
            <Button
                size={'small'}
                variant={'secondary'}
                onClick={() => setValgtMeldekortDag(dag)}
                className={style.knapp}
                aria-label={skjermleserTekst}
            >
                <Tekst id={erRegistrert ? 'utfyllingPanelEndre' : 'utfyllingPanelVelg'} />
            </Button>
        </div>
    );
};
