import { Injectable } from '@angular/core';
import { ResultsTracking } from './results-tracking';
import { TestTracking } from './test-tracking';
import { Analytics } from './analytics';
import { Mark, Marks } from './marks';



export interface SummaryPageVisit {
    page: string;
    label: string;
    durationSeconds: number;
}

export interface SummaryQuestion {
    moduleId: string;
    moduleLabel: string;
    questionId: string;
    questionText: string;
    selectedAnswerTexts: string[];
    correctAnswerTexts: string[];
    isCorrect: boolean;
    attemptCount: number;
}

export interface SummaryTestQuestion {
    questionId: string;
    questionInstruction: string;
    questionText: string;
    userAnswerTexts: string[];
    correctAnswerTexts: string[];
    isCorrect: boolean;
    pointsAwarded: number;
    maxPoints: number;
}

export interface SummaryTestResult {
    testId: string;
    testLabel: string;
    pointsEarned: number;
    maxPoints: number;
    percentageScore: number;
    questions: SummaryTestQuestion[];
}

// the student's marks of one (sub-)page, in the order of the text
export interface SummaryMarkGroup {
    label: string;
    marks: Mark[];
}

export interface SummaryData {
    sessionId: string;
    generatedAt: string;
    pageVisits: SummaryPageVisit[];
    learningQuestions: SummaryQuestion[];
    tests: SummaryTestResult[];
    marks: SummaryMarkGroup[];
}



@Injectable({
    providedIn: 'root'
})
export class SummaryService {
    private readonly MODULE_LABELS: Record<string, string> = {
        'p1-setup-module':                      '[1] Einstieg: Versuchsaufbau',
        'p2-rotation-module':                   '[2] Grundlagen der Rotation',
        'p3-pendulum-module':                   '[2] Grundlagen der Rotation: Trägheitsmoment',
        'p4-gyroscope-module':                  '[3] Der Kreisel',
        'p5-precession-module':                 '[3] Der Kreisel: Präzession',
        'p6-nutation-module':                   '[3] Der Kreisel: Nutation',
        'p7-measurement-module':                'Messstrategie und Fehlerquellen',
        'p8-deepening-module':                  'Vertiefung',
    };

    private readonly TEST_LABELS: Record<string, string> = {
    };

    private readonly PAGE_TOTALS: Record<string, number> = {
        '/learning/p1-setup':                   3,
        '/learning/p2-rotation':                5,
        '/learning/p3-pendulum':                5,
        '/learning/p4-gyroscope':               3,
        '/learning/p5-precession':              3,
        '/learning/p6-nutation':                3,
        '/learning/p7-measurement':             4,
        '/learning/p8-deepening':               3,
    };

    // the Trägheitsmoment route holds pages 4 and 5 of Grundlagen der Rotation
    private readonly PAGE_OFFSETS: Record<string, number> = {
        '/learning/p3-pendulum':                3,
    };

    private readonly PAGE_LABELS: Record<string, string> = {
        '/':                                                            'Startseite: Kreiselpräzession',
        '/learning/p1-setup':                                           '[1] Einstieg: Versuchsaufbau',
        '/learning/p2-rotation':                                        '[2] Grundlagen der Rotation',
        '/learning/p3-pendulum':                                        '[2] Grundlagen der Rotation',
        '/learning/p4-gyroscope':                                       '[3] Der Kreisel',
        '/learning/p5-precession':                                      '[3] Der Kreisel: Präzession',
        '/learning/p6-nutation':                                        '[3] Der Kreisel: Nutation',
        '/learning/p7-measurement':                                     'Messstrategie und Fehlerquellen',
        '/learning/p8-deepening':                                       'Vertiefung',

        '/target/tar-precession':                                       '[Tar] Abschluss Kreiselpräzession',
    };

    constructor(
        private resultsTracking: ResultsTracking,
        private testTracking: TestTracking,
        private analytics: Analytics,
        private marksService: Marks,
    ) {}


    // '[3] Der Kreisel: Präzession (2/3)'; the page number as the nav counts it
    pageLabel(route: string, page: string | null): string {
        const pageNum = page ?? (this.PAGE_TOTALS[route] !== undefined ? '1' : null);
        const baseLabel = this.PAGE_LABELS[route] ?? route;
        const total = pageNum ? (this.PAGE_TOTALS[route] ?? null) : null;
        const shownPage = Number(pageNum) + (this.PAGE_OFFSETS[route] ?? 0);
        return pageNum && total ? `${baseLabel} (${shownPage}/${total})` : baseLabel;
    }


    // The marks by page, in the module's order (PAGE_LABELS), and on a page in the order of the text.
    markGroups(marks: Mark[] = this.marksService.list()): SummaryMarkGroup[] {
        const routes = Object.keys(this.PAGE_LABELS);
        const order = (m: Mark) => {
            const r = routes.indexOf(m.route);
            const shownPage = Number(m.page ?? '1') + (this.PAGE_OFFSETS[m.route] ?? 0);
            return [r < 0 ? routes.length : r, shownPage, m.anchor.pos];
        };
        const sorted = [...marks].sort((a, b) => {
            const oa = order(a), ob = order(b);
            return oa[0] - ob[0] || oa[1] - ob[1] || oa[2] - ob[2] || a.route.localeCompare(b.route);
        });
        const groups: SummaryMarkGroup[] = [];
        for (const mark of sorted) {
            const label = this.pageLabel(mark.route, mark.page);
            const last = groups[groups.length - 1];
            if (last?.label === label) last.marks.push(mark);
            else groups.push({ label, marks: [mark] });
        }
        return groups;
    }

    getSummaryData(): SummaryData {
        const sessionData = this.analytics.getSessionData();

        const pageVisits: SummaryPageVisit[] = sessionData.visits
            .filter(v => v.duration_s !== undefined && v.duration_s > 2 && !v.page.startsWith('/target/'))
            .map(v => {
                const qIdx = v.page.indexOf('?');
                const basePath = qIdx >= 0 ? v.page.slice(0, qIdx) : v.page;
                const params = qIdx >= 0 ? new URLSearchParams(v.page.slice(qIdx + 1)) : null;
                const label = this.pageLabel(basePath, params?.get('page') ?? null);
                return { page: v.page, label, durationSeconds: Math.round(v.duration_s!) };
            });

        const learningQuestions: SummaryQuestion[] = [];
        for (const module of this.resultsTracking.getSessionResults()) {
            const moduleLabel = this.MODULE_LABELS[module.moduleId] ?? module.moduleId;
            for (const q of module.results) {
                learningQuestions.push({
                    moduleId:            module.moduleId,
                    moduleLabel,
                    questionId:          q.questionId,
                    questionText:        q.questionText ?? q.questionId,
                    selectedAnswerTexts: q.selectedAnswerTexts ?? q.selectedAnswers,
                    correctAnswerTexts:  q.correctAnswerTexts ?? q.correctAnswers,
                    isCorrect:           q.isCorrect,
                    attemptCount:        q.attemptCount,
                });
            }
        }

        const tests: SummaryTestResult[] = this.testTracking.getSessionTests().map(t => ({
            testId:          t.testId,
            testLabel:       this.TEST_LABELS[t.testId] ?? t.testId,
            pointsEarned:    t.pointsEarned,
            maxPoints:       t.maxPoints,
            percentageScore: t.percentageScore ?? (t.maxPoints > 0 ? (t.pointsEarned / t.maxPoints) * 100 : 0),
            questions:       t.results.map(r => ({
                questionId:          r.questionId,
                questionInstruction: r.questionInstruction ?? r.questionId,
                questionText:        r.questionText ?? r.questionInstruction ?? r.questionId,
                userAnswerTexts:     r.userAnswerTexts ?? [],
                correctAnswerTexts:  r.correctAnswerTexts ?? [],
                isCorrect:           r.isCorrect,
                pointsAwarded:       r.pointsAwarded,
                maxPoints:           r.maxPoints,
            })),
        }));

        return {
            sessionId:         sessionData.sessionId,
            generatedAt:       new Date().toISOString(),
            pageVisits,
            learningQuestions,
            tests,
            marks:             this.markGroups(),
        };
    }
}
