import type { Bookmark } from '../types';

export const bookmarks: Bookmark[] = [
  // News > Technology
  {
    id: 'google-news',
    title: 'Google News',
    url: 'https://news.google.com/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRGRqTVhZU0FtVnVHZ0pWVXlnQVAB?hl=en-US&gl=US&ceid=US%3Aen',
    description: 'Aggregated tech news from across the web',
    category: 'News',
    subcategory: 'Technology',
    tags: ['news', 'tech', 'google'],
  },
  {
    id: 'techcrunch',
    title: 'TechCrunch',
    url: 'https://techcrunch.com/',
    description: 'Breaking technology news and analysis',
    category: 'News',
    subcategory: 'Technology',
    tags: ['news', 'tech', 'startups'],
  },
  {
    id: 'wired',
    title: 'Wired',
    url: 'https://www.wired.com/',
    description: 'In-depth stories about technology, culture, and the future',
    category: 'News',
    subcategory: 'Technology',
    tags: ['news', 'tech', 'culture'],
  },
  {
    id: 'cnn-tech',
    title: 'CNN Tech',
    url: 'https://www.cnn.com/business/tech',
    description: 'CNN technology business news',
    category: 'News',
    subcategory: 'Technology',
    tags: ['news', 'cnn', 'tech'],
  },
  {
    id: 'bbc-innovation',
    title: 'BBC Innovation',
    url: 'https://www.bbc.com/innovation',
    description: 'BBC coverage of technology and innovation',
    category: 'News',
    subcategory: 'Technology',
    tags: ['news', 'bbc', 'innovation'],
  },
  {
    id: 'nyt-tech',
    title: 'NYT Technology',
    url: 'https://www.nytimes.com/section/technology',
    description: 'New York Times technology section',
    category: 'News',
    subcategory: 'Technology',
    tags: ['news', 'nyt', 'tech'],
  },
  {
    id: 'hackernews',
    title: 'Hacker News',
    url: 'https://news.ycombinator.com/',
    description: 'YCombinator community news for hackers and founders',
    category: 'News',
    subcategory: 'Technology',
    tags: ['news', 'ycombinator', 'hacker', 'community'],
  },
  {
    id: 'bloomberg-tech',
    title: 'Bloomberg Tech',
    url: 'https://www.bloomberg.com/technology',
    description: 'Bloomberg financial and technology news',
    category: 'News',
    subcategory: 'Technology',
    tags: ['news', 'bloomberg', 'finance', 'tech'],
  },

  // Stocks
  {
    id: 'truth-social-trump',
    title: 'Truth Social – Trump',
    url: 'https://truthsocial.com/@realDonaldTrump',
    description: "Donald Trump's Truth Social feed – market-moving posts",
    category: 'Stocks',
    subcategory: 'Social & News',
    tags: ['stocks', 'trump', 'social media'],
  },
  {
    id: 'wallstreetbets',
    title: 'WallStreetBets',
    url: 'https://www.reddit.com/r/wallstreetbets/',
    description: 'Reddit community for stock options and market speculation',
    category: 'Stocks',
    subcategory: 'Social & News',
    tags: ['stocks', 'reddit', 'options', 'community'],
  },
  {
    id: 'economic-calendar',
    title: 'Economic Calendar',
    url: 'https://www.marketwatch.com/economy-politics/calendar',
    description: 'MarketWatch calendar of upcoming economic events',
    category: 'Stocks',
    subcategory: 'Tools',
    tags: ['stocks', 'economy', 'calendar', 'marketwatch'],
  },
  {
    id: 'tradingview',
    title: 'TradingView',
    url: 'https://www.tradingview.com/markets/',
    description: 'Live stock and market charts with advanced technical analysis',
    category: 'Stocks',
    subcategory: 'Tools',
    tags: ['stocks', 'charts', 'live', 'trading'],
  },

  // Programming > Web Dev
  {
    id: 'react-bits',
    title: 'React Bits',
    url: 'https://reactbits.dev/',
    description: 'Curated collection of animated React components for building UIs',
    category: 'Programming',
    subcategory: 'Web Dev',
    tags: ['react', 'components', 'ui', 'animation'],
  },
  {
    id: 'spline',
    title: 'Spline',
    url: 'https://spline.design/',
    description: '3D design tool for creating interactive 3D web experiences',
    category: 'Programming',
    subcategory: 'Web Dev',
    tags: ['3d', 'design', 'web', 'interactive'],
  },

  // Programming > Web Performance
  {
    id: 'pagespeed',
    title: 'PageSpeed Insights',
    url: 'https://pagespeed.web.dev/',
    description: "Google tool to diagnose and improve website performance scores",
    category: 'Programming',
    subcategory: 'Web Performance',
    tags: ['performance', 'seo', 'google', 'lighthouse'],
  },

  // Programming > Documentation
  {
    id: 'doxygen',
    title: 'Doxygen',
    url: 'https://www.doxygen.nl/',
    description: 'Automatic documentation generation from annotated source code',
    category: 'Programming',
    subcategory: 'Documentation',
    tags: ['documentation', 'code', 'generator', 'c++'],
  },

  // Learn > Random
  {
    id: 'animagraffs',
    title: 'Animagraffs',
    url: 'https://animagraffs.com',
    description: 'Learn how things work through beautiful 3D models and simulations',
    category: 'Learn',
    subcategory: 'General',
    tags: ['learning', 'animation', '3d', 'education', 'visual'],
  },
  {
    id: 'classcentral',
    title: 'Class Central',
    url: 'https://www.classcentral.com',
    description: 'Aggregator for free online courses from top universities worldwide',
    category: 'Learn',
    subcategory: 'General',
    tags: ['learning', 'courses', 'online', 'mooc', 'university'],
  },
  {
    id: 'semianalysis',
    title: 'SemiAnalysis',
    url: 'https://semianalysis.com/',
    description: 'In-depth semiconductor and AI infrastructure research and analysis',
    category: 'Learn',
    subcategory: 'General',
    tags: ['semiconductors', 'ai', 'research', 'chips'],
  },
  {
    id: 'hpcwire',
    title: 'HPCwire',
    url: 'https://www.hpcwire.com/',
    description: 'HPCwire news and analysis',
    category: 'Learn',
    subcategory: 'General',
    tags: ['hpc', 'news', 'analysis'],
  },

  // Umich Resources > AI
  {
    id: 'umich-ai-home',
    title: 'UMich GenAI',
    url: 'https://genai.umich.edu',
    description: 'University of Michigan generative AI resource homepage',
    category: 'Umich',
    subcategory: 'AI',
    tags: ['umich', 'ai', 'genai', 'university'],
  },
  {
    id: 'umich-ai-faculty',
    title: 'UMich AI Faculty',
    url: 'https://ai.engin.umich.edu/people/',
    description: 'Michigan Engineering AI faculty directory',
    category: 'Umich',
    subcategory: 'AI',
    tags: ['umich', 'ai', 'faculty', 'research'],
  },

  // Umich Resources > Events
  {
    id: 'umich-events',
    title: 'UMich Events',
    url: 'https://events.umich.edu',
    description: 'Official University of Michigan campus events calendar',
    category: 'Umich',
    subcategory: 'Events',
    tags: ['umich', 'events', 'campus', 'calendar'],
  },

  // Entertainment
  {
    id: 'fmovies',
    title: 'FMovies',
    url: 'https://fmovies.today/movie/16219',
    description: 'Free movie streaming',
    category: 'Entertainment',
    subcategory: 'Movies',
    tags: ['movies', 'streaming', 'free'],
  },
];

export function getCategories(): string[] {
  return [...new Set(bookmarks.map((b) => b.category))];
}

export function getSubcategories(category: string): string[] {
  return [
    ...new Set(
      bookmarks
        .filter((b) => b.category === category)
        .map((b) => b.subcategory ?? 'General')
    ),
  ];
}

export function getBookmarksByCategory(category: string): Bookmark[] {
  return bookmarks.filter((b) => b.category === category);
}

export function getBookmarksByCategoryAndSubcategory(
  category: string,
  subcategory: string
): Bookmark[] {
  return bookmarks.filter(
    (b) => b.category === category && (b.subcategory ?? 'General') === subcategory
  );
}
