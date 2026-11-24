import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Router } from '@angular/router';
import { vi } from 'vitest';
import { P3Pendulum } from './p3-pendulum';
import { EffortRating } from '../../../core/services/effort-rating';
import { STORAGE_PREFIX } from '../../../core/services/storage-prefix';

describe('P3Pendulum', () => {
  let component: P3Pendulum;
  let fixture: ComponentFixture<P3Pendulum>;

  beforeEach(async () => {
    localStorage.clear();
    localStorage.setItem(STORAGE_PREFIX + 'framework_session_id', 'student-a');
    await TestBed.configureTestingModule({
      imports: [P3Pendulum]
    })
    .compileComponents();

    fixture = TestBed.createComponent(P3Pendulum);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('asks for the mental effort of Grundlagen on its last "Weiter", then goes on', () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const effort = TestBed.inject(EffortRating);
    component.currentView = 'pendulum2';
    component.goForward();
    expect(effort.pending()?.unitId).toBe('p3-pendulum');
    expect(navigate).not.toHaveBeenCalledWith(['/learning/p4-gyroscope']);

    effort.submit(null);
    expect(navigate).toHaveBeenCalledWith(['/learning/p4-gyroscope']);
  });
});
