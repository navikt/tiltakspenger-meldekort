import { Button, Dialog } from '@navikt/ds-react';
import { RadioCard, RadioCardGroup } from '@navikt/ds-react/PREVIEW';
import { FormEvent, useEffect, useId, useState } from 'react';
import { Tekst } from '@components/tekst/Tekst';
import { formatterDato } from '@utils/datetime';
import { useMeldekortUtfylling } from '@context/meldekort-utfylling/useMeldekortUtfylling';
import { MeldekortDagStatus } from '@meldekort/common/typer/MeldekortBruker';
import { useSpråk } from '@context/språk/useSpråk';
import { utfyllingValg } from './utfyllingValg';
import { UtfyllingValgLesMer } from './UtfyllingValgLesMer';

import style from './UtfyllingModal.module.css';

export const UtfyllingModal = () => {
    const { valgtMeldekortDag, setValgtMeldekortDag, lagreMeldekortDag } = useMeldekortUtfylling();
    const { valgtSpråk, getTekstForSpråk } = useSpråk();

    const [valgtStatus, setValgtStatus] = useState<MeldekortDagStatus | null>(null);
    const [visFeil, setVisFeil] = useState(false);
    const skjemaId = useId();

    useEffect(() => {
        if (!valgtMeldekortDag) return;

        // Det er trygt å oppdatere state her fordi effekten kun trigges når valgtMeldekortDag endres, ikke for hver render
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setValgtStatus(
            valgtMeldekortDag.status === MeldekortDagStatus.IKKE_BESVART
                ? null
                : valgtMeldekortDag.status,
        );
        setVisFeil(false);
    }, [valgtMeldekortDag]);

    const lukk = () => {
        setValgtMeldekortDag(null);
    };

    const lagreOgLukk = (status: MeldekortDagStatus) => {
        if (valgtMeldekortDag) {
            lagreMeldekortDag({ ...valgtMeldekortDag, status });
        }
        lukk();
    };

    const lagre = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!valgtStatus) {
            setVisFeil(true);
            return;
        }
        lagreOgLukk(valgtStatus);
    };

    const harRegistrertStatus =
        !!valgtMeldekortDag && valgtMeldekortDag.status !== MeldekortDagStatus.IKKE_BESVART;

    return (
        <Dialog
            open={!!valgtMeldekortDag}
            onOpenChange={(open) => {
                if (!open) lukk();
            }}
        >
            <Dialog.Popup width={'medium'}>
                <Dialog.Header>
                    <Dialog.Title>
                        <Tekst id={'utfyllingModalTittel'} />
                    </Dialog.Title>
                </Dialog.Header>
                <Dialog.Body>
                    <form id={skjemaId} onSubmit={lagre}>
                        <RadioCardGroup
                            value={valgtStatus ?? ''}
                            legend={
                                valgtMeldekortDag
                                    ? formatterDato({
                                          dato: valgtMeldekortDag.dag,
                                          medUkeDag: true,
                                          medStorForbokstav: true,
                                          locale: valgtSpråk,
                                      })
                                    : ''
                            }
                            error={visFeil && getTekstForSpråk({ id: 'utfyllingModalIkkeValgt' })}
                            onChange={(value: MeldekortDagStatus) => {
                                setValgtStatus(value);
                                setVisFeil(false);
                            }}
                        >
                            {utfyllingValg.map((valg) => (
                                <div key={valg.status} className={style.valg}>
                                    <RadioCard
                                        value={valg.status}
                                        description={
                                            valg.beskrivelseId &&
                                            getTekstForSpråk({ id: valg.beskrivelseId })
                                        }
                                    >
                                        {getTekstForSpråk({ id: valg.tekstId })}
                                    </RadioCard>
                                    <UtfyllingValgLesMer valg={valg} />
                                </div>
                            ))}
                        </RadioCardGroup>
                    </form>
                </Dialog.Body>
                <Dialog.Footer>
                    {harRegistrertStatus && (
                        <Button
                            type={'button'}
                            variant={'tertiary'}
                            onClick={() => lagreOgLukk(MeldekortDagStatus.IKKE_BESVART)}
                            className={style.nullstill}
                        >
                            <Tekst id={'nullstill'} />
                        </Button>
                    )}
                    <Button type={'button'} variant={'secondary'} onClick={lukk}>
                        <Tekst id={'avbryt'} />
                    </Button>
                    <Button type={'submit'} form={skjemaId} variant={'primary'}>
                        <Tekst id={'lagre'} />
                    </Button>
                </Dialog.Footer>
            </Dialog.Popup>
        </Dialog>
    );
};
