import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { testimonials } from '../../../assets/data/testimonials';
import { PageMetadata } from '../../services/page-metadata';
import { createB2BEnquiryMailto } from '../../services/clarity-call-email';
import { B2BStoryImage, B2BStoryImagesService } from '../../services/b2b-story-images.service';

@Component({
    selector: 'app-testimonials',
    templateUrl: './testimonials.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class TestimonialsComponent implements OnInit {
  readonly testimonials = testimonials;
  readonly brandPartnerMailTo = createB2BEnquiryMailto('brand-partnership');
  activeStoriesView: 'testimonials' | 'brand-partners' = 'testimonials';
  storiesSlideDirection: 'from-left' | 'from-right' | null = null;
  brandStoryImages: B2BStoryImage[] = [];
  isLoadingBrandStories = false;
  brandStoriesError = '';

  constructor(
    private readonly pageMetadata: PageMetadata,
    private readonly brandStoryImagesService: B2BStoryImagesService,
  ) {}

  async setStoriesView(view: 'testimonials' | 'brand-partners'): Promise<void> {
    if (view === this.activeStoriesView) return;

    this.storiesSlideDirection = view === 'brand-partners' ? 'from-right' : 'from-left';
    this.activeStoriesView = view;

    if (view !== 'brand-partners') return;

    await this.loadBrandStories();
  }

  async retryBrandStories(): Promise<void> {
    await this.loadBrandStories();
  }

  private async loadBrandStories(): Promise<void> {
    this.brandStoriesError = '';
    this.isLoadingBrandStories = true;
    try {
      this.brandStoryImages = await this.brandStoryImagesService.loadImages();
    } catch (error) {
      console.error('Could not load B2B story images from Drive.', error);
      this.brandStoriesError = 'The B2B stories could not be loaded. Please try again.';
    } finally {
      this.isLoadingBrandStories = false;
    }
  }

  ngOnInit(): void {
    this.pageMetadata.setPage(
      'Client Stories | The Image Project',
      'Read client stories about personal image consulting, colour analysis, styling and wardrobe support.',
      'stories',
      'Stories',
    );
  }
}
