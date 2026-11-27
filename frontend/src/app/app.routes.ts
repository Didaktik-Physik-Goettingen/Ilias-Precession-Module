import { Component } from '@angular/core';
import { CanActivateFn, Routes } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';

import { Home } from './features/home/home';
import { GLOSSARY_TERMS } from './features/glossary/glossary-terms';

// learning features
import { P1Setup } from './features/learning_features/p1-setup/p1-setup';
import { P2Rotation } from './features/learning_features/p2-rotation/p2-rotation';
import { P3Pendulum } from './features/learning_features/p3-pendulum/p3-pendulum';
import { P4Gyroscope } from './features/learning_features/p4-gyroscope/p4-gyroscope';
import { P5Precession } from './features/learning_features/p5-precession/p5-precession';
import { P6Nutation } from './features/learning_features/p6-nutation/p6-nutation';
import { P7Measurement } from './features/learning_features/p7-measurement/p7-measurement';
import { P8Deepening } from './features/learning_features/p8-deepening/p8-deepening';

// target features
import { TarPrecession } from './features/target_features/tar-precession/tar-precession';



export const routes: Routes = [
    { path: '', component: Home, title: 'Kreiselpräzession' },

    // glossary terms, for direct links; students open them in the overlay (shared/glossary-overlay)
    ...GLOSSARY_TERMS.map(t => ({ path: 'glossary/' + t.slug, component: t.component, title: t.title })),

    // learning pages
    { path: 'learning/p1-setup',           component: P1Setup,             title: 'Einstieg: Versuchsaufbau' },
    { path: 'learning/p2-rotation',        component: P2Rotation,          title: 'Grundlagen der Rotation' },
    { path: 'learning/p3-pendulum',        component: P3Pendulum,          title: 'Trägheitsmoment: physikalisches Pendel' },
    { path: 'learning/p4-gyroscope',       component: P4Gyroscope,         title: 'Der Kreisel' },
    { path: 'learning/p5-precession',      component: P5Precession,        title: 'Präzession' },
    { path: 'learning/p6-nutation',        component: P6Nutation,          title: 'Nutation' },
    { path: 'learning/p7-measurement',     component: P7Measurement,       title: 'Messstrategie und Fehlerquellen' },
    { path: 'learning/p8-deepening',       component: P8Deepening,         title: 'Vertiefung' },

    // target pages
    { path: 'target/tar-precession', component: TarPrecession, title: 'Abschluss: Kreiselpräzession' },
];
