// The /preview page is a scrollable copy of the theWell feed, built from real
// posts. Counts are a snapshot from the production database (see SNAPSHOT_DATE).

export type VideoPost = {
  kind: 'video'
  id: number
  username: string
  caption: string
  prays: number
  comments: number
}

export type FeedPost =
  | { kind: 'intro' }
  | VideoPost
  | { kind: 'prayer'; text: string; prays: number; comments: number }
  | {
      kind: 'testimony'
      name: string
      username: string
      text: string
      prays: number
      comments: number
    }
  | { kind: 'dove'; text: string; prays: number; comments: number }
  | { kind: 'safety' }
  | { kind: 'outro' }

export const FEED: FeedPost[] = [
  { kind: 'intro' },
  {
    kind: 'video',
    id: 22573,
    username: 'heavenlyrics',
    caption: 'Holy Holy #GodsLove',
    prays: 2958,
    comments: 51,
  },
  {
    kind: 'prayer',
    text: 'I’ve been having a really hard time stewarding my time well and choosing the easy thing. I want to be more creative and more active in that creativity. Please pray for me :,)',
    prays: 40,
    comments: 5,
  },
  {
    kind: 'video',
    id: 1969,
    username: 'heavenlyrics',
    caption: 'Be Exalted Now In Heaven',
    prays: 3389,
    comments: 117,
  },
  {
    kind: 'testimony',
    name: 'Ankita',
    username: 'ankita',
    text: 'I heard a testimony today about someone who was brain dead, his kidneys were not working, his heart was not working. But GOD was working all along! When everything looked impossible, God was still moving.',
    prays: 202,
    comments: 33,
  },
  {
    kind: 'video',
    id: 1081,
    username: 'christhlete',
    caption: 'NFL players worship with incarcerated men at San Quentin prison.',
    prays: 3767,
    comments: 57,
  },
  {
    kind: 'dove',
    text: 'Does God choose who we marry… or do we?',
    prays: 223,
    comments: 137,
  },
  {
    kind: 'video',
    id: 1005,
    username: 'cindybruna',
    caption: 'Newly wed ♥ all the Glory to God',
    prays: 3739,
    comments: 87,
  },
  { kind: 'safety' },
  {
    kind: 'video',
    id: 1517,
    username: 'heavenlyrics',
    caption: 'Jesus Be The Name',
    prays: 3233,
    comments: 79,
  },
  { kind: 'outro' },
]
