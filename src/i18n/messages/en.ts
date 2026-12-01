/**
 * Source of truth for site copy. Every other locale must match this shape (enforced by `Messages`).
 * Markup: `<em>…</em>` renders as italic emphasis. `{name}` is replaced with a value or element.
 */
const en = {
  meta: {
    homeTitle: 'theWell: faith-centered social media',
    description:
      'theWell is a faith-centered social app. Share your faith, pray for one another, and grow closer to God with believers around the world.',
    aboutTitle: 'Our story | theWell',
    aboutDescription:
      'How BePerk became theWell: a faith-centered social app where believers gather to worship, pray, and grow together.',
    previewTitle: 'theWell: social media that brings you closer to God',
  },
  common: {
    skipToContent: 'Skip to content',
    homeLabel: 'theWell home',
    download: 'Download',
    downloadTheApp: 'Download the app',
    getTheApp: 'Get the app',
    freeToDownload: 'Free to download',
    freeOnPhones: 'Free on iPhone and Android',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    close: 'Close',
    language: 'Language',
    appStoreAlt: 'Download on the App Store',
    playStoreAlt: 'Get it on Google Play',
    qrAlt: 'QR code to get theWell',
    scanToGetApp: 'Scan with your phone’s camera to get the app.',
    giveSupport: 'Give to support theWell',
    readOurStory: 'Read our story',
    asOf: 'As of {date}.',
    replies: '{count} replies',
    reactions: 'reactions',
    comments: 'comments',
    videoBy: 'Video by @{username} on theWell',
    play: 'Play',
    pause: 'Pause',
  },
  nav: {
    features: 'Features',
    safety: 'Safety',
    ourStory: 'Our story',
  },
  footer: {
    tagline: 'A home for believers to share, pray, and grow together.',
    app: 'App',
    about: 'About',
    legal: 'Legal',
    contactUs: 'Contact us',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    childSafety: 'Child Safety',
    social: 'theWell on social media',
  },
  notFound: {
    title: 'We couldn’t find that page',
    body: 'The link may be old or mistyped. Head back home to learn about theWell and get the app.',
    goHome: 'Go home',
  },
  stats: {
    believers: 'believers have joined',
    countries: 'countries',
    views: 'video views',
    prayerRequests: 'prayer requests shared',
  },
  home: {
    heroTitle: 'The <em>reformation</em> of social media.',
    heroBody:
      'Watch worship and testimonies, pray for one another, and talk about faith with believers around the world. Free on iPhone and Android.',
    heroVideoLabel:
      'Scrolling the For You feed on theWell: worship, a song, a wedding, and NFL players worshipping with inmates',
    heroVideoCaption: 'The For You feed',
    watchingTitle: 'What people are <em>watching</em>.',
    watchingIntro:
      'Worship nights, weddings, Scripture, and real stories. These are some of the most-loved videos on theWell.',
    featuresTitle: 'Everything you enjoy about social media, <em>built around faith</em>.',
    featuresIntro:
      'Post photos and videos, follow friends, and discover creators. Then go further with features made for the body of Christ.',
    tour: [
      {
        alt: 'A prayer request on theWell with replies saying Amen',
        label: 'Prayer Requests',
        title: 'You never have to pray alone.',
        body: 'Share what’s on your heart and believers around the world will pray with you. You don’t need followers to be heard. Pastors can even send you a short video prayer.',
        verse: 'The effective, fervent prayer of a righteous man avails much.',
        verseRef: 'James 5:16',
      },
      {
        alt: 'A testimony on theWell about God working a miracle, with replies',
        label: 'Testimonies',
        title: 'Tell what God has done.',
        body: 'Celebrate answered prayers and moments of thanks. Your story might be the encouragement someone needs today.',
        verse: 'They overcame him by the blood of the Lamb, and by the word of their testimony.',
        verseRef: 'Revelation 12:11',
      },
      {
        alt: 'The Doves tab on theWell showing the Dove of the Day and community posts',
        label: 'Doves',
        title: 'Conversations that build up.',
        body: 'Ask a question about Scripture or everyday life. Share what you think, listen to others, and disagree with kindness. Start with the Dove of the Day.',
        verse: '',
        verseRef: '',
      },
      {
        alt: 'The Featured tab on theWell showing a grid of popular videos',
        label: 'Featured',
        title: 'The best of theWell in one place.',
        body: 'Featured shows the videos that touched the community most. Creators get seen, and there’s always something good to watch.',
        verse: '',
        verseRef: '',
      },
    ],
    alsoTitle: 'Also on theWell',
    moreFeatures: [
      { title: 'Live', body: 'Go live for worship or Bible study. Invite a friend to join you on screen.' },
      { title: 'Hangouts', body: 'Live audio rooms. Listen in, raise your hand, and join the talk.' },
      { title: 'Messages', body: 'Chat one-on-one or in groups with people from your church and beyond.' },
      { title: 'Stories', body: 'Share moments from your day with photos and short videos.' },
      {
        title: 'Purpose Journey',
        body: 'Small weekly steps that help you share your faith and reach more people.',
      },
      { title: 'Giving', body: 'Support the mission and help build a home for believers in every nation.' },
    ],
    dovesTitle: 'Questions the community is <em>talking about</em>.',
    dovesIntro: 'Real Doves from theWell with the most replies. Open the app to add your voice.',
    doveLabel: 'Dove',
    safetyTitle: 'A safe place to <em>belong</em>.',
    safetyIntro: 'We built theWell as a refuge. Enjoy social media and keep your peace.',
    safetyVerse: 'Above all else, guard your heart, for everything you do flows from it.',
    safetyVerseRef: 'Proverbs 4:23',
    safety: [
      {
        title: 'Christ at the center',
        body: 'theWell is made for content that encourages faith, without the noise and harmful influences found elsewhere.',
      },
      {
        title: 'Posts are reviewed',
        body: 'We check what’s shared to keep theWell kind and respectful. If something doesn’t feel right, report it in a couple of taps.',
      },
      {
        title: 'You’re in control',
        body: 'Make your account private, approve message requests, and block anyone at any time.',
      },
    ],
    worshipTitle: 'Worship with believers in <em>{count} countries</em>.',
    worshipBody: 'Every day, people share songs, prayers, and stories of what God is doing in their lives.',
    storyTitle: 'From BePerk to <em>theWell</em>.',
    storyBody:
      'We started BePerk in 2019 to fight bullying online. In 2023 we gave it all to God. It became theWell, named after John 4, where Jesus offers living water to a woman at the well.',
    questionsTitle: 'Questions',
    questionsIntro: 'Can’t find what you need? Email us at {email} and we’ll help.',
    faq: [
      { q: 'Is theWell free?', a: 'Yes. theWell is free to download and use on iPhone and Android.' },
      {
        q: 'Who is theWell for?',
        a: 'Anyone who loves Jesus or wants to know Him. Believers from {count} countries already share, pray, and grow together here.',
      },
      {
        q: 'How do prayer requests work?',
        a: 'Tap Need Prayer? in the app, write what’s on your heart, and share it. People around the world will pray for you and reply. You don’t need any followers.',
      },
      {
        q: 'What is a Dove?',
        a: 'A Dove is a short text post. Use it to ask a question, share a testimony, or post a prayer request.',
      },
      {
        q: 'How does theWell keep things safe?',
        a: 'Posts are reviewed before they go live. You can make your account private, approve who can message you, and block or report anyone.',
      },
      {
        q: 'I need help with my account.',
        a: 'Email us at {email}. Tell us your username and what’s happening, and we’ll help.',
      },
    ],
    ctaTitle: 'Come, drink from <em>the well</em>.',
    ctaBody: 'Be renewed. Be transformed. Be set apart. theWell is free on iPhone and Android.',
  },
  about: {
    eyebrow: 'Our story',
    title: 'More than an app. A <em>sanctuary</em> for believers.',
    intro:
      'theWell is a place to enjoy social media through a faith-centered lens, free from the noise of the world. Christ is at the center of every connection.',
    verse: 'Whoever drinks the water I give them will never thirst.',
    verseRef: 'John 4:14',
    chapters: [
      {
        year: '2019',
        title: 'BePerk begins',
        paragraphs: [
          'Our team launched BePerk to fight bullying and online harassment. It gave people full control over their online presence.',
          'Over time we saw that real healing and belonging could only be found in something far greater: Jesus Christ.',
        ],
      },
      {
        year: '2023',
        title: 'A calling we couldn’t ignore',
        paragraphs: [
          'God placed a new purpose on our hearts: take what we had built and give it fully to Him.',
          'We surrendered our plans and let Him lead. It would become a place where believers and seekers are uplifted, inspired, and connected through the Gospel.',
        ],
      },
      {
        year: '2024',
        title: 'Reborn as theWell',
        paragraphs: [
          'The name comes from John 4. Jesus meets the Samaritan woman at the well and offers her living water, the gift of salvation.',
          'That meeting changed her life. We pray that everyone who joins theWell meets the life-changing power of Jesus too.',
        ],
      },
    ],
    missionTitle: 'His platform. <em>His mission.</em>',
    missionBody:
      'We’re not just building an app. We’re building a community of believers united by one purpose. Questions or ideas? Email {email}.',
    pillars: [
      {
        label: 'Our calling',
        body: 'To glorify God and share the message of Jesus to the ends of the earth.',
      },
      {
        label: 'Our mission',
        body: 'To help believers stay steadfast in Christ and follow Him daily, with a refuge from harmful influences online.',
      },
      {
        label: 'Our movement',
        body: 'A digital church and a safe home where people from every nation gather to worship, learn, and grow.',
      },
    ],
  },
  preview: {
    tagline: 'Social media that brings you <em>closer to God</em>.',
    sideIntro: 'Scroll the feed to see real posts from theWell.',
    introBody:
      'This is theWell. Scroll through real posts from believers in {count} countries, just like in the app.',
    swipeToStart: 'Swipe up to start',
    scanTitle: 'Scan to get theWell',
    previousPost: 'Previous post',
    nextPost: 'Next post',
    postPosition: 'Post {current} of {total}',
    snapshotNote: 'Real posts and counts from theWell, {date}.',
    playVideo: 'Play video',
    tapForSound: 'Tap for sound',
    soundOn: 'Sound on',
    videoLabel: 'Video by @{username}: {caption}',
    prayLabel: 'Pray, {count} prayers',
    commentsLabel: 'Comments, {count}',
    shareLabel: 'Share theWell',
    share: 'Share',
    shareText: 'Social media that brings you closer to God.',
    linkCopied: 'Link copied.',
    pray: 'Pray',
    reply: 'Reply',
    prayedReplies: '{prays} prayed · {replies} replies',
    prayerRequest: 'Prayer request',
    nameHidden: 'Shared on theWell. Name hidden for privacy.',
    prayersSentNote: 'prayers sent for prayer requests on theWell. You don’t need followers to be heard.',
    testimony: 'Testimony',
    doveExplainer: 'Doves are short posts for questions and conversations about faith and everyday life.',
    safety: [
      { title: 'Christ at the center', body: 'Content that encourages faith, not the noise.' },
      { title: 'Posts are reviewed', body: 'We check what’s shared to keep theWell kind.' },
      { title: 'You’re in control', body: 'Go private, approve messages, and block anyone.' },
    ],
    more: 'More',
    privacy: 'Privacy',
    terms: 'Terms',
    join: {
      pray: {
        title: 'Pray for this in the app',
        body: 'Get theWell to pray for people, see who prayed for you, and share your own prayer requests.',
      },
      comment: {
        title: 'Join the conversation',
        body: 'Get theWell to reply, share your story, and encourage believers around the world.',
      },
      app: {
        title: 'Get theWell',
        body: 'theWell is free on iPhone and Android. Watch, pray, and share with believers in {count} countries.',
      },
    },
    scanWithPhone: 'Scan with your phone',
  },
}

export default en

type Widen<T> = T extends string
  ? string
  : T extends ReadonlyArray<infer U>
    ? ReadonlyArray<Widen<U>>
    : T extends object
      ? { [K in keyof T]: Widen<T[K]> }
      : T

export type Messages = Widen<typeof en>
