import { Module } from '@nestjs/common';
import { AppReviewsService } from './app-reviews.service';
import { AppReviewsController } from './app-reviews.controller';
import { AppReviewsRepository } from './app-reviews.repository';
import { DatabaseModule } from '../../common/database/database.module';

@Module({
  imports: [DatabaseModule],
  providers: [AppReviewsService, AppReviewsRepository],
  controllers: [AppReviewsController],
})
export class AppReviewsModule {}
