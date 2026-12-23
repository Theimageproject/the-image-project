import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { services } from '../../../assets/data/services';
import { PageMetadata } from '../../services/page-metadata';

@Component({
    selector: 'app-services',
    templateUrl: './services.component.html',
    styleUrls: ['./services.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ServicesComponent implements OnInit {
  readonly services = services;

  constructor(private readonly pageMetadata: PageMetadata) {}

  ngOnInit(): void {
    this.pageMetadata.setPage(
      'Services | The Image Project',
      'Explore personal colour analysis, body and face shape consultations, styling and corporate workshops from The Image Project.',
      'services',
      'Services',
    );
  }
}
