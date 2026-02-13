import React from 'react';
export type CardElevation = 'none' | 'sm' | 'base' | 'md' | 'lg' | 'xl';
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    elevation?: CardElevation;
    padding?: 'none' | 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}
declare const Card: React.ForwardRefExoticComponent<CardProps & React.RefAttributes<HTMLDivElement>>;
export default Card;
//# sourceMappingURL=Card.d.ts.map