import React from 'react';
import { SiteRouteName, SiteRoutePath, siteRoutePaths } from '@meldekort/common/siteRoutePaths';
import { Forside } from '@components/forside/Forside';
import { InnsendteMeldekort } from '@components/innsendte/InnsendteMeldekort';
import { Steg1_Utfylling } from '@components/fyll-ut/steg-1-utfylling/Steg1_Utfylling';
import { Steg2_Oppsummering } from '@components/fyll-ut/steg-2-oppsummering/Steg2_Oppsummering';
import { Steg3_Kvittering } from '@components/fyll-ut/steg-3-kvittering/Steg3_Kvittering';
import { KorrigerMeldekortSendInn } from '@components/korrigerMeldekort/send-inn/KorrigerMeldekortSendInn';
import KorrigerMeldekortKvittering from '@components/korrigerMeldekort/KorrigerMeldekortKvittering';
import InnsendteMeldekortForKjede from '@components/innsendteMeldekortForKjede/InnsendteMeldekortForKjede';
import KorrigerMeldekortUtfylling from '@components/korrigerMeldekort/KorrigerMeldekortUtfylling';
import KorrigeringAvMeldekortRouteWrapper from '@components/korrigerMeldekort/KorrigeringAvMeldekortRouteWrapper';

export type SiteRouteConfig<Props = any> = {
    path: SiteRoutePath;
    Component: React.FunctionComponent<Props>;
};

export const siteRouteConfigs = {
    forside: {
        path: siteRoutePaths.forside,
        Component: Forside,
    },
    innsendte: {
        path: siteRoutePaths.innsendte,
        Component: InnsendteMeldekort,
    },
    meldekortForKjede: {
        path: siteRoutePaths.meldekortForKjede,
        Component: InnsendteMeldekortForKjede,
    },
    utfylling: {
        path: siteRoutePaths.utfylling,
        Component: Steg1_Utfylling,
    },
    sendInn: {
        path: siteRoutePaths.sendInn,
        Component: Steg2_Oppsummering,
    },
    kvittering: {
        path: siteRoutePaths.kvittering,
        Component: Steg3_Kvittering,
    },
    korrigeringMeldekort: {
        path: siteRoutePaths.korrigeringMeldekort,
        Component: KorrigeringAvMeldekortRouteWrapper,
    },
    korrigerMeldekortUtfylling: {
        path: siteRoutePaths.korrigerMeldekortUtfylling,
        Component: KorrigerMeldekortUtfylling,
    },
    korrigerMeldekortOppsummering: {
        path: siteRoutePaths.korrigerMeldekortOppsummering,
        Component: KorrigerMeldekortSendInn,
    },
    korrigerMeldekortKvittering: {
        path: siteRoutePaths.korrigerMeldekortKvittering,
        Component: KorrigerMeldekortKvittering,
    },
} as const satisfies Record<SiteRouteName, SiteRouteConfig>;
