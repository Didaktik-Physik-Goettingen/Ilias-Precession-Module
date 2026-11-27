import { Injectable } from '@angular/core';



// Glossary and marks ("study aids", shared/side-dock) are closed while a test is running: the learning pages
// hold the answers, so the nav is locked then too. This module has no tests, so they are always open.
// The Pohl module has its own version of this file; the side dock is the same in both.
@Injectable({
    providedIn: 'root'
})
export class StudyAidsLock {
    isLocked(): boolean {
        return false;
    }
}
