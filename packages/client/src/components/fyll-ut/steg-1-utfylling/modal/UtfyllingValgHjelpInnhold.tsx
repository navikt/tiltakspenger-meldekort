import { BodyLong } from '@navikt/ds-react';
import { useSpråk } from '@context/språk/useSpråk';
import { LesMerInnhold } from './utfyllingValg';

import style from './UtfyllingValgHjelpInnhold.module.css';

type Props = {
    innhold: LesMerInnhold[];
};

export const UtfyllingValgHjelpInnhold = ({ innhold }: Props) => {
    return grupperInnhold(innhold).map((gruppe) => (
        <LesMerGruppe key={gruppe[0].id} gruppe={gruppe} />
    ));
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
