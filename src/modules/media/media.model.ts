export type MediaType =
  | 'movie' // Feature films, short films, animated movies, documentaries, etc.
  | 'tv' // TV series, miniseries, anime series, and other episodic shows.
  | 'book' // Novels, biographies, autobiographies, non-fiction, textbooks, etc.
  | 'comic' // Comics, manga, manhwa, manhua, and graphic novels.
  | 'game'; // Video games across PC, consoles, and other gaming platforms.

export default interface Media {
  id: string;
  user_id: string;

  media_type: MediaType;

  external_id?: string | null;
  external_source?: 'tmdb' | 'google_books' | 'igdb' | null;

  title: string;
  description?: string | null;
  release_date?: string | null;

  poster_url?: string | null;
  backdrop_url?: string | null;

  genres?: string[];
  rating?: number | null;

  runtime?: number | null;
  total_episodes?: number | null;

  authors?: string[];
  platforms?: string[];

  created_at: string;
  updated_at: string;
}
