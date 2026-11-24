import { Component, OnInit, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, HostListener } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { MultipleChoice } from '../../../shared/evaluation/multiple-choice/multiple-choice';
import { SingleChoice } from '../../../shared/evaluation/single-choice/single-choice';
import { SimEmbed } from '../../../shared/sim-embed/sim-embed';
import { ResultsTracking } from '../../../core/services/results-tracking';
import { GlossaryOverlay } from '../../../shared/glossary-overlay/glossary-overlay.service';
import { DevModeService } from '../../../core/services/dev-mode';
import { EffortRating } from '../../../core/services/effort-rating';
import { SimGateService } from '../../../core/services/sim-gate';
import * as p1Questions from './p1-setup-questions';
import * as p1Content from './p1-setup-content';



@Component({
	selector: 'app-p1-setup',
	imports: [CommonModule, RouterLink, MultipleChoice, SingleChoice, SimEmbed],
	templateUrl: './p1-setup.html',
	styleUrl: './p1-setup.css',
})
export class P1Setup implements OnInit, AfterViewInit, OnDestroy {
    constructor(
		private sanitizer: DomSanitizer,
        @Inject(PLATFORM_ID) private platformId: Object,
        private route: ActivatedRoute,
        private router: Router,
		private trackingService: ResultsTracking,
        public glossaryOverlay: GlossaryOverlay,
        public devMode: DevModeService,
        public simGate: SimGateService,
        private effortRating: EffortRating
    ) {}

    private mathJaxTimeout: ReturnType<typeof setTimeout> | null = null;
    private pageSub: Subscription | null = null;

    @HostListener('click', ['$event'])
    onGlossaryLink(event: MouseEvent) {
        const routeLink = (event.target as HTMLElement)
            ?.closest('a[data-route]') as HTMLAnchorElement | null;
        if (routeLink) {
            event.preventDefault();
            const rawQuery = routeLink.getAttribute('data-query');
            const queryParams = rawQuery
                ? Object.fromEntries(new URLSearchParams(rawQuery))
                : undefined;
            this.router.navigate([routeLink.getAttribute('data-route')!], { queryParams });
            return;
        }

        const link = (event.target as HTMLElement)
            ?.closest('a[data-glossary]') as HTMLAnchorElement | null;
        if (!link) return;

        const term = link.getAttribute('data-glossary')!;
        this.glossaryOverlay.open(term);
    }


	// +++ QA data +++
    question1 = p1Questions.question1;
    question2 = p1Questions.question2;
    question3 = p1Questions.question3;
    question4 = p1Questions.question4;


	// track completion
	isCorrect1 = false;
	isCorrect2 = false;
	isCorrect3 = false;
	isCorrect4 = false;


	// actions upon aswering questions
    onQuestion1Answered(isCorrect: boolean) {
		this.isCorrect1 = isCorrect;
    }
    onQuestion2Answered(isCorrect: boolean) {
		this.isCorrect2 = isCorrect;
    }
    onQuestion3Answered(isCorrect: boolean) {
		this.isCorrect3 = isCorrect;
    }
    onQuestion4Answered(isCorrect: boolean) {
		this.isCorrect4 = isCorrect;
    }



	// +++ TeX rendering +++
	setupText1a!: SafeHtml;
	setupText1b!: SafeHtml;
	setupText1c!: SafeHtml;

	setupText2a!: SafeHtml;
	setupText2b!: SafeHtml;
	setupText2c!: SafeHtml;
	setupText2d!: SafeHtml;

	setupText3a!: SafeHtml;
	setupText3b!: SafeHtml;
	setupText3c!: SafeHtml;
	setupText3d!: SafeHtml;
	setupText3e!: SafeHtml;


    ngOnInit() {
        // subscribe to page param so nav-bar jumps update the view reactively
        this.pageSub = this.route.queryParams.subscribe(params => {
            const page = params['page'];
            if (page && ['1','2','3'].includes(page)) {
                this.currentView = `setup${page}`;
                this.renderMath();
            }
        });

        // start tracking this module
        this.trackingService.startModule('p1-setup-module');

        // restore completion states from previous session
        this.restoreCompletionState();

		// sanitized strings to enable LaTeX rendering
        this.setupText1a = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText1a);
        this.setupText1b = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText1b);
        this.setupText1c = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText1c);

        this.setupText2a = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText2a);
        this.setupText2b = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText2b);
        this.setupText2c = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText2c);
        this.setupText2d = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText2d);

        this.setupText3a = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText3a);
        this.setupText3b = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText3b);
        this.setupText3c = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText3c);
        this.setupText3d = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText3d);
        this.setupText3e = this.sanitizer.bypassSecurityTrustHtml(p1Content.setupText3e);
    }


    ngAfterViewInit() {
        this.renderMath();
    }


    ngOnDestroy() {
        this.pageSub?.unsubscribe();
        if (this.mathJaxTimeout !== null) clearTimeout(this.mathJaxTimeout);
        this.trackingService.endModule();
    }


    private restoreCompletionState() {
        // check if questions were already answered correctly
        this.isCorrect1 = this.trackingService.isQuestionCompleted(this.question1.questionId);
        this.isCorrect2 = this.trackingService.isQuestionCompleted(this.question2.questionId);
        this.isCorrect3 = this.trackingService.isQuestionCompleted(this.question3.questionId);
        this.isCorrect4 = this.trackingService.isQuestionCompleted(this.question4.questionId);
    }


    // trigger MathJax rendering
	renderMath() {
		if (isPlatformBrowser(this.platformId)) {
			if (this.mathJaxTimeout !== null) clearTimeout(this.mathJaxTimeout);
			this.mathJaxTimeout = setTimeout(() => {
				this.mathJaxTimeout = null;
				if (window.MathJax) {
					window.MathJax.typesetPromise();
				}
			}, 100);
		}
	}


// +++ in-page navigation +++

    private updateUrl() {
        const page = this.currentView.replace('setup', '');
        this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { page },
            queryParamsHandling: 'merge',
            replaceUrl: true
        });
    }

    // navigation helpers
	currentView: string = 'setup1';

    get isFirstPage(): boolean {
        return this.currentView === 'setup1';
    }
    get isLastPage(): boolean {
        return this.currentView === 'setup3';
    }



    // going back shows the previous subpage
    goBack() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (this.currentView === 'setup2') {
            this.currentView = 'setup1';
        } else if (this.currentView === 'setup3') {
            this.currentView = 'setup2';
        }
        this.updateUrl();
        this.renderMath();
    }


    // go forward shows next subpage / page
    goForward() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (this.currentView === 'setup1') {
            this.currentView = 'setup2';
        } else if (this.currentView === 'setup2') {
            this.currentView = 'setup3';
        } else if (this.currentView === 'setup3') {
            this.effortRating.rateThen('p1-setup', () => {
                this.router.navigate(['/learning/p2-rotation']);
            });
            return;
        }
        this.updateUrl();
        this.renderMath();
    }
}
