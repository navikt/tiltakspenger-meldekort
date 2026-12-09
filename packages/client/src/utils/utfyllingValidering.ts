import { Meldekort, MeldekortDagStatus } from '@meldekort/common/typer/MeldekortBruker';

export const antallDagerValidering = (
    brukersMeldekort: Meldekort,
    meldekortUtfylling: Meldekort,
) => {
    const dager = meldekortUtfylling?.dager || [];
    const { IKKE_RETT_TIL_TILTAKSPENGER, IKKE_BESVART } = MeldekortDagStatus;

    const antallDagerBesvart = dager.filter(
        (dag) => dag.status !== IKKE_BESVART && dag.status !== IKKE_RETT_TIL_TILTAKSPENGER,
    ).length;

    const alleDagerGirRett = !dager.some((dag) => dag.status === IKKE_RETT_TIL_TILTAKSPENGER);

    const harForMangeDagerBesvart = antallDagerBesvart > brukersMeldekort?.maksAntallDager;
    const harForFaDagerBesvart =
        antallDagerBesvart < brukersMeldekort?.maksAntallDager && alleDagerGirRett;
    const harIngenDagerBesvart = antallDagerBesvart === 0;

    return {
        antallDagerBesvart,
        harForMangeDagerBesvart,
        harIngenDagerBesvart,
        harForFaDagerBesvart,
    };
};
