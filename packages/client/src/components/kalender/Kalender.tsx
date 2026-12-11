import { KalenderUke } from '@components/kalender/uke/KalenderUke';
import { MeldekortSteg } from '@meldekort/common/typer/BrukersMeldekortUtfylling';
import { classNames } from '@utils/classNames';
import { delOppIUker } from '@components/kalender/meldekortDagUtils';
import { Meldekort } from '@meldekort/common/typer/MeldekortBruker';

import style from './Kalender.module.css';

type Props = {
    meldekort: Meldekort;
    steg: MeldekortSteg;
    kanFylleUtHelg: boolean;
    className?: string;
};

export const Kalender = ({ steg, meldekort, kanFylleUtHelg, className }: Props) => {
    const [forsteUke, andreUke] = delOppIUker(meldekort.dager, kanFylleUtHelg);

    return (
        <div className={classNames(style.kalender, className)}>
            <KalenderUke dager={forsteUke} steg={steg} />
            <KalenderUke dager={andreUke} steg={steg} />
        </div>
    );
};
