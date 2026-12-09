import React from 'react';
import { MeldekortSteg } from '@meldekort/common/typer/BrukersMeldekortUtfylling';
import { Heading } from '@navikt/ds-react';
import { UtfyllingDagPanel } from '@components/fyll-ut/steg-1-utfylling/dag/UtfyllingDagPanel';
import { MeldekortdagOppsummering } from '@components/kalender/statisk-dag/StatiskDagPanel';
import { Tekst } from '@components/tekst/Tekst';
import { MeldekortDag, MeldekortDagStatus } from '@meldekort/common/typer/MeldekortBruker';

import style from './KalenderUke.module.css';

const DagKomponentForSteg: Record<MeldekortSteg, React.FunctionComponent<{ dag: MeldekortDag }>> = {
    utfylling: UtfyllingDagPanel,
    oppsummering: MeldekortdagOppsummering,
    kvittering: MeldekortdagOppsummering,
};

type Props = {
    dager: MeldekortDag[];
    steg: MeldekortSteg;
};

export const KalenderUke = ({ dager, steg }: Props) => {
    const DagKomponent = DagKomponentForSteg[steg];

    return (
        <div className={style.wrapper}>
            <Heading size={'medium'} level={'3'}>
                <Tekst id={'ukeMedNummer'} resolverProps={{ dato: dager[0].dag }} />
            </Heading>
            <ul className={style.liste}>
                {dager.map((dag) => (
                    <li key={dag.dag}>
                        {dag.status !== MeldekortDagStatus.IKKE_RETT_TIL_TILTAKSPENGER ? (
                            <DagKomponent dag={dag} />
                        ) : (
                            <MeldekortdagOppsummering dag={dag} />
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
};
