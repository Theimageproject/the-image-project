import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { PageMetadata } from '../../services/page-metadata';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class HomeComponent implements OnInit {
  constructor(private readonly pageMetadata: PageMetadata) {}

  ngOnInit(): void {
    this.pageMetadata.setPage(
      'The Image Project | Image Consulting & Korean Colour Analysis',
      'Korean personal colour analysis, body and face shape assessment and personal styling with image consultant Dr. Meghana Muralidharan.',
      '',
      'The Image Project',
    );
  }
}
