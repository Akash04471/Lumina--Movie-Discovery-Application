export interface MovieData {
  id: string;
  src: string;
  title: string;
  year: number;
  rating: number;
  genre: string[];
  director: string;
  cast: string[];
  duration: string;
  tagline: string;
  synopsis: string;
}

export const movies: MovieData[] = [
  {
    id: 'oppenheimer',
    src: '/posters/4f703a1c-9ce1-4161-ba89-4e22dc0827ae.png',
    title: 'Oppenheimer',
    year: 2023,
    rating: 8.9,
    genre: ['Biography', 'Drama', 'History'],
    director: 'Christopher Nolan',
    cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon', 'Robert Downey Jr.'],
    duration: '3h 00m',
    tagline: 'The world forever changes.',
    synopsis:
      'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II, exploring the moral complexity and seismic historical legacy of the Manhattan Project.',
  },
  {
    id: 'inception',
    src: '/posters/663ede5f-b6f1-4224-b0a5-a5d843a4e50a.jpg',
    title: 'Inception',
    year: 2010,
    rating: 8.8,
    genre: ['Action', 'Sci-Fi', 'Thriller'],
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page', 'Tom Hardy'],
    duration: '2h 28m',
    tagline: 'Your mind is the scene of the crime.',
    synopsis:
      'Dom Cobb is a skilled thief, the absolute best in the dangerous art of extraction, stealing valuable secrets from deep within the subconscious during the dream state.',
  },
  {
    id: 'the-batman',
    src: '/posters/7a755d1a-cfb3-4e3a-8b69-1dc67d4cff97.jpg',
    title: 'The Batman',
    year: 2022,
    rating: 7.8,
    genre: ['Action', 'Crime', 'Drama'],
    director: 'Matt Reeves',
    cast: ['Robert Pattinson', 'Zoë Kravitz', 'Paul Dano', 'Colin Farrell'],
    duration: '2h 56m',
    tagline: 'Unmask the truth.',
    synopsis:
      'When a sadistic serial killer begins targeting key political figures in Gotham, Batman is forced to investigate the city\'s hidden corruption and question his family\'s involvement.',
  },
  {
    id: 'john-wick-4',
    src: '/posters/8d3ac4d0-464b-47b3-b19d-e78ef3d4b1a0.jpg',
    title: 'John Wick: Chapter 4',
    year: 2023,
    rating: 7.7,
    genre: ['Action', 'Crime', 'Thriller'],
    director: 'Chad Stahelski',
    cast: ['Keanu Reeves', 'Donnie Yen', 'Bill Skarsgård', 'Laurence Fishburne'],
    duration: '2h 49m',
    tagline: 'No way out, one way through.',
    synopsis:
      'John Wick uncovers a path to defeating the High Table. But before he can earn his freedom, Wick must face a new enemy with powerful alliances across the globe and forces that turn old friends into foes.',
  },
  {
    id: 'top-gun-maverick',
    src: '/posters/a34242c9-7e56-4026-a292-adb1c1bb8914.jpg',
    title: 'Top Gun: Maverick',
    year: 2022,
    rating: 8.3,
    genre: ['Action', 'Drama'],
    director: 'Joseph Kosinski',
    cast: ['Tom Cruise', 'Miles Teller', 'Jennifer Connelly', 'Jon Hamm'],
    duration: '2h 11m',
    tagline: 'Feel the need.',
    synopsis:
      'After thirty years, Maverick is still pushing the envelope as a top naval aviator, but must confront ghosts of his past when he leads TOP GUN\'s elite graduates on a dangerous mission.',
  },
  {
    id: 'fight-club',
    src: '/posters/f0f0e962-8069-4efb-bd7e-3004a604f246.jpg',
    title: 'Fight Club',
    year: 1999,
    rating: 8.8,
    genre: ['Drama'],
    director: 'David Fincher',
    cast: ['Brad Pitt', 'Edward Norton', 'Helena Bonham Carter'],
    duration: '2h 19m',
    tagline: 'Mischief. Mayhem. Soap.',
    synopsis:
      'An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into an unexpected revolution.',
  },
  {
    id: 'doctor-strange',
    src: '/posters/image_2fe3c1.jpg',
    title: 'Doctor Strange in the Multiverse of Madness',
    year: 2022,
    rating: 6.9,
    genre: ['Action', 'Adventure', 'Fantasy'],
    director: 'Sam Raimi',
    cast: ['Benedict Cumberbatch', 'Elizabeth Olsen', 'Chiwetel Ejiofor'],
    duration: '2h 06m',
    tagline: 'Enter a new dimension of Strange.',
    synopsis:
      'Doctor Strange journeys into the unknown with mystical allies both old and new, traversing mind-bending realities to confront a terrifying threat.',
  },
];

// For backwards compatibility
export const posters = movies;
export const posterImages = movies.map((m) => m.src);
