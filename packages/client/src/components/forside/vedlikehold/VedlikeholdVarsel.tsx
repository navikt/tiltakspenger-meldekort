import { BodyLong } from '@navikt/ds-react';
import { Infokort } from '@components/infokort/Infokort';
import { Tekst } from '@components/tekst/Tekst';
import { useSpråk } from '@context/språk/useSpråk';

import style from './VedlikeholdVarsel.module.css';

// Midlertidig: vises i stedet for start-knappen mens vi stenger for nye utfyllinger før en deploy.
export const VedlikeholdVarsel = () => {
    const { getTekstForSpråk } = useSpråk();

    return (
        <Infokort
            variant={'advarsel'}
            header={getTekstForSpråk({ id: 'forsideVedlikeholdTittel' })}
            className={style.varsel}
        >
            <BodyLong>
                <Tekst id={'forsideVedlikeholdTekst'} />
            </BodyLong>
        </Infokort>
    );
};
