import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { testimonials } from '../../../assets/data/testimonials';
import { PageMetadata } from '../../services/page-metadata';

@Component({
    selector: 'app-testimonials',
    templateUrl: './testimonials.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TestimonialsComponent implements OnInit {
  readonly testimonials = testimonials;

  constructor(private readonly pageMetadata: PageMetadata) {}

  ngOnInit(): void {
    this.pageMetadata.setPage(
      'Client Stories | The Image Project',
      'Read client stories about personal image consulting, colour analysis, styling and wardrobe support.',
      'stories',
      'Stories',
    );
  }
}
