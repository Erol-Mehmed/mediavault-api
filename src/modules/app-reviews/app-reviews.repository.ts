import { Injectable } from '@nestjs/common';
import { KnexService } from '../../common/database/knex.service';
import {
  AppRatingSummary,
  AppReview,
  AppRatingSummaryRaw,
} from './app-review.model';

@Injectable()
export class AppReviewsRepository {
  constructor(private knexService: KnexService) {}

  async upsert(userId: string, rating: number): Promise<AppReview> {
    const sql = `INSERT INTO app_reviews (user_id, rating) VALUES (?, ?) ON CONFLICT (user_id) DO UPDATE SET rating = EXCLUDED.rating, updated_at = NOW() RETURNING *`;
    const { rows } = await this.knexService.knex.raw<{ rows: AppReview[] }>(
      sql,
      [userId, rating],
    );

    return rows[0];
  }

  async findByUserId(userId: string): Promise<AppReview | null> {
    const sql = `SELECT * FROM app_reviews WHERE user_id = ?`;
    const { rows } = await this.knexService.knex.raw<{ rows: AppReview[] }>(
      sql,
      [userId],
    );

    return rows[0] ?? null;
  }

  async getOverallRating(): Promise<AppRatingSummary> {
    const sql = `SELECT COALESCE(ROUND(AVG(rating), 1), 0) AS average_rating, COUNT(*) AS review_count FROM app_reviews`;
    const { rows } = await this.knexService.knex.raw<{
      rows: AppRatingSummaryRaw[];
    }>(sql);

    return {
      average_rating: Number(rows[0].average_rating),
      review_count: Number(rows[0].review_count),
    };
  }

  async deleteByUserId(userId: string): Promise<void> {
    const sql = `DELETE FROM app_reviews WHERE user_id = ?`;
    await this.knexService.knex.raw(sql, [userId]);
  }
}
