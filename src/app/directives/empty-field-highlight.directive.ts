import { Directive, HostBinding, OnDestroy } from '@angular/core';
import { NgControl } from '@angular/forms';
import { Subscription } from 'rxjs';

@Directive({
    selector: '[appEmptyFieldHighlight]'
})
export class EmptyFieldHighlightDirective implements OnDestroy {
    @HostBinding('style.border') border: string | null = null;
    @HostBinding('style.backgroundColor') backgroundColor: string | null = null;

    private statusSub: Subscription | null = null;

    constructor(private ngControl: NgControl) {
        this.statusSub = this.ngControl.statusChanges?.subscribe(() => this.updateStyles()) ?? null;
        setTimeout(() => this.updateStyles(), 0);
    }

    private updateStyles(): void {
        const control = this.ngControl.control;
        if (control && control.invalid && (control.touched || control.dirty)) {
            this.border = '1px solid #d32f2f';
            this.backgroundColor = '#ffebee';
        } else {
            this.border = null;
            this.backgroundColor = null;
        }
    }

    ngOnDestroy(): void {
        this.statusSub?.unsubscribe();
    }
}
