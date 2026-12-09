import { BodyLong, ReadMore } from '@navikt/ds-react';
import { useSpråk } from '@context/språk/useSpråk';
import { LesMerInnhold, UtfyllingValg } from './utfyllingValg';

import style from './UtfyllingValgLesMer.module.css';

type Props = {
    valg: UtfyllingValg;
};

export const UtfyllingValgLesMer = ({ valg }: Props) => {
    const { getTekstForSpråk } = useSpråk();

    return (
        <ReadMore header={getTekstForSpråk({ id: valg.lesMerTittelId })} className={style.lesMer}>
            {grupperInnhold(valg.lesMerInnhold).map((gruppe) => (
                <LesMerGruppe key={gruppe[0].id} gruppe={gruppe} />
            ))}
        </ReadMore>
    );
};

const LesMerGruppe = ({ gruppe }: { gruppe: LesMerInnhold[] }) => {
    const { getTekstForSpråk, getTeksterForSpråk } = useSpråk();

    if (gruppe[0].type === 'avsnitt') {
        return <BodyLong spacing>{getTekstForSpråk({ id: gruppe[0].id })}</BodyLong>;
    }

    return (
        <ul>
            {gruppe.map(({ type, id }) => {
                const punkter = getTeksterForSpråk({ id }).map((tekst) => (
                    <li key={tekst}>{tekst}</li>
                ));
                return type === 'underliste' ? (
                    <li key={id} className={style.underliste}>
                        <ul>{punkter}</ul>
                    </li>
                ) : (
                    punkter
                );
            })}
        </ul>
    );
};

// Slår sammen påfølgende lister og underlister til én liste, slik at underlister blir nøstet riktig
const grupperInnhold = (innhold: LesMerInnhold[]): LesMerInnhold[][] =>
    innhold.reduce<LesMerInnhold[][]>((grupper, element) => {
        const forrigeGruppe = grupper.at(-1);
        const kanSlåsSammen =
            element.type !== 'avsnitt' && forrigeGruppe && forrigeGruppe[0].type !== 'avsnitt';

        if (kanSlåsSammen) {
            forrigeGruppe.push(element);
        } else {
            grupper.push([element]);
        }
        return grupper;
    }, []);
