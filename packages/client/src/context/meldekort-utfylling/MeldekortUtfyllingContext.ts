import React, { createContext } from 'react';
import { MeldekortSteg } from '@meldekort/common/typer/BrukersMeldekortUtfylling';
import { Meldekort, MeldekortDag } from '@meldekort/common/typer/MeldekortBruker';

export type MeldekortUtfyllingState = {
    meldekortUtfylling: Meldekort | undefined;
    setMeldekortUtfylling: (meldekort: Meldekort) => void;
    valgtMeldekortDag: MeldekortDag | null;
    setValgtMeldekortDag: (dag: MeldekortDag | null) => void;
    lagreMeldekortDag: (dag: MeldekortDag) => void;
    meldekortSteg: MeldekortSteg;
    setMeldekortSteg: (steg: MeldekortSteg) => void;
    getUndertekster: () => { ukerTekst: React.ReactNode; datoerTekst: React.ReactNode };
    redirectHvisMeldekortErInnsendt: (
        meldekortFraBackend: Meldekort,
        meldekortFraKlient: Meldekort | undefined,
        nåværendeSteg: MeldekortSteg,
    ) => void;
};

export const MeldekortUtfyllingContext = createContext<MeldekortUtfyllingState>(
    {} as MeldekortUtfyllingState,
);
