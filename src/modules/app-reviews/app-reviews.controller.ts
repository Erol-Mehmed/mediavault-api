import { Controller } from '@nestjs/common';
import { AppReviewsService } from './app-reviews.service';

@Controller('app-reviews')
export class AppReviewsController {
  constructor(private readonly appReviewsService: AppReviewsService) {}
}
