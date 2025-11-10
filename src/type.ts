export type genres = {
  name: string;
};
export type producers = {
  name: string;
};

export type AnimeType = {
  mal_id: number;
  title: string;
  synopsis: string;
  images: { webp: { image_url: string, large_image_url: string } };
  genres: genres[];
  score: number
  rating: string
  producers: producers[]
  trailer: {
    embed_url: string;
  }
};