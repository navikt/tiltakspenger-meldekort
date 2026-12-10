# AGENTS.md — tiltakspenger-meldekort

Dette repoet følger monorepo-konvensjonene i AGENTS.md og TypeScript/React-frontendkonvensjonene i AGENTS-frontend.md — begge i metarepoet `tiltakspenger` (ligger som `..` når repoet er klonet inn i monorepoet, eller som `../tiltakspenger` når dette repoet er klonet for seg selv). Les disse først.


## Meldekort-brevet må speile utfyllingen

Når bruker sender inn et meldekort, journalføres et brev (PDF) som skal gjengi det bruker faktisk så under utfyllingen.
Brevet genereres av `tiltakspenger-pdfgenrs` (malene `tpts/meldekort*`) med data fra `tiltakspenger-meldekort-api`.
Hver utfyllingsflyt har sin egen brev-versjon, og frontend sender med hvilken flyt som er brukt (`flyt` på `MeldekortUtfyltDTO`).

- Endringer i tekster, struktur eller innhold i utfyllingen (inkludert oppsummeringen) skal alltid følges opp med tilsvarende endring i brevet for samme flyt, på både bokmål og engelsk.
- Lages en ny flyt der brukeren ser noe vesentlig annet, skal den få en ny `flyt`-verdi og en egen brev-versjon, slik at eldre innsendinger fortsatt får brevet som passer det de så.
