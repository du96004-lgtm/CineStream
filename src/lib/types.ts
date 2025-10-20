export interface Movie {
  id: string;
  title: string;
  genre: string;
  year: number;
  duration: string;
  description: string;
  posterId: string;
  isMovie: boolean;
  cast: CastMember[];
}

export interface CastMember {
  id: string;
  name: string;
  avatarId: string;
}

export interface SearchCategory {
  id: string;
  title: string;
  imageId: string;
}
