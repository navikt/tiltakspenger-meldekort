import { Heading, ReadMore } from '@navikt/ds-react';
import { useSpråk } from '@context/språk/useSpråk';
import { utfyllingValg } from '../modal/utfyllingValg';
import { UtfyllingValgHjelpInnhold } from '../modal/UtfyllingValgHjelpInnhold';

import style from './UtfyllingHjelp.module.css';

export const UtfyllingHjelp = () => {
    const { getTekstForSpråk } = useSpråk();

    return (
        <ReadMore header={getTekstForSpråk({ id: 'utfyllingHjelpLesMer' })}>
            {utfyllingValg.map((valg) => (
                <section key={valg.status} className={style.valg}>
                    <Heading level={'3'} size={'xsmall'}>
                        {getTekstForSpråk({ id: valg.lesMerTittelId })}
                    </Heading>
                    <UtfyllingValgHjelpInnhold innhold={valg.lesMerInnhold} />
                </section>
            ))}
        </ReadMore>
    );
};
