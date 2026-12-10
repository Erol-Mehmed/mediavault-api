import { Injectable } from '@nestjs/common';
import { AppReviewsRepository } from './app-reviews.repository';
import { AppRatingSummary, AppReview } from './app-review.model';

@Injectable()
export class AppReviewsService {
  constructor(private readonly appReviewsRepository: AppReviewsRepository) {}

  async submitRating(userId: string, rating: number): Promise<AppReview> {
    return this.appReviewsRepository.upsert(userId, rating);
  }

  async getMyRating(userId: string): Promise<AppReview | null> {
    return this.appReviewsRepository.findByUserId(userId);
  }

  async getOverallRating(): Promise<AppRatingSummary> {
    return this.appReviewsRepository.getOverallRating();
  }

  async deleteMyRating(userId: string): Promise<void> {
    return this.appReviewsRepository.deleteByUserId(userId);
  }
}
