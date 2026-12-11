import { InfoCard } from '@navikt/ds-react';
import {
    CheckmarkCircleIcon,
    ExclamationmarkTriangleIcon,
    InformationSquareIcon,
    XMarkOctagonIcon,
} from '@navikt/aksel-icons';
import { ComponentPropsWithoutRef, forwardRef, PropsWithChildren, ReactNode } from 'react';

type InfocardProps = ComponentPropsWithoutRef<typeof InfoCard>;

export type InfokortVariant = 'feil' | 'advarsel' | 'info' | 'suksess';

type Props = PropsWithChildren<Omit<InfocardProps, 'icon'> & Partial<InfocardProps>> & {
    header?: string;
    variant?: InfokortVariant;
    icon?: ReactNode;
};

// forwardRef er nødvendig fordi prod-bygget bruker preact/compat, som ikke sender ref videre som prop
export const Infokort = forwardRef<HTMLDivElement, Props>(
    (
        { header, variant = 'info', children, icon, className, 'data-color': dataColor, ...rest },
        ref,
    ) => {
        const resolvedIcon = icon ?? Ikoner[variant];
        const resolvedDataColor = dataColor ?? DataColors[variant];

        return header ? (
            <InfoCard className={className} data-color={resolvedDataColor} ref={ref} {...rest}>
                <InfoCard.Header icon={resolvedIcon}>
                    <InfoCard.Title>{header}</InfoCard.Title>
                </InfoCard.Header>
                <InfoCard.Content>{children}</InfoCard.Content>
            </InfoCard>
        ) : (
            <InfoCard className={className} data-color={resolvedDataColor} ref={ref} {...rest}>
                <InfoCard.Message icon={resolvedIcon}>{children}</InfoCard.Message>
            </InfoCard>
        );
    },
);

Infokort.displayName = 'Infokort';

const Ikoner: Record<InfokortVariant, ReactNode> = {
    feil: <XMarkOctagonIcon aria-hidden />,
    advarsel: <ExclamationmarkTriangleIcon aria-hidden />,
    info: <InformationSquareIcon aria-hidden />,
    suksess: <CheckmarkCircleIcon aria-hidden />,
};

const DataColors: Record<InfokortVariant, InfocardProps['data-color']> = {
    feil: 'danger',
    advarsel: 'warning',
    info: 'info',
    suksess: 'success',
};
