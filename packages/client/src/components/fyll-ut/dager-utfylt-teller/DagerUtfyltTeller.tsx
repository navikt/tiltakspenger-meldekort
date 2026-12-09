import { BodyLong, VStack } from '@navikt/ds-react';
import { Infokort } from '@components/infokort/Infokort';
import { Tekst } from '@components/tekst/Tekst';
import { antallDagerValidering } from '@utils/utfyllingValidering';
import React from 'react';
import { Meldekort } from '@meldekort/common/typer/MeldekortBruker';
import { useSpråk } from '@context/språk/useSpråk';

type Props = {
    brukersMeldekort: Meldekort;
    meldekortUtfylling: Meldekort;
    visValideringsfeil: boolean;
    className?: string;
};

export const DagerUtfyltTeller = React.forwardRef<HTMLDivElement, Props>(
    ({ brukersMeldekort, meldekortUtfylling, visValideringsfeil, className }, ref) => {
        const { getTekstForSpråk } = useSpråk();
        const {
            harForMangeDagerBesvart,
            antallDagerBesvart,
            harIngenDagerBesvart,
            harForFaDagerBesvart,
        } = antallDagerValidering(brukersMeldekort, meldekortUtfylling);
        const { maksAntallDager } = brukersMeldekort;

        return (
            <VStack gap={'space-16'} className={className}>
                <BodyLong weight={'semibold'} aria-live={'polite'}>
                    <Tekst
                        id={'antallDagerRegistrert'}
                        resolverProps={{ antall: antallDagerBesvart, maks: maksAntallDager }}
                    />
                </BodyLong>
                {visValideringsfeil && harForFaDagerBesvart && (
                    <Infokort
                        variant={'advarsel'}
                        header={getTekstForSpråk({ id: 'forFaDagerTittel' })}
                        ref={ref}
                        tabIndex={-1}
                    >
                        <Tekst
                            id={'forFaDagerVarsel'}
                            resolverProps={{ antall: antallDagerBesvart, maks: maksAntallDager }}
                        />
                    </Infokort>
                )}
                {visValideringsfeil && harIngenDagerBesvart && !harForFaDagerBesvart && (
                    <Infokort variant={'advarsel'} ref={ref} tabIndex={-1}>
                        <Tekst id={'ingenDagerFyltUt'} />
                    </Infokort>
                )}
                {harForMangeDagerBesvart && (
                    <Infokort variant={'advarsel'} ref={ref} tabIndex={-1}>
                        <Tekst
                            id={'forMangeDagerBesvart'}
                            resolverProps={{ maks: maksAntallDager }}
                        />
                    </Infokort>
                )}
            </VStack>
        );
    },
);

DagerUtfyltTeller.displayName = 'DagerUtfyltTeller';
