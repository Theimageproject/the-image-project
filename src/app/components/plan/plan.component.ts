import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { steps } from '../../../assets/data/steps';
import { PageMetadata } from '../../services/page-metadata';

@Component({
    selector: 'app-plan',
    templateUrl: './plan.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class PlanComponent implements OnInit {
  @Input() embedded = false;
  readonly steps = steps;

  constructor(private readonly pageMetadata: PageMetadata) {}

  ngOnInit(): void {
    if (this.embedded) return;

    this.pageMetadata.setPage(
      'Our Process | The Image Project',
      'Learn how The Image Project approaches personal image consulting, from your goals and style assessment to a clear plan.',
      'process',
      'Process',
    );
  }
}
