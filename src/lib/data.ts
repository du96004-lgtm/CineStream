import type { Movie, CastMember, SearchCategory } from './types';

export const cast: CastMember[] = [
  { id: '1', name: 'Actor One', avatarId: 'cast-1' },
  { id: '2', name: 'Actor Two', avatarId: 'cast-2' },
  { id: '3', name: 'Actor Three', avatarId: 'cast-3' },
  { id: '4', name: 'Actor Four', avatarId: 'cast-4' },
  { id: '5', name: 'Actor Five', avatarId: 'cast-5' },
];

export const allContent: Movie[] = [
  {
    id: '1',
    title: 'The Last Stand',
    genre: 'Action',
    year: 2023,
    duration: '2h 15m',
    description:
      'A retired sheriff and his eclectic team must stop a dangerous drug lord from crossing the border in a high-stakes showdown. Classic action with a modern twist.',
    posterId: 'poster-last-stand',
    isMovie: true,
    cast: cast.slice(0, 4),
  },
  {
    id: '2',
    title: 'Cosmic Odyssey',
    genre: 'Sci-Fi',
    year: 2024,
    duration: '2h 30m',
    description: 'A journey to the edge of the universe reveals a secret that will change humanity forever.',
    posterId: 'poster-trending-1',
    isMovie: true,
    cast: cast.slice(1, 5),
  },
  {
    id: '3',
    title: 'Echoes of Time',
    genre: 'Drama',
    year: 2023,
    duration: '2h 5m',
    description: 'A historian discovers a diary that transports him back to a pivotal moment in history.',
    posterId: 'poster-trending-4',
    isMovie: true,
    cast: cast.slice(0, 2),
  },
  {
    id: '4',
    title: 'The Golden Compass',
    genre: 'Adventure',
    year: 2022,
    duration: '2h 10m',
    description: 'An orphan embarks on a quest to find her missing friend, uncovering a world of mystery and magic.',
    posterId: 'poster-trending-2',
    isMovie: true,
    cast,
  },
  {
    id: '5',
    title: 'Heartstrings',
    genre: 'Romantic',
    year: 2023,
    duration: '1h 55m',
    description: 'Two musicians from different worlds fall in love while composing a masterpiece together.',
    posterId: 'poster-popular-1',
    isMovie: true,
    cast: cast.slice(2, 4),
  },
  {
    id: '6',
    title: 'The Gilded Cage',
    genre: 'Mystery',
    year: 2024,
    duration: '2h 20m',
    description: 'A detective investigates a murder in a high-society family, where everyone has a motive.',
    posterId: 'poster-popular-4',
    isMovie: true,
    cast: cast.slice(0, 3),
  },
  {
    id: '7',
    title: 'The Family Man',
    genre: 'Thriller',
    year: 2021,
    duration: '2 Seasons',
    description: 'A middle-class man who secretly works as an intelligence officer for the T.A.S.C.',
    posterId: 'poster-family-man',
    isMovie: false,
    cast,
  },
  {
    id: '8',
    title: 'Rana Naidu',
    genre: 'Crime',
    year: 2023,
    duration: '1 Season',
    description: 'The go-to problem solver for the rich and famous, who finds his own life in turmoil.',
    posterId: 'poster-rana-naidu',
    isMovie: false,
    cast,
  },
  {
    id: '9',
    title: 'Dhootha',
    genre: 'Horror',
    year: 2023,
    duration: '1 Season',
    description: 'A journalist finds his life taking a dark turn when he starts to foresee tragic events.',
    posterId: 'poster-dhootha',
    isMovie: false,
    cast,
  },
  {
    id: '10',
    title: 'The Legend of Hanuman',
    genre: 'Animation',
    year: 2021,
    duration: '3 Seasons',
    description: 'Follow Hanuman\'s journey from a mighty warrior to a god, and how he became the beacon of hope.',
    posterId: 'poster-hanuman',
    isMovie: false,
    cast: [],
  },
  {
    id: '11',
    title: 'Farzi',
    genre: 'Comedy',
    year: 2023,
    duration: '1 Season',
    description: 'A small-time artist is catapulted into the high-stakes world of counterfeiting.',
    posterId: 'poster-farzi',
    isMovie: false,
    cast,
  },
  {
    id: '12',
    title: 'Guns & Gulaabs',
    genre: 'Retro',
    year: 2023,
    duration: '1 Season',
    description: 'In a cartel-run town, a mechanic and a reluctant heir get entangled in a world of crime.',
    posterId: 'poster-guns-gulaabs',
    isMovie: false,
    cast,
  },
  {
    id: '13',
    title: 'Cybernetic City',
    genre: 'Sitcom',
    year: 2024,
    duration: '3 Seasons',
    description: 'The hilarious daily lives of a group of robots trying to understand human culture.',
    posterId: 'poster-show-1',
    isMovie: false,
    cast,
  },
   {
    id: '14',
    title: 'Planet Earth III',
    genre: 'Documentary',
    year: 2023,
    duration: '1 Season',
    description: 'A breathtaking look at the planet\'s most amazing animals and their habitats.',
    posterId: 'poster-show-2',
    isMovie: false,
    cast: [],
  },
];

export const trendingNow = allContent.slice(1, 5);
export const popularMovies = allContent.filter((c) => c.isMovie).slice(0, 4);
export const topTvShows = allContent.filter((c) => !c.isMovie).slice(6, 10);
export const myListMovies = allContent.filter((c) => c.isMovie && ['1', '5', '6'].includes(c.id));
export const myListShows = allContent.filter((c) => !c.isMovie && ['7', '8', '9', '10', '11', '12'].includes(c.id));
export const moreLikeThis = allContent.slice(5, 9);

export const recentSearches = ['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Thriller'];

export const searchCategories: SearchCategory[] = [
  { id: '1', title: 'Latest Releases', imageId: 'category-latest' },
  { id: '2', title: 'Popular Movies', imageId: 'category-popular' },
  { id: '3', title: 'Trending Shows', imageId: 'category-trending' },
  { id: '4', title: 'Kids & Family', imageId: 'category-kids' },
  { id: '5', title: 'Regional Hits', imageId: 'category-regional' },
  { id: '6', title: 'Critically Acclaimed', imageId: 'category-acclaimed' },
];

export const userProfile = {
  name: 'Arjun Reddy',
  status: 'Premium',
  avatarId: 'profile-avatar',
  email: 'arjun.reddy@example.com',
  phone: '+91 98765 43210',
  plan: 'Premium UHD',
  paymentMethod: 'Credit Card ending in 1234',
};

export function getContentById(id: string) {
  return allContent.find((item) => item.id === id);
}
