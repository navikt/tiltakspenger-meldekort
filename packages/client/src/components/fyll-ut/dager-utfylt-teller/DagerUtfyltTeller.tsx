import { BodyLong, VStack } from '@navikt/ds-react';
import { Infokort } from '@components/infokort/Infokort';
import { Tekst } from '@components/tekst/Tekst';
import { antallDagerValidering } from '@utils/utfyllingValidering';
import React from 'react';
import { Meldekort } from '@meldekort/common/typer/MeldekortBruker';

type Props = {
    brukersMeldekort: Meldekort;
    meldekortUtfylling: Meldekort;
    visValideringsfeil: boolean;
    className?: string;
};

export const DagerUtfyltTeller = React.forwardRef<HTMLDivElement, Props>(
    ({ brukersMeldekort, meldekortUtfylling, visValideringsfeil, className }, ref) => {
        const { harForMangeDagerBesvart, antallDagerBesvart, harIngenDagerBesvart } =
            antallDagerValidering(brukersMeldekort, meldekortUtfylling);
        const { maksAntallDager } = brukersMeldekort;

        return (
            <VStack gap={'space-16'} className={className}>
                <BodyLong weight={'semibold'} aria-live={'polite'}>
                    <Tekst
                        id={'antallDagerRegistrert'}
                        resolverProps={{ antall: antallDagerBesvart, maks: maksAntallDager }}
                    />
                </BodyLong>
                {visValideringsfeil && harIngenDagerBesvart && (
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
