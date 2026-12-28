/**
 * CircumNet Personal Recommendations Data (aboutme.html)
 *
 * Add your own picks inside `items` below. No placeholder or invented picks
 * are shown until you add real entries here.
 *
 * Supported category ids:
 *   'movies' | 'documentaries' | 'books' | 'music' |
 *   'youtube' | 'videos' | 'memes' | 'more'
 *
 * Example entry (uncomment and replace with your own):
 * {
 *   category: 'movies',
 *   title: 'Movie Title',
 *   creator: 'Director Name',
 *   tag: '2024',
 *   note: 'Short line on why you recommend it.',
 *   url: 'https://example.com' // optional (http:// or https://)
 * },
 */

window.CIRCUMNET_RECOMMENDATIONS = {
  categories: [
    {
      id: 'movies',
      label: 'Movies',
      num: '01',
      blurb: 'Films worth watching and revisiting.',
      emptyTitle: 'No movies added yet',
      emptyDesc: 'My personal movie picks will show up here soon.'
    },
    {
      id: 'documentaries',
      label: 'Documentaries',
      num: '02',
      blurb: 'Real stories, science, and curiosity.',
      emptyTitle: 'No documentaries added yet',
      emptyDesc: 'Documentaries worth watching will be listed here soon.'
    },
    {
      id: 'books',
      label: 'Books',
      num: '03',
      blurb: 'Books and reads that stayed with me.',
      emptyTitle: 'No books added yet',
      emptyDesc: 'Books I recommend will appear here soon.'
    },
    {
      id: 'music',
      label: 'Music',
      num: '04',
      blurb: 'Tracks, albums, and playlists on repeat.',
      emptyTitle: 'No music picks added yet',
      emptyDesc: 'Favorite songs, albums, or playlists will appear here soon.'
    },
    {
      id: 'youtube',
      label: 'YouTube Channels',
      num: '05',
      blurb: 'Creators and channels worth subscribing to.',
      emptyTitle: 'No YouTube channels added yet',
      emptyDesc: 'Channels I follow and recommend will be added here soon.'
    },
    {
      id: 'videos',
      label: 'Videos',
      num: '06',
      blurb: 'Talks, essays, and memorable explainers.',
      emptyTitle: 'No videos added yet',
      emptyDesc: 'Individual videos and talks I recommend will show up here soon.'
    },
    {
      id: 'memes',
      label: 'Memes',
      num: '07',
      blurb: 'Internet humor worth saving.',
      emptyTitle: 'No memes added yet',
      emptyDesc: 'Favorite memes and funny finds will be dropped here soon.'
    },
    {
      id: 'more',
      label: 'More',
      num: '08',
      blurb: 'Tools, articles, and other favorites.',
      emptyTitle: 'Nothing else added yet',
      emptyDesc: 'Extra recommendations outside the main shelves will appear here.'
    }
  ],

  items: [
    // Add your own recommendations here using the example format above.
  ]
};
