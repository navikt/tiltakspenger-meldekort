import { BodyLong, Link, List, ReadMore } from '@navikt/ds-react';
import { Tekst } from '@components/tekst/Tekst';
import { TekstSegmenter } from '@components/tekst/TekstSegmenter';
import { addLocaleSuffix } from '@meldekort/common/urls';
import { useSpråk } from '@context/språk/useSpråk';

import style from './AutomatiskBehandlingLesMer.module.css';

const personvernerklæringUrl = 'https://www.nav.no/personvernerklaering';

type Props = {
    className?: string;
};

export const AutomatiskBehandlingLesMer = ({ className }: Props) => {
    const { valgtSpråk, getTekstForSpråk, getTeksterForSpråk } = useSpråk();

    return (
        <ReadMore
            header={getTekstForSpråk({ id: 'forsideAutomatiskBehandlingTittel' })}
            className={className}
        >
            <TekstSegmenter id={'forsideAutomatiskBehandlingAvsnitt'} spacing={true} />
            <List className={style.liste}>
                {getTeksterForSpråk({ id: 'forsideAutomatiskBehandlingListe' }).map((tekst) => (
                    <List.Item key={tekst}>{tekst}</List.Item>
                ))}
            </List>
            <BodyLong>
                <Tekst id={'forsideAutomatiskBehandlingPersonvern'} />{' '}
                <Link
                    href={addLocaleSuffix(personvernerklæringUrl, valgtSpråk)}
                    rel={'noopener noreferrer'}
                    inlineText={true}
                >
                    <Tekst id={'forsideAutomatiskBehandlingPersonvernLenke'} />
                </Link>
                .
            </BodyLong>
        </ReadMore>
    );
};
