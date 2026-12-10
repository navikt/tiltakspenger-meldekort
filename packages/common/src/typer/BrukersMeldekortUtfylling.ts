import { MeldekortDag } from './MeldekortBruker';
import { Nullable } from './Nullable';

export type MeldekortSteg = 'utfylling' | 'oppsummering' | 'kvittering';

export interface MeldekortUtfyltDTO {
    id: string;
    dager: MeldekortDag[];
    locale: Nullable<string>;
    // Hvilken utfyllingsflyt meldekortet ble fylt ut i. Backend bruker dette til å velge riktig brev-versjon.
    flyt: 'V2';
}

/**
 * Rekkefølgen her er viktig for å vite hvor langt brukeren har kommet i utfyllingen. Brukes for å redirecte
 * brukeren dersom de endrer URLen eller maniuplerer nettleserhistorikken.
 */
export const STEG_REKKEFOLGE: MeldekortSteg[] = ['utfylling', 'oppsummering'] as const;
