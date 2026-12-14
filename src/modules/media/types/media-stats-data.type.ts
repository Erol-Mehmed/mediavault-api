import { MediaType } from '../media.model';

export interface MediaStats {
  media_type: MediaType;
  count: number;
}

export interface MediaStatsRaw {
  media_type: MediaType;
  count: string;
}
