import { ReadMore } from '@navikt/ds-react';
import { useSpråk } from '@context/språk/useSpråk';
import { UtfyllingValg } from './utfyllingValg';
import { UtfyllingValgHjelpInnhold } from './UtfyllingValgHjelpInnhold';

import style from './UtfyllingValgLesMer.module.css';

type Props = {
    valg: UtfyllingValg;
};

export const UtfyllingValgLesMer = ({ valg }: Props) => {
    const { getTekstForSpråk } = useSpråk();

    return (
        <ReadMore header={getTekstForSpråk({ id: valg.lesMerTittelId })} className={style.lesMer}>
            <UtfyllingValgHjelpInnhold innhold={valg.lesMerInnhold} />
        </ReadMore>
    );
};
