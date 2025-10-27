export interface Serie {
  id: number;
  name: string;
  channel: string;
  seasons: number;
  description?: string;
  poster?: string;     // a veces viene así
  imageUrl?: string;   // o así
  website?: string;    // a veces website
  link?: string;       // o link
} // lo necesito on los ? pq sino el selected falla
