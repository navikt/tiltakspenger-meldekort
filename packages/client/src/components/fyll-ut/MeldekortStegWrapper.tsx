import React, { useEffect, useRef } from 'react';
import { Heading } from '@navikt/ds-react';
import { useMeldekortUtfylling } from '@context/meldekort-utfylling/useMeldekortUtfylling';
import { PageHeader } from '@components/page-header/PageHeader';
import { Undertekst } from '@components/page-header/Undertekst';
import { meldekortStegTilTekstId } from '@components/kalender/meldekortDagUtils';
import { useSpråk } from '@context/språk/useSpråk';
import { classNames } from '@utils/classNames';

import style from './MeldekortStegWrapper.module.css';

type Props = {
    children: React.ReactNode;
    // Vises over stegoverskriften, for informasjon som bare gjelder ett steg
    info?: React.ReactNode;
    // Viser uker og datoer for perioden under stegoverskriften i stedet for under sidetittelen
    periodeUnderStegtittel?: boolean;
};

export const MeldekortStegWrapper = ({ children, info, periodeUnderStegtittel }: Props) => {
    const ref = useRef<HTMLDivElement>(null);
    const { meldekortUtfylling, meldekortSteg, getUndertekster } = useMeldekortUtfylling();
    const { getTekstForSpråk } = useSpråk();

    useEffect(() => {
        scrollTo(0, 0);
        ref.current?.focus();
    }, []);

    if (!meldekortUtfylling) {
        return null;
    }

    const undertekster = getUndertekster();

    return (
        <div ref={ref} tabIndex={-1} className={style.wrapper}>
            <PageHeader
                tekstId={'sideTittel'}
                underTekst={
                    !periodeUnderStegtittel && (
                        <div className={style.undertekstWrapper}>
                            <Undertekst tekst={undertekster.ukerTekst} weight={'semibold'} />
                            <Undertekst tekst={undertekster.datoerTekst} />
                        </div>
                    )
                }
            />

            {info && <div className={style.info}>{info}</div>}

            <div
                className={classNames(
                    style.stegTitle,
                    periodeUnderStegtittel && style.stegTitleMedPeriode,
                )}
            >
                <Heading level={'2'} size={'large'}>
                    {getTekstForSpråk({ id: meldekortStegTilTekstId[meldekortSteg] })}
                </Heading>
                {periodeUnderStegtittel && (
                    <div className={style.periode}>
                        <Undertekst
                            tekst={
                                <>
                                    {undertekster.ukerTekst} ({undertekster.datoerTekst})
                                </>
                            }
                        />
                    </div>
                )}
            </div>

            {children}
        </div>
    );
};
