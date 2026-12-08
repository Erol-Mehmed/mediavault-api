import { Module } from '@nestjs/common';
import { AppReviewsService } from './app-reviews.service';
import { AppReviewsController } from './app-reviews.controller';
import { AppReviewsRepository } from './app-reviews.repository';

@Module({
  controllers: [AppReviewsController],
  providers: [AppReviewsService, AppReviewsRepository],
})
export class AppReviewsModule {}
