export interface AppReview {
  id: string;
  user_id: string;
  rating: number;
  created_at: Date;
  updated_at: Date;
}

export interface AppRatingSummary {
  average_rating: number;
  review_count: number;
}

export interface AppRatingSummaryRaw {
  average_rating: string | number;
  review_count: string | number;
}
