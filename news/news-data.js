/**
 * CircumNet News & Updates Data (news.html)
 *
 * Add real news items or platform updates inside `items` below. No fabricated
 * articles are shown until you add verified entries here.
 *
 * Supported category ids:
 *   'technology' | 'science' | 'engineering' | 'education' | 'updates'
 *
 * Example entry (uncomment and replace with a real item):
 * {
 *   category: 'technology',
 *   title: 'Headline',
 *   date: 'Dec 2026',
 *   source: 'Source Name',
 *   summary: 'Brief factual summary in one or two sentences.',
 *   url: 'https://example.com' // optional (http:// or https://)
 * },
 */

window.CIRCUMNET_NEWS = {
  categories: [
    {
      id: 'technology',
      label: 'Technology',
      emptyTitle: 'No technology news published yet',
      emptyDesc: 'Verified technology updates will appear here soon.'
    },
    {
      id: 'science',
      label: 'Science',
      emptyTitle: 'No science news published yet',
      emptyDesc: 'Verified science highlights will appear here soon.'
    },
    {
      id: 'engineering',
      label: 'Engineering',
      emptyTitle: 'No engineering news published yet',
      emptyDesc: 'Engineering and industry news will appear here soon.'
    },
    {
      id: 'education',
      label: 'Education',
      emptyTitle: 'No education news published yet',
      emptyDesc: 'Academic and diploma-related notices will appear here soon.'
    },
    {
      id: 'updates',
      label: 'Site Updates',
      emptyTitle: 'No site updates published yet',
      emptyDesc: 'Changelog notes and new releases for circumnet.com will appear here.'
    }
  ],

  items: [
    // Add verified news items here using the example format above.
  ]
};
