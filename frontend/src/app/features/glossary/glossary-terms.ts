import { Type } from '@angular/core';

import { AngularMomentum }     from '../glossary_features/angular-momentum/angular-momentum';
import { AngularVelocity }     from '../glossary_features/angular-velocity/angular-velocity';
import { Cones }               from '../glossary_features/cones/cones';
import { CrossProduct }        from '../glossary_features/cross-product/cross-product';
import { FigureAxis }          from '../glossary_features/figure-axis/figure-axis';
import { InstantaneousAxis }   from '../glossary_features/instantaneous-axis/instantaneous-axis';
import { MomentOfInertia }     from '../glossary_features/moment-of-inertia/moment-of-inertia';
import { NewtonNotation }      from '../glossary_features/newton-notation/newton-notation';
import { Nutation }            from '../glossary_features/nutation/nutation';
import { ParallelAxis }        from '../glossary_features/parallel-axis/parallel-axis';
import { PhysicalPendulum }    from '../glossary_features/physical-pendulum/physical-pendulum';
import { Precession }          from '../glossary_features/precession/precession';
import { Torque }              from '../glossary_features/torque/torque';



// One entry per glossary term: the overlay's list and term view, the term routes (/glossary/<slug>) and the
// links in the content (data-glossary="<slug>") all read this list. A new term goes here and nowhere else.
export interface GlossaryTerm {
    slug: string;
    title: string;
    definition: string;     // the short text on the list's card
    component: Type<unknown>;
}



// in the list's order (alphabetical by title)
export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
    {
        slug: 'angular-momentum',
        title: 'Drehimpuls',
        definition: 'Der Drehimpuls L ist das Gegenstück zum Impuls bei Drehbewegungen. Er ist ein Vektor, dessen Richtung die Drehachse angibt. Für einen um eine Symmetrieachse rotierenden starren Körper gilt L = I·ω. Ohne äußeres Drehmoment D bleibt er nach Betrag und Richtung erhalten.',
        component: AngularMomentum,
    },
    {
        slug: 'torque',
        title: 'Drehmoment',
        definition: 'Das Drehmoment D beschreibt die Drehwirkung einer Kraft auf einen Körper: D = r × F. Es spielt bei Drehbewegungen die Rolle der Kraft und ändert den Drehimpuls L in seine eigene Richtung: dL/dt = D.',
        component: Torque,
    },
    {
        slug: 'figure-axis',
        title: 'Figurenachse',
        definition: 'Die Figurenachse ist die Symmetrieachse eines rotationssymmetrischen Kreisels – im Versuch die Achse, auf der das Rad sitzt. Sie ist fest mit dem Kreisel verbunden.',
        component: FigureAxis,
    },
    {
        slug: 'cross-product',
        title: 'Kreuzprodukt und Rechte-Hand-Regel',
        definition: 'Das Kreuzprodukt a × b zweier Vektoren steht senkrecht auf beiden; sein Betrag ist a·b·sin α. Die Richtung folgt aus der Rechte-Hand-Regel. Drehmoment D, Drehimpuls L und Bahngeschwindigkeit v sind Kreuzprodukte.',
        component: CrossProduct,
    },
    {
        slug: 'instantaneous-axis',
        title: 'Momentane Drehachse',
        definition: 'Die momentane Drehachse ist die Richtung der Winkelgeschwindigkeit ω in einem bestimmten Augenblick. Die Punkte des Körpers auf ihr sind in diesem Augenblick in Ruhe.',
        component: InstantaneousAxis,
    },
    {
        slug: 'newton-notation',
        title: 'Newtonsche Notation',
        definition: 'Die Newtonsche Notation kennzeichnet Ableitungen einer Größe nach der Zeit durch Punkte über dem Formelzeichen. Ein Punkt steht für die erste Zeitableitung und zwei Punkte stehen für die zweite Zeitableitung.',
        component: NewtonNotation,
    },
    {
        slug: 'nutation',
        title: 'Nutation',
        definition: 'Nutation ist eine Bewegung der Figurenachse eines Kreisels um die Richtung seines Drehimpulses L. Beim kräftefreien Kreisel läuft die Figurenachse auf dem Nutationskegel um die raumfeste Drehimpulsachse.',
        component: Nutation,
    },
    {
        slug: 'cones',
        title: 'Nutations-, Rastpol- und Gangpolkegel',
        definition: 'Die Bewegung des kräftefreien Kreisels lässt sich mit drei Kegeln beschreiben: Nutationskegel (Figurenachse um L), Rastpolkegel (ω um L, raumfest) und Gangpolkegel (ω um die Figurenachse, körperfest).',
        component: Cones,
    },
    {
        slug: 'physical-pendulum',
        title: 'Physikalisches Pendel',
        definition: 'Ein physikalisches Pendel ist ein starrer Körper, der um eine Achse außerhalb seines Schwerpunkts schwingt. Für kleine Auslenkungen gilt T = 2π·√(I/(m·g·d)).',
        component: PhysicalPendulum,
    },
    {
        slug: 'precession',
        title: 'Präzession',
        definition: 'Präzession ist die Drehung der Drehimpulsachse eines Kreisels unter einem Drehmoment D senkrecht zu seinem Drehimpuls L. Statt zu kippen, weicht der Kreisel seitlich aus; die Präzessionsgeschwindigkeit ist ω_P = D/(L sin θ).',
        component: Precession,
    },
    {
        slug: 'parallel-axis',
        title: 'Steinerscher Satz',
        definition: 'Der Steinersche Satz I = I_S + m·a² verknüpft das Trägheitsmoment bezüglich einer Achse mit dem bezüglich einer dazu parallelen Achse durch den Schwerpunkt (Abstand a).',
        component: ParallelAxis,
    },
    {
        slug: 'moment-of-inertia',
        title: 'Trägheitsmoment',
        definition: 'Das Trägheitsmoment I ist ein Maß für den Widerstand, den ein Körper der Änderung seiner Winkelgeschwindigkeit ω entgegensetzt. Es spielt damit bei einer Drehbewegung die gleiche Rolle wie die (träge) Masse im Verhältnis von Kraft und Beschleunigung (Translationsbewegung).',
        component: MomentOfInertia,
    },
    {
        slug: 'angular-velocity',
        title: 'Winkelgeschwindigkeit',
        definition: 'Die Winkelgeschwindigkeit ω beschreibt, wie schnell und um welche Achse sich ein Körper dreht. Ihr Betrag ist der überstrichene Winkel pro Zeit (ω = 2π/T), ihre Richtung liegt auf der Drehachse (Rechte-Hand-Regel).',
        component: AngularVelocity,
    },
];


export function glossaryTerm(slug: string): GlossaryTerm | undefined {
    return GLOSSARY_TERMS.find(t => t.slug === slug);
}
