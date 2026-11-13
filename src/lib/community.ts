// Snapshot of real theWell activity, pulled from the production database.
// Update these by hand when you refresh the site; the site never queries the DB.
/** Month the counts below were pulled. Shown as "As of …" in each language. */
export const SNAPSHOT_DATE = new Date(Date.UTC(2026, 10, 1))

export const COUNTRIES = 203

export type StatKey = 'believers' | 'countries' | 'views' | 'prayerRequests'

export const STATS: Array<{ key: StatKey; value: number; plus?: boolean; compact?: boolean }> = [
  { key: 'believers', value: 89000, plus: true },
  { key: 'countries', value: COUNTRIES },
  { key: 'views', value: 7_200_000, compact: true },
  { key: 'prayerRequests', value: 2700, plus: true },
]

export type FeedItem = { id: number; username: string; likes: number; comments: number }

// Top videos by reactions. Covers live in /public/feed/{id}.jpg.
export const FEED_STRIP: FeedItem[] = [
  { id: 22573, username: 'heavenlyrics', likes: 2957, comments: 51 },
  { id: 1005, username: 'cindybruna', likes: 3739, comments: 87 },
  { id: 1969, username: 'heavenlyrics', likes: 3389, comments: 117 },
  { id: 25438, username: 'iama4c', likes: 4099, comments: 45 },
  { id: 1081, username: 'christhlete', likes: 3767, comments: 57 },
  { id: 1770, username: 'luciacharis', likes: 3721, comments: 55 },
  { id: 1517, username: 'heavenlyrics', likes: 3233, comments: 79 },
  { id: 1373, username: 'iama4c', likes: 3779, comments: 57 },
  { id: 25122, username: 'heavenlyrics', likes: 3981, comments: 69 },
  { id: 2161, username: 'iama4c', likes: 3150, comments: 69 },
  { id: 1739, username: 'heavenlyrics', likes: 3789, comments: 118 },
  { id: 2611, username: 'thewell', likes: 2422, comments: 120 },
  { id: 23269, username: 'iama4c', likes: 3611, comments: 26 },
]

// Strip items that also have a short clip in /public/feed-video/{id}.mp4.
export const FEED_STRIP_VIDEOS = new Set([1005, 1081, 1517, 1969, 22573])

// Doves with the most replies.
export const DOVE_QUESTIONS = [
  { text: 'Does God choose who we marry… or do we?', replies: 137 },
  { text: 'Would you still worship if He never answered that prayer?', replies: 112 },
  { text: 'What is one thing you’ve had to surrender to God recently, and why?', replies: 73 },
  {
    text: 'Is it okay to question God when life hits hard, or should faith stay unquestioning?',
    replies: 64,
  },
  {
    text: 'Can you be a strong Christian and still struggle with the same sin for years?',
    replies: 58,
  },
  { text: 'Would you rather be right, or be like Christ?', replies: 47 },
  {
    text: 'How do you know the difference between God’s voice and your own thoughts?',
    replies: 43,
  },
  {
    text: 'If today you met God face to face, what would you want to have done differently?',
    replies: 42,
  },
]




// Total prayers sent on prayer-request Doves.
export const PRAYERS_SENT = 14924
