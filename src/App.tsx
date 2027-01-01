import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Volume2,
  VolumeX,
  Eye,
  EyeOff,
  X,
  Play,
  Sparkles,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Gift,
  Coffee,
  Upload,
  Music,
} from 'lucide-react';
import { CLOUDINARY_MEDIA_MAP } from './cloudinaryMediaMap';

const MEDIA_BASE = (import.meta.env.VITE_MEDIA_BASE_URL || '').replace(/\/+$/, '');
const mediaUrl = (path: string) => {
  if (!path) return path;
  if (CLOUDINARY_MEDIA_MAP[path]) return CLOUDINARY_MEDIA_MAP[path];
  return path.startsWith('/media/') && MEDIA_BASE ? `${MEDIA_BASE}${path}` : path;
};

// =========================================================================
// CENTRAL EXPERIENCE CONFIGURATION & STORY CONTENT
// =========================================================================
const OG_WISH_LETTER = {
  outsideHeadline: 'If I Could Gift You a Year...',
  outsideAccent: "I'd Fill It With Us.",
  outsideSubtitle: 'A little something for my Cappuccino, from her Mocha Shot.',
  salutation: 'Heyyyyy, Palak jiiii... ❤️',
  paragraphs: [
    'Sooo, before we enter another year, I thought why not take my favourite girl on a little trip down our memory lane? 🥹',
    "I mean, look at usss... another year of us being us. Our stupid talks, random nok-jhoks, cute little moments, cafe dates, your nakhras (which I somehow love 😭), and all those times when just being around you made everything feel better.",
    "Honestly, I don't know how you do it, but even doing absolutely nothing feels special when it's with you.",
    'And I wish I could pause some of those moments, pull you a little closer, give you the tightest hug and just stay there for a while. No rush, no distractions... just us. ❤️',
    "So, Malkin Jiiii, I made this little something for you. It's got bits of us, our memories, and a whole lot of love from your favourite person.",
  ],
  closing: "Now come here, Cappuccino... we've got a whole year of us to relive. ☕🫶🏻",
};

const CHAPTER_NAV = [
  { id: 'timeline', label: 'Our Little World' },
  { id: 'unheard-wishes', label: 'Little Wishes' },
  { id: 'chaoticallyus', label: '@chaoticallyus' },
  { id: 'dictionary', label: 'Our Dictionary' },
  { id: 'bouquet-stage', label: 'A Bouquet for You' },
  { id: 'gifts-stage', label: 'Sweet Treats' },
  { id: 'cake-stage', label: 'A Cake Date?' },
  { id: 'love-button', label: 'A Little Love Note' },
];

const MEMORIES_CONFIG = [
  {
    id: 'mem-jan-2026',
    dateLabel: 'Chapter 01 · January 2026',
    title: 'How Our Year Began.',
    caption:
      'If we are recapping 2026 month by month, January deserves its own little album. From our movie date with mocha, brownie, Burger King, and our iconic handshake, to coffee & croissants at Tan Cafe, sweet potatoes on the highway, and seeking blessings at Waheguru... to the pasta you made for me, our Korean corn dog at Tao Bao Korean Cafe, Sports Day walking in sync, and ending the month with Churi House chai, maska bun, and our favourite Maggi.',
    subMedia: [
      {
        id: 'jan-19-movie',
        label: 'Movie Date · Mocha & Brownie',
        dateLabel: '19 Jan 2026',
        caption: 'Mocha, warm brownie, and our two backpacks side by side.',
        imagePath: '/media/memories/jan-19-movie.mp4',
      },
      {
        id: 'jan-19-burgers',
        label: 'Burger King Date',
        dateLabel: '19 Jan 2026',
        caption: 'Post-movie Burger King, hoodies, and that cute smile.',
        imagePath: '/media/memories/Burgerking.JPG.webp',
      },
      {
        id: 'jan-19-handshake',
        label: 'Our Iconic Handshake',
        dateLabel: '19 Jan 2026',
        caption: 'Our iconic handshake ending in a heart, caught forever on video.',
        imagePath: '/media/memories/jan-19-handshake-video.mp4',
        videoPath: '/media/memories/jan-19-handshake-video.mp4',
      },
      {
        id: 'jan-19-tan-cafe',
        label: 'Tan Cafe · Coffee & Croissant',
        dateLabel: '19 Jan 2026',
        caption: 'Hot coffee, cookie, and chocolate croissant at Tan Cafe.',
        imagePath: '/media/memories/Tan Cafe.JPG.webp',
      },
      {
        id: 'jan-19-sweet-potatoes',
        label: 'Highway Sweet Potatoes',
        dateLabel: '19 Jan 2026',
        caption: 'Warm winter shakarkandi along the highway.',
        imagePath: '/media/memories/jan-19-sweet-potatoes.mp4',
      },
      {
        id: 'jan-19-waheguru',
        label: 'Waheguru Blessings',
        dateLabel: '19 Jan 2026',
        caption: 'Peaceful evening seeking Waheguru Ji’s blessings together.',
        imagePath: '/media/memories/jan-19-waheguru.mp4',
      },
      {
        id: 'jan-21-pasta',
        label: 'Pasta Made For Me',
        dateLabel: '21 Jan 2026',
        caption: 'The best homemade creamy pasta in a tiffin, made by my favourite chef.',
        imagePath: '/media/memories/Pasta.JPG.webp',
      },
      {
        id: 'jan-24-corndog',
        label: 'Tao Bao Korean Cafe',
        dateLabel: '24 Jan 2026',
        caption: 'Korean corn dog, shake, and cosy cafe laughter at Tao Bao.',
        imagePath: '/media/memories/TaoBao.JPG.webp',
      },
      {
        id: 'jan-27-churi-house',
        label: 'Churi House · Chai, Maska Bun & Maggi',
        dateLabel: '27 Jan 2026',
        caption: 'Kulhad chai, maska bun, and our favourite Maggi to wrap January.',
        imagePath: '/media/memories/Churihouse.JPG.webp',
      },
      {
        id: 'jan-cafe-selfie',
        label: 'Us Being Cute ♡',
        dateLabel: 'Jan 2026 · Cafe Clip',
        caption: 'Just us smiling, laughing, and being our favourite chaotic selves.',
        imagePath: '/media/memories/jan-cafe-selfie.mp4',
      },
      {
        id: 'jan-sports-day',
        label: 'Sports Day · Walking in Sync',
        dateLabel: 'Jan 2026 · Sports Day',
        caption: 'Matching white tees, blue jeans, and our 10/10 walking coordination.',
        imagePath: '/media/memories/jan-sports-day-walk.mp4',
      },
      {
        id: 'jan-19-extra',
        label: 'More 19 Jan Moments',
        dateLabel: '19 Jan 2026',
        caption: 'Another favourite moment from our 19 Jan date.',
        imagePath: '/media/memories/jan-19-extra.mp4',
      },
      {
        id: 'jan-extra-memory',
        label: 'Another Jan Memory ♡',
        dateLabel: 'Jan 2026',
        caption: 'One more favourite January moment to add here.',
        imagePath: '/media/memories/jan-extra-memory.mp4',
      },
    ],
  },
  {
    id: 'mem-valentine-2026',
    dateLabel: "Chapter 02 · February 2026 · Valentine's Week",
    title: 'My Forever Valentine.',
    caption:
      "From getting fresh roses for my Forever Valentine on Rose Day to Chocolate Day treats, little surprises, tightest hugs, and celebrating our love all week—every single day felt straight out of a rom-com.",
    handwritten: 'Fresh roses, sweet chocolates, and my Forever Valentine. 🌹♡',
    subMedia: [
      {
        id: 'valentine-roses',
        label: 'Fresh Roses For You',
        dateLabel: '7 Feb 2026 · Rose Day',
        caption: 'Fresh roses for my Forever Valentine.',
        imagePath: '/media/memories/valentine-roses.MP4',
      },
      {
        id: 'valentine-chocolates',
        label: 'Chocolate Day Treats',
        dateLabel: '9 Feb 2026 · Chocolate Day',
        caption: 'Sweet treats for my favourite chocolate lover.',
        imagePath: '/media/memories/valentine-chocolates.MP4',
      },
      {
        id: 'valentine-surprises',
        label: 'Little Surprises & Promises',
        dateLabel: '11 Feb 2026 · Promise Day',
        caption: 'Keeping all our little promises, big and small.',
        imagePath: '/media/memories/valentine-surprises.webp',
      },
      {
        id: 'valentine-hugs',
        label: 'Tightest Hugs & Smiles',
        dateLabel: '12 Feb 2026 · Hug Day',
        caption: 'Warmest hugs that make everything feel better.',
        imagePath: '/media/memories/valentine-hugs.webp',
      },
      {
        id: 'valentine-forever',
        label: 'My Forever Valentine',
        dateLabel: "14 Feb 2026 · Valentine's Day",
        caption: 'Always you, my Forever Valentine. ♡',
        imagePath: '/media/memories/valentine-forever.webp',
      },
    ],
  },
  {
    id: 'mem-birthday-akash',
    dateLabel: 'Chapter 03 · 28 April 2026',
    title: 'My Birthday.',
    caption:
      "Another birthday, another year older...\nBut what I keep thinking about is how much better birthdays feel when there's someone like you around.\nI don't think you realise how many ordinary days with you have felt more special than birthdays themselves.",
    handwritten: 'My favourite gift was already there.',
    imagePath: '/media/memories/birthday-akash-01.webp',
    extraPolaroids: [
      {
        id: 'birthday-akash-02',
        label: 'Midnight Wishes',
        dateLabel: '28 Apr 2026',
        caption: 'Just you, me, and the sweetest birthday vibes.',
        imagePath: '/media/memories/birthday-akash-02.webp',
      },
      {
        id: 'birthday-akash-03',
        label: 'Best Birthday Gift',
        dateLabel: '28 Apr 2026',
        caption: 'Every moment with you feels like a celebration.',
        imagePath: '/media/memories/birthday-akash-03.mp4',
      },
      {
        id: 'birthday-akash-04',
        label: 'Birthday Smiles',
        dateLabel: '28 Apr 2026',
        caption: 'Still my favourite memory from that day.',
        imagePath: '/media/memories/birthday-akash-04.mp4',
      },
    ],
    gifSlots: [
      {
        id: 'birthday-akash-gif-01',
        label: 'Cake & Smiles',
        dateLabel: '28 Apr 2026 · GIF',
        caption: 'Making birthday wishes with you right beside me.',
        imagePath: '/media/memories/birthday-akash-gif-01.webp',
      },
      {
        id: 'birthday-akash-gif-02',
        label: 'Birthday Laughs',
        dateLabel: '28 Apr 2026 · Loop',
        caption: 'Our favourite silly moments on loop.',
        imagePath: '/media/memories/birthday-akash-gif-02.MP4',
      },
      {
        id: 'birthday-akash-gif-03',
        label: 'Favourite Moment',
        dateLabel: '28 Apr 2026 · Loop',
        caption: 'Best birthday gift, always.',
        imagePath: '/media/memories/birthday-akash-gif-03.mp4',
      },
      {
        id: 'birthday-akash-gif-04',
        label: 'Sweetest Memories',
        dateLabel: '28 Apr 2026 · Loop',
        caption: 'One more loop of us being happy.',
        imagePath: '/media/memories/birthday-akash-gif-04.mp4',
      },
    ],
  },
  {
    id: 'mem-wonderland',
    dateLabel: 'Chapter 04 · September 2026 · Wonderland',
    title: 'The Wish You Never Had to Ask For.',
    caption:
      "Remember Wonderland? We sneaked away from college, just before our birthday months, and went to a place that had been sitting quietly on your to-do list. You never even had to tell me that you wanted it. I just wanted to make that little wish happen for you. <3\n\nAnd then there was us... Kissing over the Ferris wheel. Going crazy on the waterslides. Our OG clothes getting completely soaked because we hadn't even changed. My little head bruise that apparently wasn't going to stop the fun. So many pizzas, so many pictures, and that camera capturing us being us. And, of course, Brownie Silk.\n\nI think that's one of those days you never want to let go of. And neither do I.",
    imagePath: '/media/memories/wonderland-01.MP4',
    videoPath: '/media/memories/wonderland-video-01.MP4',
    subMedia: [
      {
        id: 'wl-ferris',
        label: 'Ferris Wheel',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Kissing at the top of the Ferris wheel.',
        imagePath: '/media/memories/wonderland-ferris.MP4',
      },
      {
        id: 'wl-waterslides',
        label: 'Boating Together',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Drifting on the water, just us two and the quiet smiles in between.',
        imagePath: '/media/memories/wonderland-video-01.MP4',
      },
      {
        id: 'wl-soaked',
        label: 'OG Soaked Clothes',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Completely soaked in our OG outfits and still laughing.',
        imagePath: '/media/memories/wonderland-soaked.MP4',
      },
      {
        id: 'wl-pizza',
        label: 'Pizzas & Camera',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Pizzas, pictures, and our camera capturing us being us.',
        imagePath: '/media/memories/wonderland-pizza.MP4',
      },
      {
        id: 'wl-extra-01',
        label: 'Dreamy Walks',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Walking side by side in slow motion—like time paused just for us.',
        imagePath: '/media/memories/wonderland-02.MP4',
      },
      {
        id: 'wl-extra-02',
        label: 'Little Bruise, Big Smiles',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Nothing could stop the fun that day.',
        imagePath: '/media/memories/wonderland-03.MP4',
      },
      {
        id: 'wl-extra-03',
        label: 'Camera Captures',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Candid frames of us being completely us.',
        imagePath: '/media/memories/wonderland-04.MP4',
      },
      {
        id: 'wl-extra-04',
        label: 'Gift Shop Dates ♡',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Even wandering through the gift shop feels like our own little world.',
        imagePath: '/media/memories/wonderland-05.mp4',
      },
      {
        id: 'wl-video',
        label: 'Wonderland Film',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Our adventure clip.',
        imagePath: '/media/memories/wonderland-video-01.MP4',
      },
      {
        id: 'wl-brownie',
        label: 'Us · Brownie & Cam',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Sweet chocolate, our little camera, and the prettiest smile across the table.',
        imagePath: '/media/memories/brownie-silk-01.webp',
      },
      {
        id: 'wl-brownie-02',
        label: 'Our Wolf Couple Plushies',
        dateLabel: 'Sep 2026 · Wonderland Gift Shop',
        caption: 'Two little wolf plushies—basically a mirror of us together forever. ♡',
        imagePath: '/media/memories/brownie-silk-02.MP4',
      },
      {
        id: 'wl-brownie-03',
        label: 'Tiger?? Plushie!!',
        dateLabel: 'Sep 2026 · Wonderland Gift Shop',
        caption: 'Cute little plushies, though none of them are half as cute as you.',
        imagePath: '/media/memories/brownie-silk-03.MP4',
      },
      {
        id: 'wl-walk-01',
        label: 'Walking Together',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Hand in hand, soaking in every corner of Wonderland.',
        imagePath: '/media/memories/wonderland-walk-01.mp4',
      },
      {
        id: 'wl-walk-02',
        label: 'Side by Side',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Just us wandering around with the biggest smiles.',
        imagePath: '/media/memories/wonderland-walk-02.webp',
      },
      {
        id: 'wl-walk-03',
        label: 'Us in Step ♡',
        dateLabel: 'Sep 2026 · Wonderland',
        caption: 'Nowhere to rush when I am walking beside you.',
        imagePath: '/media/memories/wonderland-walk-03.MP4',
      },
      {
        id: 'wl-giftshop-01',
        label: 'Gift Shop Fun ♡',
        dateLabel: 'Sep 2026 · Wonderland Gift Shop',
        caption: 'Trying on silly things and laughing in the gift shop.',
        imagePath: '/media/memories/wonderland-giftshop-01.MP4',
      },
      {
        id: 'wl-giftshop-02',
        label: 'Malkin Ji Ke Orders ♡',
        dateLabel: 'Sep 2026 · Wonderland Gift Shop',
        caption: 'Dutifully following every order from Malkin Ji—and loving every second of it.',
        imagePath: '/media/memories/wonderland-giftshop-02.webp',
      },
    ],
  },
  {
    id: 'mem-birthday-palak',
    dateLabel: 'Chapter 05 · 25 October 2026',
    title: 'My Girl Turned 20.',
    caption:
      "My Cappuccino turned 20!\nAnd I hope you know how much I love celebrating you.\nYour smile, your little drama, your happiness, your everything.\nI don't just want to celebrate your birthdays.\nI want to celebrate all the little days in between, too.\nHappy 20th to my favourite girl. ♡",
    handwritten: 'Twenty never looked so radiant.',
    imagePath: '/media/memories/birthday-palak-01.webp',
    extraPolaroids: [
      {
        id: 'birthday-palak-wish',
        label: 'A Wish for You ♡',
        dateLabel: '25 Oct 2026 · Birthday Wish',
        caption: 'May every dream in your heart come true, with me cheering beside you.',
        imagePath: '/media/memories/birthday-palak-wish.webp',
      },
      {
        id: 'birthday-palak-02',
        label: 'Birthday Queen',
        dateLabel: '25 Oct 2026',
        caption: 'Twenty never looked prettier on anyone.',
        imagePath: '/media/memories/birthday-palak-02.mp4',
      },
      {
        id: 'birthday-palak-03',
        label: 'Celebrating You',
        dateLabel: '25 Oct 2026',
        caption: 'All the little moments from your special day.',
        imagePath: '/media/memories/birthday-palak-03.MP4',
      },
      {
        id: 'birthday-palak-04',
        label: 'Smiles & Cake',
        dateLabel: '25 Oct 2026',
        caption: 'Your happiest birthday smile, my favourite view.',
        imagePath: '/media/memories/birthday-palak-04.MP4',
      },
      {
        id: 'birthday-palak-05',
        label: 'Forever My Favourite ♡',
        dateLabel: '25 Oct 2026',
        caption: 'Here is to celebrating every birthday together.',
        imagePath: '/media/memories/birthday-palak-05.MP4',
      },
    ],
    gifSlots: [
      {
        id: 'birthday-palak-gif-01',
        label: 'Birthday Girl Glow',
        dateLabel: '25 Oct 2026 · Loop',
        caption: 'My favourite girl shining brightest at 20.',
        imagePath: '/media/memories/birthday-palak-gif-01.MP4',
      },
      {
        id: 'birthday-palak-gif-02',
        label: 'Cake & Cute Drama',
        dateLabel: '25 Oct 2026 · Loop',
        caption: 'All the smiles and little nakhras I adore.',
        imagePath: '/media/memories/birthday-palak-gif-02.MP4',
      },
      {
        id: 'birthday-palak-gif-03',
        label: 'Happy 20th ♡',
        dateLabel: '25 Oct 2026 · Loop',
        caption: 'Celebrating you today and every day after.',
        imagePath: '/media/memories/birthday-palak-gif-03.MP4',
      },
    ],
  },
  {
    id: 'mem-jalandhar',
    dateLabel: 'Chapter 06 · Random Jalandhar Dates',
    title: 'The Doraemon Bag Chronicles.',
    caption:
      "My bag deserves an award, honestly. Somehow it became Doraemon's pocket, carrying chocolates, brownies, snacks and who knows what else.\nAnd then there were the coffees, burgers, McDonald's stops and all those famous Jalandhar places we kept exploring.\nBut here's the thing... I don't think it mattered where we went. Give me a random date, a little food, you beside me, and suddenly the day is sorted.",
    subMedia: [
      {
        id: 'jal-01',
        label: 'Pizzaaaaa!!!',
        dateLabel: 'Jalandhar Dates',
        caption: 'Cheesy pizza dates and endless laughs.',
        imagePath: '/media/memories/jalandhar-dates-01.MP4',
      },
      {
        id: 'jal-02',
        label: 'McD mei v Treats<3',
        dateLabel: 'Jalandhar Dates',
        caption: 'Sweet little treats and McDonald’s stops together.',
        imagePath: '/media/memories/jalandhar-dates-02.webp',
      },
      {
        id: 'jal-03',
        label: 'Late Night Choco cravings for my girl !!',
        dateLabel: 'Jalandhar Dates',
        caption: 'Always ready to satisfy my Cappuccino’s chocolate cravings.',
        imagePath: '/media/memories/jalandhar-dates-03.MP4',
      },
    ],
  },
  {
    id: 'mem-gurgaon',
    dateLabel: 'Chapter 07 · 15–16 December 2026 · Gurgaon',
    title: 'One Day. A Whole Lot of Memories.',
    caption:
      "Who said a one-day trip couldn't become a whole memory?\nWe made Gurgaon happen, and I'm so glad we did. The saucy fries at Ambience Mall. That waffle. The little moments between all the exploring.\nAnd the ride back... Sitting close on the bus, stealing kisses and hugs, making even the journey feel like somewhere I wanted to stay a little longer.\nIt was just a day. But it was ours. And I would happily do it all over again.",
    subMedia: [
      {
        id: 'ggn-mall',
        label: 'Ambience Mall',
        dateLabel: '15 Dec 2026 · Gurgaon',
        caption: 'Wandering around Ambience Mall together.',
        imagePath: '/media/memories/gurgaon-01.webp',
      },
      {
        id: 'ggn-mall-02',
        label: 'Coffee Cafe <3',
        dateLabel: '15 Dec 2026 · Gurgaon',
        caption: 'Warm coffee break and cosy café vibes.',
        imagePath: '/media/memories/gurgaon-mall-02.webp',
      },
      {
        id: 'ggn-mall-03',
        label: 'Menuu !!',
        dateLabel: '15 Dec 2026 · Gurgaon',
        caption: 'Picking out all our favourites from the menu.',
        imagePath: '/media/memories/gurgaon-mall-03.webp',
      },
      {
        id: 'ggn-cappuccino',
        label: 'Cappuccino',
        dateLabel: '15 Dec 2026 · Gurgaon',
        caption: 'not so good? aww still.. made a memory !! as not every hot thing be as good as my Palak ji <3 naa !!',
        imagePath: '/media/memories/gurgaon-cappuccino.webp',
      },
      {
        id: 'ggn-waffle',
        label: 'Sweetheart pouring herself in<3',
        dateLabel: '15 Dec 2026 · Gurgaon',
        caption: 'Sweetest little moment mid-adventure.',
        imagePath: '/media/memories/gurgaon-waffle.mp4',
      },
      {
        id: 'ggn-bus',
        label: 'The Bus Ride Back',
        dateLabel: '16 Dec 2026 · Midnight',
        caption: 'Sitting close on the bus, stealing kisses and hugs.',
        imagePath: '/media/memories/gurgaon-bus.mp4',
        videoPath: '/media/memories/gurgaon-bus.mp4',
      },
      {
        id: 'ggn-extra-01',
        label: 'Exploring Together',
        dateLabel: '15 Dec 2026 · Gurgaon',
        caption: 'All the little in-between moments from our one-day trip.',
        imagePath: '/media/memories/gurgaon-02.MP4',
      },
      {
        id: 'ggn-extra-02',
        label: 'Just Us in Gurgaon',
        dateLabel: '15 Dec 2026 · Gurgaon',
        caption: 'Smiling through every stop of our spontaneous adventure.',
        imagePath: '/media/memories/gurgaon-03.MP4',
      },
    ],
  },
  {
    id: 'mem-park-date',
    dateLabel: 'Chapter 08 · Park Date',
    title: 'Us Being Us <3',
    caption:
      'A quiet afternoon in the park with nowhere else to be—just slow walks, candid laughs, silly poses, and soaking in the golden hour together.',
    handwritten: 'No rush, no distractions... just us being us. <3',
    subMedia: [
      {
        id: 'park-01',
        label: 'A Proposal in the Sunshine ♡',
        dateLabel: 'Park Date',
        caption: 'Down on one knee under the warm golden sun—asking for forever with you.',
        imagePath: '/media/memories/park-date-01.MP4',
      },
      {
        id: 'park-02',
        label: 'Our Iconic Pose',
        dateLabel: 'Park Date',
        caption: 'That signature us frame—pure comfort, big smiles, and a little bit of magic.',
        imagePath: '/media/memories/park-date-02.webp',
      },
      {
        id: 'park-03',
        label: 'Us Being Us <3',
        dateLabel: 'Park Date',
        caption: 'Our favourite unfiltered, chaotic, comfortable energy.',
        imagePath: '/media/memories/park-date-03.mp4',
      },
      {
        id: 'park-04',
        label: 'Silly Little Poses',
        dateLabel: 'Park Date',
        caption: 'Making faces for the camera and stealing a kiss in between.',
        imagePath: '/media/memories/park-date-04.MP4',
      },
      {
        id: 'park-05',
        label: 'Your Smile in Golden Hour',
        dateLabel: 'Park Date',
        caption: 'That soft evening light hitting my favourite person.',
        imagePath: '/media/memories/park-date-05.webp',
      },
      {
        id: 'park-06',
        label: 'Wishing Time Would Pause',
        dateLabel: 'Park Date',
        caption: 'Never wanting the evening or the walk back to end.',
        imagePath: '/media/memories/park-date-06.webp',
      },
    ],
  },
];

const NICKNAME_ENTRIES = [
  { term: 'Mocha Shot', meaning: 'Yours truly. Obviously.', note: 'Always waiting for his Cappuccino.' },
  { term: 'Cappuccino', meaning: 'My favourite girl. My Palak.', note: 'Warm, sweet, and impossible to resist.' },
  { term: 'Malkin Ji', meaning: 'Because some titles are earned.', note: 'Official ruler of my heart & snacks.' },
  { term: 'Palak Ji', meaning: 'A little respect for the boss.', note: 'Said with extra affection every time.' },
  { term: 'SweetHeart', meaning: 'The name that still makes me smile.', note: 'My forever favourite.' },
  { term: 'I love uh', meaning: 'A sentence that needs absolutely no translation.', note: 'Today, tomorrow, and all of 2027.' },
];

const BOUQUET_STEP_LABELS = {
  1: 'Florist Worktable',
  2: 'Green Stems',
  3: 'Eucalyptus Foliage',
  4: 'Deep Red Roses',
  5: 'Rose Placement',
  6: 'Blush & Ivory Roses',
  7: "Baby's Breath",
  8: 'Stems Gathered',
  9: 'Ivory Wrapping',
  10: 'Burgundy Fold',
  11: 'Satin Ribbon',
  12: 'Hand-Tied Bow',
  13: 'Handwritten Tag',
  14: 'Ready for Palak ♡',
};

// =========================================================================
// 0. PERMANENT LOCAL MEDIA STORAGE (IndexedDB)
//    Persists photos, GIFs, looping videos, MP3 song, and .GLB across reloads
// =========================================================================
const MEDIA_DB_NAME = 'palak-2027-keepsake-db';
const MEDIA_STORE_NAME = 'media_blobs';

function openMediaDB() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(MEDIA_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(MEDIA_STORE_NAME)) {
        db.createObjectStore(MEDIA_STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveMediaBlob(key, file) {
  try {
    const db = await openMediaDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE_NAME, 'readwrite');
      tx.objectStore(MEDIA_STORE_NAME).put(
        {
          blob: file,
          type: file.type || '',
          name: file.name || '',
          savedAt: Date.now(),
        },
        key
      );
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    return false;
  }
}

async function loadMediaBlob(key) {
  try {
    const db = await openMediaDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(MEDIA_STORE_NAME, 'readonly');
      const req = tx.objectStore(MEDIA_STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

function isVideoPath(path = '') {
  return /\.(mp4|webm|mov|m4v|ogg)(\?.*)?$/i.test(path);
}

// =========================================================================
// 1. AMBIENT MUSIC HOOK & SHARED EDITORIAL UI COMPONENTS
// =========================================================================
function useAmbientMusic() {
  const [musicOn, setMusicOn] = useState(false);
  const [songTitle, setSongTitle] = useState('What Makes You Beautiful');
  const [customAudioUrl, setCustomAudioUrl] = useState(null);
  const [songSavedLocally, setSongSavedLocally] = useState(false);
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const stopSynthRef = useRef(null);

  const stopSynth = () => {
    if (stopSynthRef.current) {
      stopSynthRef.current();
      stopSynthRef.current = null;
    }
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSynth();
  };

  useEffect(() => {
    let active = true;
    let restoredUrl = null;

    loadMediaBlob('audio:what-makes-you-beautiful').then((record) => {
      if (!active || !record?.blob) return;
      restoredUrl = URL.createObjectURL(record.blob);
      setCustomAudioUrl(restoredUrl);
      setSongSavedLocally(true);
      if (record.name) {
        setSongTitle(record.name.replace(/\.[^/.]+$/, ''));
      }
    });

    return () => {
      active = false;
      stopAudio();
      if (restoredUrl) URL.revokeObjectURL(restoredUrl);
    };
  }, []);

  const startSynthFallback = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      ctxRef.current = ctxRef.current || new AudioContext();
      if (ctxRef.current.state === 'suspended') {
        ctxRef.current.resume();
      }
      const master = ctxRef.current.createGain();
      master.gain.value = 0.035;
      master.connect(ctxRef.current.destination);

      const freqs = [261.63, 329.63, 392.0, 493.88];
      const oscs = freqs.map((f, idx) => {
        const osc = ctxRef.current.createOscillator();
        const gain = ctxRef.current.createGain();
        osc.type = 'sine';
        osc.frequency.value = f;
        gain.gain.value = 0.25 / (idx + 1);
        osc.connect(gain);
        gain.connect(master);
        osc.start();
        return osc;
      });

      stopSynthRef.current = () => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {
            // ignore already stopped oscillator
          }
        });
      };
      setMusicOn(true);
    } catch {
      setMusicOn(false);
    }
  };

  const playTrack = async (srcOverride) => {
    const src = srcOverride || customAudioUrl || mediaUrl('/media/audio/what-makes-you-beautiful.mp3');
    stopSynth();

    try {
      if (!audioRef.current || audioRef.current.dataset.src !== src) {
        if (audioRef.current) audioRef.current.pause();
        const audio = new Audio(src);
        audio.dataset.src = src;
        audio.loop = true;
        audio.volume = 0.55;
        audioRef.current = audio;
      }
      await audioRef.current.play();
      setMusicOn(true);
    } catch {
      startSynthFallback();
    }
  };

  const toggle = () => {
    if (!musicOn) {
      playTrack();
    } else {
      stopAudio();
      setMusicOn(false);
    }
  };

  const loadAudioFile = async (file) => {
    if (!file) return;
    if (customAudioUrl) URL.revokeObjectURL(customAudioUrl);
    const blobUrl = URL.createObjectURL(file);
    setCustomAudioUrl(blobUrl);
    setSongTitle(file.name.replace(/\.[^/.]+$/, '') || 'What Makes You Beautiful');
    setSongSavedLocally(true);
    await saveMediaBlob('audio:what-makes-you-beautiful', file);
    playTrack(blobUrl);
  };

  return { musicOn, toggle, loadAudioFile, songTitle, songSavedLocally, playTrack };
}

function DriftingPetals({ count = 16, reducedMotion = false }) {
  if (reducedMotion) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => {
        const left = `${(i * 19 + 7) % 96}%`;
        const delay = `${(i * 1.15) % 8}s`;
        const duration = `${9 + (i % 6) * 1.4}s`;
        const size = 10 + (i % 4) * 3;
        return (
          <span
            key={i}
            className="petal-drift absolute -top-6 rounded-tl-full rounded-br-full bg-[#D9B5B1]/55"
            style={{
              left,
              width: `${size}px`,
              height: `${size + 4}px`,
              animationDelay: delay,
              animationDuration: duration,
            }}
          />
        );
      })}
    </div>
  );
}

function GlobalAmbientMotion({ reducedMotion = false }) {
  if (reducedMotion) return null;

  const items = [
    { symbol: '♡', left: '4%', dur: '16s', delay: '0s', size: '18px', depth: '0.42', drift: '42px', blur: '0px' },
    { symbol: '🌹', left: '12%', dur: '21s', delay: '3.2s', size: '16px', depth: '0.32', drift: '-36px', blur: '0.5px' },
    { symbol: '✨', left: '21%', dur: '15s', delay: '1.4s', size: '14px', depth: '0.45', drift: '30px', blur: '0px' },
    { symbol: '❤️', left: '31%', dur: '19s', delay: '5.5s', size: '14px', depth: '0.28', drift: '-44px', blur: '0.8px' },
    { symbol: '☕', left: '42%', dur: '23s', delay: '2.1s', size: '15px', depth: '0.26', drift: '38px', blur: '0.6px' },
    { symbol: '♡', left: '53%', dur: '17s', delay: '7.0s', size: '20px', depth: '0.38', drift: '-30px', blur: '0px' },
    { symbol: '✨', left: '64%', dur: '14s', delay: '0.8s', size: '15px', depth: '0.44', drift: '34px', blur: '0px' },
    { symbol: '🌹', left: '74%', dur: '22s', delay: '4.6s', size: '17px', depth: '0.3', drift: '-42px', blur: '0.5px' },
    { symbol: '🫶🏻', left: '83%', dur: '20s', delay: '6.3s', size: '15px', depth: '0.28', drift: '28px', blur: '0.4px' },
    { symbol: '♡', left: '92%', dur: '18s', delay: '2.8s', size: '19px', depth: '0.4', drift: '-35px', blur: '0px' },
    { symbol: '🍫', left: '27%', dur: '25s', delay: '9.2s', size: '14px', depth: '0.24', drift: '40px', blur: '0.7px' },
    { symbol: '❤️', left: '69%', dur: '19s', delay: '8.4s', size: '13px', depth: '0.3', drift: '-28px', blur: '0.4px' },
  ];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      style={{ perspective: '900px' }}
      aria-hidden="true"
    >
      {items.map((item, idx) => (
        <span
          key={idx}
          className="ambient-3d-drop absolute -top-10 select-none text-[#702C3C]"
          style={{
            left: item.left,
            fontSize: item.size,
            opacity: item.depth,
            filter: item.blur !== '0px' ? `blur(${item.blur})` : undefined,
            '--drift-x': item.drift,
            animationDuration: item.dur,
            animationDelay: item.delay,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}

function EditorialMedia({
  imagePath,
  slotId,
  label = 'Memory Frame',
  aspectClass = 'aspect-[4/3]',
  fitMode = 'cover',
  className = '',
  onExpand,
}) {
  const storageKey = `media:${slotId || imagePath || label}`;
  const [mediaFailed, setMediaFailed] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [customSrc, setCustomSrc] = useState(null);
  const [customIsVideo, setCustomIsVideo] = useState(false);
  const [naturalAspect, setNaturalAspect] = useState(null);
  const [cursorFx, setCursorFx] = useState({ active: false, x: 50, y: 50, rx: 0, ry: 0 });
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);
  const retryTimerRef = useRef(null);

  useEffect(() => {
    setMediaFailed(false);
    setRetryCount(0);
    setNaturalAspect(null);
    return () => clearTimeout(retryTimerRef.current);
  }, [imagePath]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setShouldLoad(visible);
      },
      { rootMargin: '350px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMediaError = () => {
    if (retryCount < 2) {
      clearTimeout(retryTimerRef.current);
      retryTimerRef.current = setTimeout(() => {
        setRetryCount((c) => c + 1);
      }, 1200 * (retryCount + 1));
    } else {
      setMediaFailed(true);
    }
  };

  useEffect(() => {
    let active = true;
    let objectUrl = null;

    loadMediaBlob(storageKey).then((record) => {
      if (!active || !record?.blob) return;
      objectUrl = URL.createObjectURL(record.blob);
      setCustomSrc(objectUrl);
      setCustomIsVideo(
        (record.type && record.type.startsWith('video/')) || isVideoPath(record.name || '')
      );
      setMediaFailed(false);
    });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [storageKey]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = ((py - 50) / 50) * -6;
    const ry = ((px - 50) / 50) * 6;
    setCursorFx({ active: true, x: px, y: py, rx, ry });
  };

  const handlePointerLeave = () => {
    setCursorFx({ active: false, x: 50, y: 50, rx: 0, ry: 0 });
  };

  const handlePickFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customSrc) URL.revokeObjectURL(customSrc);
    const nextUrl = URL.createObjectURL(file);
    const isVid = file.type.startsWith('video/') || isVideoPath(file.name);
    setCustomSrc(nextUrl);
    setCustomIsVideo(isVid);
    setMediaFailed(false);
    await saveMediaBlob(storageKey, file);
  };

  const resolvedSrc = customSrc || mediaUrl(imagePath);
  const renderAsVideo = customSrc ? customIsVideo : isVideoPath(imagePath);

  useEffect(() => {
    if (!shouldLoad || !renderAsVideo || mediaFailed) return;
    const el = containerRef.current;
    const vid = videoRef.current;
    if (!el || !vid || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (visible) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad, renderAsVideo, mediaFailed, resolvedSrc, retryCount]);
  const isAutoAspect = aspectClass === 'auto';
  const resolvedAspectClass = isAutoAspect ? '' : aspectClass;

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      data-memory-holder="true"
      onClick={onExpand}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onExpand?.();
        }
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        aspectRatio: isAutoAspect ? naturalAspect || '4 / 3' : undefined,
        transform: cursorFx.active
          ? `perspective(720px) rotateX(${cursorFx.rx}deg) rotateY(${cursorFx.ry}deg) scale(1.015)`
          : 'perspective(720px) rotateX(0deg) rotateY(0deg) scale(1)',
        transition: cursorFx.active
          ? 'transform 0.14s ease-out, box-shadow 0.25s ease'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease',
      }}
      className={`group relative block w-full overflow-hidden rounded-xl border border-[#B69A72]/40 bg-[#EFE5DA] text-left cursor-pointer ${resolvedAspectClass} ${className}`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*,.gif"
        className="hidden"
        onClick={(e) => e.stopPropagation()}
        onChange={handlePickFile}
      />

      {!mediaFailed && resolvedSrc ? (
        shouldLoad ? (
        <>
          {renderAsVideo ? (
            <video
              ref={videoRef}
              key={`${resolvedSrc}-${retryCount}`}
              src={resolvedSrc}
              preload="metadata"
              autoPlay
              loop
              muted
              playsInline
              onLoadedMetadata={(e) => {
                const { videoWidth, videoHeight } = e.currentTarget;
                if (videoWidth && videoHeight) {
                  setNaturalAspect(`${videoWidth} / ${videoHeight}`);
                }
              }}
              onError={handleMediaError}
              className={
                fitMode === 'contain'
                  ? 'h-full w-full object-contain'
                  : 'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
              }
            />
          ) : (
            <img
              key={`${resolvedSrc}-${retryCount}`}
              src={resolvedSrc}
              alt={label}
              loading="lazy"
              onLoad={(e) => {
                const { naturalWidth, naturalHeight } = e.currentTarget;
                if (naturalWidth && naturalHeight) {
                  setNaturalAspect(`${naturalWidth} / ${naturalHeight}`);
                }
              }}
              onError={handleMediaError}
              className={
                fitMode === 'contain'
                  ? 'h-full w-full object-contain'
                  : 'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
              }
            />
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
            className="opacity-0 group-hover:opacity-100 focus:opacity-100 absolute top-2 right-2 z-20 inline-flex items-center gap-1 rounded-full bg-[#2A0E18]/80 backdrop-blur-sm border border-[#D9B5B1]/45 px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-[#F7F1EA] hover:bg-[#702C3C] transition cursor-pointer"
          >
            <Upload className="w-2.5 h-2.5" /> Swap
          </button>
        </>
        ) : (
          <div className="h-full w-full animate-pulse bg-[#EFE5DA]" />
        )
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7F1EA] via-[#EFE5DA] to-[#E9CECA]/45 p-4 text-center">
          <span className="text-[9px] uppercase tracking-[0.22em] text-[#702C3C]/80">{label}</span>
          <span className="font-invite-script text-xl sm:text-2xl text-[#461E2B] mt-1 leading-tight">
            Our Little Moment
          </span>
          {imagePath && (
            <span className="mt-1 max-w-full truncate text-[10px] text-[#21191B]/55">
              {imagePath}
            </span>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
            className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[#FCF9F5]/90 border border-[#B69A72]/55 px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-[#702C3C] hover:bg-[#702C3C] hover:text-[#FCF9F5] transition shadow-sm cursor-pointer"
          >
            <Upload className="w-2.5 h-2.5" /> Add Pic / GIF / Video
          </button>
        </div>
      )}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: cursorFx.active ? 1 : 0,
          background: `radial-gradient(circle 130px at ${cursorFx.x}% ${cursorFx.y}%, rgba(255, 246, 238, 0.42), rgba(217, 181, 177, 0.16) 45%, transparent 72%)`,
        }}
      />
    </div>
  );
}

function MemoryCursorFollower({ reducedMotion }) {
  const followerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    let rafId = null;
    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') {
        setVisible(false);
        return;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      const overHolder = Boolean(e.target?.closest?.('[data-memory-holder="true"]'));
      setVisible(overHolder);
    };

    const onPointerLeave = () => setVisible(false);

    const tick = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={followerRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[95] hidden sm:flex items-center justify-center rounded-full border border-[#702C3C]/70 bg-[#FCF9F5]/85 backdrop-blur-sm shadow-[0_8px_22px_rgba(70,30,43,0.28)] transition-opacity duration-200 ${
        visible ? 'opacity-100 w-10 h-10 scale-100' : 'opacity-0 w-6 h-6 scale-75'
      }`}
    >
      <span className="text-xs text-[#702C3C] leading-none">♡</span>
    </div>
  );
}

function LivingMemoryPolaroid({
  label,
  dateLabel,
  caption,
  imagePath,
  videoPath,
  aspectClass = 'aspect-[4/3]',
  tilt = '0deg',
  reducedMotion = false,
  onExpand,
}) {
  const [playingVideo, setPlayingVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <div
      style={{ '--base-tilt': tilt }}
      className={`relative rounded-sm bg-[#FCF9F5] p-3 pb-5 border border-[#B69A72]/45 shadow-xl transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 ${
        reducedMotion ? '' : 'polaroid-float'
      }`}
    >
      {playingVideo && videoPath && !videoFailed ? (
        <div className={`relative ${aspectClass} w-full overflow-hidden rounded-lg bg-[#21191B]`}>
          <video
            src={mediaUrl(videoPath)}
            poster={isVideoPath(imagePath) ? undefined : mediaUrl(imagePath)}
            controls
            autoPlay
            playsInline
            onError={() => setVideoFailed(true)}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={() => setPlayingVideo(false)}
            className="absolute top-2 right-2 rounded-full bg-[#21191B]/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#F7F1EA] cursor-pointer"
          >
            Loop
          </button>
        </div>
      ) : (
        <div className="relative">
          <EditorialMedia
            imagePath={imagePath}
            label={label}
            aspectClass={aspectClass}
            onExpand={onExpand}
          />
          {videoPath && !videoFailed && (
            <button
              type="button"
              onClick={() => setPlayingVideo(true)}
              aria-label={`Play ${label} video with sound`}
              className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#461E2B]/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[#F7F1EA] shadow-md hover:bg-[#702C3C] transition cursor-pointer"
            >
              <Play className="w-3 h-3" /> With Sound
            </button>
          )}
        </div>
      )}

      <div className="mt-3 px-1 text-center">
        {dateLabel && (
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#702C3C]/80">{dateLabel}</p>
        )}
        <p className="font-invite-script text-2xl text-[#461E2B] leading-tight mt-0.5">{label}</p>
        {caption && <p className="text-xs text-[#21191B]/72 mt-1 leading-snug">{caption}</p>}
      </div>
    </div>
  );
}

function OpeningInvitation({ reducedMotion, onEnter }) {
  const [stage, setStage] = useState('sealed');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const openTimerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(openTimerRef.current);
  }, []);

  const playUnsealSound = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const now = ctx.currentTime;

      const snapOsc = ctx.createOscillator();
      const snapGain = ctx.createGain();
      snapOsc.type = 'triangle';
      snapOsc.frequency.setValueAtTime(210, now);
      snapOsc.frequency.exponentialRampToValueAtTime(62, now + 0.075);
      snapGain.gain.setValueAtTime(0.001, now);
      snapGain.gain.linearRampToValueAtTime(0.16, now + 0.008);
      snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      snapOsc.connect(snapGain);
      snapGain.connect(ctx.destination);
      snapOsc.start(now);
      snapOsc.stop(now + 0.1);

      const duration = 0.58;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.08 * white) / 1.08;
        lastOut = output[i];
      }

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.Q.setValueAtTime(1.4, now);
      bandpass.frequency.setValueAtTime(850, now + 0.04);
      bandpass.frequency.exponentialRampToValueAtTime(2400, now + 0.32);
      bandpass.frequency.exponentialRampToValueAtTime(1100, now + 0.56);

      const paperGain = ctx.createGain();
      paperGain.gain.setValueAtTime(0.0001, now + 0.03);
      paperGain.gain.linearRampToValueAtTime(0.24, now + 0.14);
      paperGain.gain.linearRampToValueAtTime(0.16, now + 0.36);
      paperGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.58);

      noise.connect(bandpass);
      bandpass.connect(paperGain);
      paperGain.connect(ctx.destination);
      noise.start(now + 0.03);
      noise.stop(now + 0.6);

      [523.25, 659.25].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + 0.24 + i * 0.08);
        gain.gain.setValueAtTime(0.0001, now + 0.24 + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.022, now + 0.28 + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72 + i * 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + 0.24 + i * 0.08);
        osc.stop(now + 0.76 + i * 0.08);
      });
    } catch {
      // ignore audio restrictions
    }
  };

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    playUnsealSound();

    if (!reducedMotion) {
      setStage('opening');
      openTimerRef.current = setTimeout(() => {
        setStage('opened');
      }, 760);
    } else {
      setStage('opened');
    }
  };

  const handleRefold = () => {
    clearTimeout(openTimerRef.current);
    setStage('sealed');
  };

  const handlePointerMove = (e) => {
    if (reducedMotion || stage !== 'sealed') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    setTilt({ x: dy, y: dx });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="opening"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#2A0E18] text-[#F7F1EA] px-4 sm:px-6 pt-24 pb-16"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(116,44,62,0.58),rgba(46,16,27,0.94)_62%,rgba(22,7,13,1)_100%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(rgba(217,181,177,0.55) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <DriftingPetals count={18} reducedMotion={reducedMotion} />

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center text-center">
        <div
          className={`relative mb-4 flex items-center justify-center ${
            reducedMotion ? '' : 'rose-video-bloom'
          }`}
        >
          <div
            aria-hidden="true"
            className="absolute w-32 h-32 rounded-full bg-[#B84B63]/22 blur-2xl"
          />
          <svg
            viewBox="0 0 180 150"
            className={`relative w-28 h-24 sm:w-32 sm:h-28 drop-shadow-[0_14px_26px_rgba(0,0,0,0.48)] ${
              reducedMotion ? '' : 'rose-gentle-float'
            }`}
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="vidRoseOuter" cx="44%" cy="32%" r="68%">
                <stop offset="0%" stopColor="#B84B63" />
                <stop offset="52%" stopColor="#7A2B3F" />
                <stop offset="100%" stopColor="#3E1321" />
              </radialGradient>
              <radialGradient id="vidRoseMid" cx="48%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#CF6C82" />
                <stop offset="55%" stopColor="#8E354B" />
                <stop offset="100%" stopColor="#4B1726" />
              </radialGradient>
              <radialGradient id="vidRoseCore" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#F0C7CC" />
                <stop offset="55%" stopColor="#A5445B" />
                <stop offset="100%" stopColor="#5B1D2E" />
              </radialGradient>
              <linearGradient id="vidLeafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#54735D" />
                <stop offset="100%" stopColor="#263B2D" />
              </linearGradient>
            </defs>
            <path
              d="M72 95 C46 98, 28 84, 24 68 C46 70, 62 78, 72 95 Z"
              fill="url(#vidLeafGrad)"
              opacity="0.88"
            />
            <path
              d="M108 95 C134 98, 152 84, 156 68 C134 70, 118 78, 108 95 Z"
              fill="url(#vidLeafGrad)"
              opacity="0.88"
            />
            <circle cx="90" cy="74" r="46" fill="url(#vidRoseOuter)" />
            <ellipse cx="72" cy="74" rx="28" ry="34" fill="#632032" opacity="0.55" />
            <ellipse cx="108" cy="74" rx="28" ry="34" fill="#632032" opacity="0.55" />
            <circle cx="90" cy="73" r="33" fill="url(#vidRoseMid)" />
            <path
              d="M65 68 C68 44, 112 44, 115 68 C117 94, 63 94, 65 68 Z"
              fill="url(#vidRoseCore)"
              opacity="0.92"
            />
            <path
              d="M90 57 C103 57, 109 70, 103 81 C97 90, 82 91, 78 81 C74 71, 84 63, 93 69 C98 73, 95 80, 89 79"
              fill="none"
              stroke="#FAF0F1"
              strokeOpacity="0.72"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="space-y-2 mb-7">
          <p
            className={`text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#D9B5B1]/85 ${
              reducedMotion ? '' : 'hero-rise'
            }`}
            style={{ animationDelay: '0.4s' }}
          >
            A New Year 2027 Invitation
          </p>
          <h1
            className={`font-invite-serif text-4xl sm:text-[56px] leading-[1.08] tracking-[-0.01em] text-[#F7F1EA] ${
              reducedMotion ? '' : 'hero-rise'
            }`}
            style={{ animationDelay: '0.62s' }}
          >
            {OG_WISH_LETTER.outsideHeadline}{' '}
            <span className="italic text-[#E9CECA] block sm:inline">
              {OG_WISH_LETTER.outsideAccent}
            </span>
          </h1>
          <p
            className={`font-invite-script text-2xl sm:text-[30px] text-[#D9B5B1]/95 ${
              reducedMotion ? '' : 'hero-rise'
            }`}
            style={{ animationDelay: '0.86s' }}
          >
            {OG_WISH_LETTER.outsideSubtitle}
          </p>
        </div>

        <div
          className={`w-full flex justify-center ${reducedMotion ? '' : 'hero-rise'}`}
          style={{ animationDelay: '1.12s' }}
        >
          {stage !== 'opened' ? (
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              style={{ perspective: '1400px' }}
              className={`relative w-full max-w-[460px] transition-all duration-700 ease-out ${
                stage === 'opening' ? 'scale-[1.02] opacity-0 translate-y-4' : 'scale-100 opacity-100'
              }`}
            >
              <button
                type="button"
                onClick={handleOpenEnvelope}
                aria-label="Unseal love letter for Palak Ji"
                style={{
                  transform:
                    stage === 'opening'
                      ? 'rotateX(0deg) rotateY(0deg)'
                      : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transformStyle: 'preserve-3d',
                  transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="group relative block w-full aspect-[16/10] rounded-2xl text-left cursor-pointer focus:outline-none"
              >
                <div className="absolute inset-0 rounded-2xl overflow-hidden bg-gradient-to-b from-[#EDE1D2] to-[#DECBB6] border border-[#C9B399]/75 shadow-[0_32px_70px_-14px_rgba(0,0,0,0.72)]">
                  <div
                    className="absolute inset-0 opacity-35"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(45deg, rgba(112,44,60,0.06) 0px, rgba(112,44,60,0.06) 1px, transparent 1px, transparent 8px)',
                    }}
                  />

                  <div
                    className="absolute inset-x-5 top-4 bottom-3 rounded-xl bg-[#FCF9F5] border border-[#E5D7C6] shadow-md px-5 py-4 text-left transition-all duration-700 ease-out"
                    style={{
                      transform:
                        stage === 'opening' ? 'translateY(-36%) scale(1.02)' : 'translateY(8%)',
                      opacity: stage === 'opening' ? 1 : 0.92,
                      zIndex: 12,
                    }}
                  >
                    <p className="font-letter-script text-2xl text-[#702C3C]">
                      {OG_WISH_LETTER.salutation}
                    </p>
                    <p className="font-letter-body text-xs text-[#3A2B2E]/65 mt-1 line-clamp-2">
                      {OG_WISH_LETTER.paragraphs[0]}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-20 pointer-events-none"
                    style={{
                      background: 'linear-gradient(135deg, #EFE4D6 0%, #E3D2BE 100%)',
                      clipPath: 'polygon(0 0, 51% 52%, 0 100%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-20 pointer-events-none"
                    style={{
                      background: 'linear-gradient(225deg, #ECE0D1 0%, #DECDB8 100%)',
                      clipPath: 'polygon(100% 0, 49% 52%, 100% 100%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 z-20 pointer-events-none"
                    style={{
                      background: 'linear-gradient(180deg, #F6EDE2 0%, #E8D8C5 100%)',
                      clipPath: 'polygon(0 100%, 50% 47%, 100% 100%)',
                      filter: 'drop-shadow(0 -2px 6px rgba(42,14,24,0.12))',
                    }}
                  />
                </div>

                <div
                  style={{
                    transformOrigin: 'top center',
                    transformStyle: 'preserve-3d',
                    transform: stage === 'opening' ? 'rotateX(-168deg)' : 'rotateX(0deg)',
                    transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
                    zIndex: stage === 'opening' ? 8 : 30,
                  }}
                  className="absolute inset-x-0 top-0 h-[58%] pointer-events-none"
                >
                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      background: 'linear-gradient(180deg, #FAF4EC 0%, #ECDFCE 100%)',
                      clipPath: 'polygon(0 0, 100% 0, 50% 98%)',
                      borderTopLeftRadius: '1rem',
                      borderTopRightRadius: '1rem',
                    }}
                    className="absolute inset-0 drop-shadow-[0_6px_12px_rgba(42,14,24,0.18)]"
                  />
                  <span
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                    className="absolute top-4 sm:top-5 inset-x-0 text-center font-letter-script text-2xl sm:text-3xl text-[#461E2B]"
                  >
                    For Palak Ji ♡
                  </span>

                  <div
                    style={{
                      backfaceVisibility: 'hidden',
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateX(180deg)',
                      background: 'linear-gradient(180deg, #E5D4C1 0%, #F5ECE1 100%)',
                      clipPath: 'polygon(0 0, 100% 0, 50% 98%)',
                      borderTopLeftRadius: '1rem',
                      borderTopRightRadius: '1rem',
                    }}
                    className="absolute inset-0"
                  />
                </div>

                <div
                  className={`absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center transition-all duration-300 ${
                    stage === 'opening' ? 'opacity-0 scale-125' : 'opacity-100 scale-100'
                  }`}
                >
                  <div className="w-14 h-14 rounded-full bg-[radial-gradient(circle_at_35%_30%,#A8435A_0%,#7A2A3D_58%,#4A1624_100%)] p-1.5 shadow-[0_8px_18px_rgba(33,25,27,0.44),inset_0_1px_2px_rgba(255,255,255,0.3)] group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                    <div className="w-full h-full rounded-full border border-[#D9B5B1]/40 flex items-center justify-center bg-[#6D2537]/45">
                      <Heart className="w-4 h-4 fill-[#F4D9D5] text-[#F4D9D5]" />
                    </div>
                  </div>
                  <span className="mt-3.5 px-4 py-1.5 rounded-full bg-[#4A222E] text-[#F7F1EA] text-[9px] sm:text-[10px] uppercase tracking-[0.2em] shadow-[0_6px_14px_rgba(24,8,14,0.35)] whitespace-nowrap group-hover:bg-[#5E2838] transition-colors">
                    UNSEAL IT ♡ SWEETHEART... &lt;3
                  </span>
                </div>
              </button>
            </div>
          ) : (
            <div className="paper-unfold-real relative w-full max-w-[565px] rounded-xl bg-[#FDF9F2] text-[#2B1B1F] border border-[#DCCBB6] shadow-[0_34px_85px_-14px_rgba(0,0,0,0.72),0_0_0_1px_rgba(255,255,255,0.5)_inset] text-left overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(138,108,82,0.12) 0.7px, transparent 0.7px), linear-gradient(180deg, rgba(255,255,255,0.55) 0%, transparent 48%, rgba(112,44,60,0.045) 50%, transparent 52%, rgba(182,154,114,0.08) 100%)',
                  backgroundSize: '14px 14px, 100% 100%',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.045] select-none"
              >
                <span className="font-letter-script text-[160px] text-[#702C3C] -rotate-12">
                  P &amp; A
                </span>
              </div>

              <div className="relative z-10 flex items-center justify-between px-6 sm:px-9 py-4 border-b border-[#E5D7C6]/85 bg-[#F8F1E7]/75">
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#702C3C]/85 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#702C3C]" />
                  UNSEALED · 31 DEC 2026
                </span>
                <button
                  type="button"
                  onClick={handleRefold}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2E5DD] border border-[#D9B5B1]/65 text-[10px] uppercase tracking-[0.16em] text-[#702C3C] hover:bg-[#E7D3C7] transition cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Fold Letter
                </button>
              </div>

              <div className="relative z-10 max-h-[365px] sm:max-h-[400px] overflow-y-auto px-7 sm:px-11 py-7 space-y-4">
                <h2 className="ink-line font-letter-script text-4xl sm:text-[44px] text-[#702C3C] leading-tight">
                  {OG_WISH_LETTER.salutation}
                </h2>

                <div className="w-14 h-px bg-gradient-to-r from-[#B69A72] to-transparent" />

                <div className="space-y-4 font-letter-body text-[15.5px] sm:text-[17px] text-[#2E1C21]/92 leading-[1.82] tracking-[0.005em]">
                  {OG_WISH_LETTER.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="ink-line"
                      style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <p
                  className="ink-line font-invite-serif italic font-medium text-xl sm:text-[23px] text-[#702C3C] pt-2 leading-snug"
                  style={{ animationDelay: '0.68s' }}
                >
                  {OG_WISH_LETTER.closing}
                </p>

                <div
                  className="ink-line pt-2 flex flex-col items-end"
                  style={{ animationDelay: '0.82s' }}
                >
                  <p className="font-letter-script text-3xl sm:text-4xl text-[#5D1E2E] leading-none">
                    — Yours, Mocha Shot
                  </p>
                  <span className="mt-1.5 w-28 h-px bg-gradient-to-l from-[#B69A72]/75 to-transparent" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div
          className={`mt-7 flex flex-wrap items-center justify-center gap-3 ${
            reducedMotion ? '' : 'hero-rise'
          }`}
          style={{ animationDelay: '1.38s' }}
        >
          <button
            type="button"
            onClick={onEnter}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#FCF9F5] text-[#461E2B] text-xs font-medium uppercase tracking-[0.2em] shadow-[0_14px_35px_rgba(0,0,0,0.38)] hover:bg-[#E9CECA] hover:scale-[1.03] transition cursor-pointer"
          >
            LET'S GO BACK TO US ♡
          </button>

          {stage === 'opened' && (
            <button
              type="button"
              onClick={handleRefold}
              className="inline-flex items-center gap-1.5 px-6 py-3.5 rounded-full bg-[#3A1623]/80 border border-[#D9B5B1]/40 text-[#F7F1EA] text-xs uppercase tracking-[0.18em] hover:bg-[#5A2234] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> FOLD LETTER
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

// =========================================================================
// 2. PROCEDURAL THREE.JS 3D BOTANICAL BOUQUET STAGE + BLENDER .GLB LOADER
// =========================================================================
function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === 'true') {
        resolve();
      } else {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', reject, { once: true });
      }
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = 'true';
      resolve();
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function LazyThreeStage({ minHeightClass = 'min-h-[360px]', children }) {
  const [mounted, setMounted] = useState(false);
  const holderRef = useRef(null);

  useEffect(() => {
    if (mounted) return;
    const el = holderRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted]);

  if (mounted) return children;

  return (
    <div
      ref={holderRef}
      className={`w-full ${minHeightClass} rounded-2xl border border-[#B69A72]/30 bg-[#EFE5DA]/60 flex items-center justify-center text-xs uppercase tracking-[0.2em] text-[#461E2B]/60`}
    >
      Preparing 3D Stage...
    </div>
  );
}

function ActiveThreeStage({ minHeightClass = 'min-h-[360px]', preloadUrl = '', children }) {
  const [active, setActive] = useState(false);
  const holderRef = useRef(null);

  useEffect(() => {
    if (preloadUrl) {
      fetch(preloadUrl).catch(() => {});
    }
  }, [preloadUrl]);

  useEffect(() => {
    const el = holderRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        setActive(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: '350px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holderRef} className={active ? undefined : `w-full ${minHeightClass}`}>
      {active ? (
        children
      ) : (
        <div
          className={`w-full ${minHeightClass} rounded-2xl border border-[#B69A72]/30 bg-[#EFE5DA]/60 flex items-center justify-center text-xs uppercase tracking-[0.2em] text-[#461E2B]/60`}
        >
          Preparing 3D Stage...
        </div>
      )}
    </div>
  );
}

function ThreeBouquetStage({
  step,
  zoomed,
  reducedMotion,
  replayNonce = 0,
  onReplay,
  onStepChange,
  onGlbAssemblyStart,
}) {
  const mountRef = useRef(null);
  const assembleInputRef = useRef(null);
  const finalInputRef = useRef(null);
  const loadGlbRef = useRef(null);
  const playGlbAssemblyRef = useRef(null);
  const mixerRef = useRef(null);
  const actionsRef = useRef([]);
  const hasGlbAnimationsRef = useRef(false);
  const finishFallbackTimerRef = useRef(null);
  const blobUrlsRef = useRef([]);
  const lastReportedStepRef = useRef(step);
  const onStepChangeRef = useRef(onStepChange);
  onStepChangeRef.current = onStepChange;
  const onGlbAssemblyStartRef = useRef(onGlbAssemblyStart);
  onGlbAssemblyStartRef.current = onGlbAssemblyStart;

  const [webglReady, setWebglReady] = useState(false);
  const [modelMode, setModelMode] = useState('procedural');
  const [hasAssembleGlb, setHasAssembleGlb] = useState(false);
  const [hasFinalGlb, setHasFinalGlb] = useState(false);
  const [stageStatus, setStageStatus] = useState('idle');
  const [glbStatus, setGlbStatus] = useState('');
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const stateRef = useRef({ step, zoomed, reducedMotion, modelMode, hasAssembleGlb, hasFinalGlb, stageStatus });
  stateRef.current = { step, zoomed, reducedMotion, modelMode, hasAssembleGlb, hasFinalGlb, stageStatus };

  useEffect(() => {
    return () => {
      clearTimeout(finishFallbackTimerRef.current);
      blobUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      blobUrlsRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (replayNonce <= 0) return;
    if (!playGlbAssemblyRef.current?.() && stateRef.current.hasFinalGlb) {
      setModelMode('glb');
      setStageStatus('assembled');
    }
  }, [replayNonce]);

  useEffect(() => {
    let disposed = false;
    let animId = null;
    let renderer = null;
    let cleanupEvents = () => {};

    const initThree = async () => {
      try {
        if (!window.THREE) {
          await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
        }
        await loadScriptOnce(
          'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js'
        );
        await loadScriptOnce(
          'https://cdn.jsdelivr.net/npm/meshoptimizer@0.20.0/meshopt_decoder.js'
        );
      } catch {
        if (!disposed) setWebglReady(false);
        return;
      }

      if (disposed || !mountRef.current || !window.THREE) return;
      const THREE = window.THREE;
      const container = mountRef.current;
      const width = container.clientWidth || 500;
      const height = container.clientHeight || 460;

      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        setWebglReady(false);
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, width / height, 0.05, 100);
      camera.position.set(0, 1.1, 5.8);

      scene.add(new THREE.AmbientLight(0xfff6ef, 0.95));
      scene.add(new THREE.HemisphereLight(0xfff5ec, 0x6b4552, 0.75));

      const keyLight = new THREE.DirectionalLight(0xfff2e6, 1.35);
      keyLight.position.set(3.5, 6.5, 5);
      keyLight.castShadow = true;
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xf6dcd7, 0.7);
      fillLight.position.set(-4, 2.5, 3.5);
      scene.add(fillLight);

      const rimLight = new THREE.PointLight(0xe9ceca, 1.0, 16);
      rimLight.position.set(-3.5, 3.5, -4);
      scene.add(rimLight);

      const root = new THREE.Group();
      scene.add(root);

      const proceduralGroup = new THREE.Group();
      root.add(proceduralGroup);

      const glbAssembleGroup = new THREE.Group();
      glbAssembleGroup.visible = false;
      root.add(glbAssembleGroup);

      const glbFinalGroup = new THREE.Group();
      glbFinalGroup.visible = false;
      root.add(glbFinalGroup);

      const groups = {};
      for (let i = 1; i <= 14; i++) {
        groups[i] = new THREE.Group();
        proceduralGroup.add(groups[i]);
      }

      const table = new THREE.Mesh(
        new THREE.CylinderGeometry(2.2, 2.35, 0.16, 48),
        new THREE.MeshStandardMaterial({ color: 0xdecbb8, roughness: 0.85, metalness: 0.05 })
      );
      table.position.y = -2.05;
      table.receiveShadow = true;
      groups[1].add(table);

      const stemMat = new THREE.MeshStandardMaterial({ color: 0x3b5842, roughness: 0.72 });
      const stemPositions = [
        [0, 0],
        [-0.38, 0.18],
        [0.4, 0.12],
        [-0.26, -0.3],
        [0.32, -0.24],
        [0.05, 0.34],
        [-0.52, -0.05],
        [0.52, -0.02],
      ];
      stemPositions.forEach(([sx, sz]) => {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 2.6, 10), stemMat);
        stem.position.set(sx * 0.45, -0.55, sz * 0.45);
        stem.rotation.z = -sx * 0.42;
        stem.rotation.x = sz * 0.38;
        groups[2].add(stem);
      });

      const leafMat = new THREE.MeshStandardMaterial({
        color: 0x567562,
        roughness: 0.65,
        side: THREE.DoubleSide,
      });
      for (let b = 0; b < 8; b++) {
        const angle = (b / 8) * Math.PI * 2;
        const branch = new THREE.Group();
        for (let l = 0; l < 5; l++) {
          const leaf = new THREE.Mesh(new THREE.CircleGeometry(0.18 - l * 0.015, 16), leafMat);
          leaf.scale.set(1.2, 0.78, 1);
          leaf.position.set(
            Math.cos(angle) * (0.75 + l * 0.16),
            0.35 + l * 0.24,
            Math.sin(angle) * (0.65 + l * 0.12)
          );
          leaf.rotation.set(-0.4 + l * 0.1, angle, (l % 2 === 0 ? 1 : -1) * 0.45);
          branch.add(leaf);
        }
        groups[3].add(branch);
      }

      function createGardenRose(colorHex, innerHex, scale = 1, openFactor = 1) {
        const rose = new THREE.Group();
        const outerMat = new THREE.MeshStandardMaterial({
          color: colorHex,
          roughness: 0.52,
          metalness: 0.04,
          side: THREE.DoubleSide,
        });
        const innerMat = new THREE.MeshStandardMaterial({
          color: innerHex,
          roughness: 0.46,
          metalness: 0.04,
          side: THREE.DoubleSide,
        });

        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const p = new THREE.Mesh(
            new THREE.SphereGeometry(0.14, 14, 12, 0, Math.PI * 1.15, 0, Math.PI * 0.75),
            innerMat
          );
          p.position.set(Math.cos(a) * 0.05, 0.06, Math.sin(a) * 0.05);
          p.rotation.set(0.35, a, 0.25);
          rose.add(p);
        }
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * Math.PI * 2 + 0.2;
          const p = new THREE.Mesh(
            new THREE.SphereGeometry(0.21, 14, 12, 0, Math.PI * 1.05, 0, Math.PI * 0.72),
            i % 2 === 0 ? innerMat : outerMat
          );
          p.position.set(Math.cos(a) * 0.14 * openFactor, 0.02, Math.sin(a) * 0.14 * openFactor);
          p.rotation.set(0.65 * openFactor, a, 0.35);
          rose.add(p);
        }
        for (let i = 0; i < 11; i++) {
          const a = (i / 11) * Math.PI * 2;
          const p = new THREE.Mesh(
            new THREE.SphereGeometry(0.26, 14, 12, 0, Math.PI, 0, Math.PI * 0.68),
            outerMat
          );
          p.position.set(Math.cos(a) * 0.22 * openFactor, -0.05, Math.sin(a) * 0.22 * openFactor);
          p.rotation.set(0.95 * openFactor, a, 0.42);
          rose.add(p);
        }
        rose.scale.setScalar(scale);
        return rose;
      }

      const redSpecs = [
        { pos: [0, 1.15, 0.1], rot: [0.1, 0, 0], s: 1.08, open: 1.05 },
        { pos: [-0.62, 0.88, 0.38], rot: [0.35, -0.4, 0.35], s: 0.92, open: 0.96 },
        { pos: [0.64, 0.92, 0.34], rot: [0.3, 0.45, -0.32], s: 0.95, open: 1.0 },
        { pos: [0.05, 0.72, -0.52], rot: [-0.45, 0.2, 0.05], s: 0.9, open: 0.9 },
      ];
      redSpecs.forEach((r) => {
        const m = createGardenRose(0x6e2436, 0x4b1523, r.s, r.open);
        m.position.set(...r.pos);
        m.rotation.set(...r.rot);
        groups[4].add(m);
      });

      const softSpecs = [
        { pos: [-0.48, 1.18, -0.25], rot: [-0.2, -0.3, 0.3], s: 0.86, c: 0xe6c3be, ic: 0xd19c97 },
        { pos: [0.52, 1.18, -0.22], rot: [-0.2, 0.3, -0.3], s: 0.88, c: 0xf6efe7, ic: 0xe7d4c4 },
        { pos: [-0.08, 0.72, 0.65], rot: [0.58, 0.08, 0.1], s: 0.85, c: 0xf7f1ea, ic: 0xe9ceca },
        { pos: [-0.88, 0.56, -0.05], rot: [0.1, -0.6, 0.55], s: 0.78, c: 0xe9ceca, ic: 0xcf9b96 },
        { pos: [0.88, 0.58, -0.06], rot: [0.1, 0.6, -0.55], s: 0.8, c: 0xf4ebe1, ic: 0xd9b5b1 },
      ];
      softSpecs.forEach((r) => {
        const m = createGardenRose(r.c, r.ic, r.s, 0.98);
        m.position.set(...r.pos);
        m.rotation.set(...r.rot);
        groups[6].add(m);
      });

      const bbMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
      for (let i = 0; i < 42; i++) {
        const a = (i / 42) * Math.PI * 2 * 3;
        const rad = 0.75 + (i % 5) * 0.14;
        const tiny = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), bbMat);
        tiny.position.set(
          Math.cos(a) * rad,
          0.65 + (i % 6) * 0.15,
          Math.sin(a) * rad * 0.85
        );
        groups[7].add(tiny);
      }

      const ivoryWrap = new THREE.Mesh(
        new THREE.ConeGeometry(1.38, 2.55, 32, 1, true),
        new THREE.MeshStandardMaterial({
          color: 0xf7f1ea,
          roughness: 0.78,
          side: THREE.DoubleSide,
        })
      );
      ivoryWrap.rotation.x = Math.PI;
      ivoryWrap.position.y = -0.32;
      groups[9].add(ivoryWrap);

      const burgWrap = new THREE.Mesh(
        new THREE.ConeGeometry(1.34, 2.38, 32, 1, true, 0.4, Math.PI * 1.1),
        new THREE.MeshStandardMaterial({
          color: 0x702c3c,
          roughness: 0.62,
          side: THREE.DoubleSide,
        })
      );
      burgWrap.rotation.x = Math.PI;
      burgWrap.position.set(0, -0.35, -0.02);
      groups[10].add(burgWrap);

      const ribbonMat = new THREE.MeshStandardMaterial({
        color: 0xb69a72,
        roughness: 0.32,
        metalness: 0.28,
      });
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.065, 14, 36), ribbonMat);
      band.rotation.x = Math.PI / 2;
      band.position.y = -0.92;
      groups[11].add(band);

      const bowL = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.048, 12, 24), ribbonMat);
      bowL.position.set(-0.22, -0.92, 0.48);
      bowL.rotation.set(0.2, 0.4, 0.35);
      const bowR = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.048, 12, 24), ribbonMat);
      bowR.position.set(0.22, -0.92, 0.48);
      bowR.rotation.set(0.2, -0.4, -0.35);
      const knot = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 14, 14),
        new THREE.MeshStandardMaterial({ color: 0x702c3c, roughness: 0.38 })
      );
      knot.position.set(0, -0.92, 0.5);
      groups[12].add(bowL, bowR, knot);

      const seekMixerToStart = () => {
        const mixer = mixerRef.current;
        const actions = actionsRef.current;
        if (!mixer || actions.length === 0) return;
        mixer.stopAllAction();
        actions.forEach((action) => {
          action.reset();
          action.setLoop(THREE.LoopOnce, 1);
          action.clampWhenFinished = true;
          action.paused = true;
          action.play();
        });
        mixer.update(0);
      };

      const finishBouquetAssembly = () => {
        clearTimeout(finishFallbackTimerRef.current);
        if (disposed) return;
        const actions = actionsRef.current;
        const allDone =
          actions.length === 0 ||
          actions.every((a) => {
            const dur = a.getClip()?.duration || 0;
            return dur === 0 || a.time >= dur - 0.05 || !a.isRunning();
          });
        if (!allDone) return;

        // Shift to the final Hello Kitty bouquet GLB once the 14-step assembly finishes
        if (glbFinalGroup.children.length > 0) {
          glbAssembleGroup.visible = false;
          glbFinalGroup.visible = true;
        }
        lastReportedStepRef.current = 14;
        onStepChangeRef.current?.(14);
        setStageStatus('assembled');
      };

      const playGlbAssembly = () => {
        const mixer = mixerRef.current;
        const actions = actionsRef.current;
        const { hasAssembleGlb: asmLoaded, hasFinalGlb: finalLoaded } = stateRef.current;

        if (!hasGlbAnimationsRef.current || !mixer || actions.length === 0) {
          // If no animated 14-step clip is available, show the final GLB instead of the old procedural bouquet
          if (finalLoaded) {
            onGlbAssemblyStartRef.current?.();
            setModelMode('glb');
            glbAssembleGroup.visible = false;
            glbFinalGroup.visible = true;
            lastReportedStepRef.current = 14;
            onStepChangeRef.current?.(14);
            setStageStatus('assembled');
            return true;
          }
          return false;
        }
        if (stateRef.current.stageStatus === 'assembling') {
          return true;
        }

        clearTimeout(finishFallbackTimerRef.current);
        onGlbAssemblyStartRef.current?.();
        lastReportedStepRef.current = 1;
        onStepChangeRef.current?.(1);
        setModelMode('glb');
        setStageStatus('assembling');

        glbFinalGroup.visible = false;
        glbAssembleGroup.visible = asmLoaded && glbAssembleGroup.children.length > 0;

        seekMixerToStart();
        let maxDuration = 6;
        actions.forEach((action) => {
          const clipDur = action.getClip()?.duration || 0;
          if (clipDur > maxDuration) maxDuration = clipDur;
          action.paused = false;
        });
        mixer.update(0);

        finishFallbackTimerRef.current = setTimeout(() => {
          finishBouquetAssembly();
        }, Math.max(6000, maxDuration * 1000) + 400);

        return true;
      };

      playGlbAssemblyRef.current = playGlbAssembly;

      const normalizeModel = (model, targetSize = 3.1) => {
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scaleFactor = targetSize / maxDim;

        model.scale.setScalar(scaleFactor);
        model.position.set(
          -center.x * scaleFactor,
          -center.y * scaleFactor + 0.15,
          -center.z * scaleFactor
        );

        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
      };

      const loadGlbModel = async (slot, url, label = 'Hello Kitty Bouquet', silentError = false, retry = 0) => {
        if (!THREE.GLTFLoader) return;
        const isFinalSlot = slot === 'final';
        const targetGroup = isFinalSlot ? glbFinalGroup : glbAssembleGroup;

        try {
          if (!silentError) setGlbStatus(`Decoding ${label}...`);
          if (window.MeshoptDecoder && window.MeshoptDecoder.ready) {
            await window.MeshoptDecoder.ready;
          }
          const loader = new THREE.GLTFLoader();
          if (window.MeshoptDecoder) {
            loader.setMeshoptDecoder(window.MeshoptDecoder);
          }

          loader.load(
            url,
            (gltf) => {
              if (disposed) return;
              while (targetGroup.children.length > 0) {
                targetGroup.remove(targetGroup.children[0]);
              }

              const model = gltf.scene;
              normalizeModel(model, 3.1);
              targetGroup.add(model);

              if (isFinalSlot) {
                setHasFinalGlb(true);
                setModelMode('glb');
                if (stateRef.current.stageStatus === 'assembled') {
                  glbAssembleGroup.visible = false;
                  glbFinalGroup.visible = true;
                }
              } else {
                clearTimeout(finishFallbackTimerRef.current);
                if (mixerRef.current) {
                  mixerRef.current.stopAllAction();
                  mixerRef.current = null;
                }
                actionsRef.current = [];
                hasGlbAnimationsRef.current = false;
                setStageStatus('idle');
                setHasAssembleGlb(true);
                setModelMode('glb');

                const clips = gltf.animations || [];
                if (clips.length > 0) {
                  const mixer = new THREE.AnimationMixer(model);
                  const actions = clips.map((clip) => {
                    const action = mixer.clipAction(clip);
                    action.setLoop(THREE.LoopOnce, 1);
                    action.clampWhenFinished = true;
                    action.paused = true;
                    return action;
                  });
                  mixer.addEventListener('finished', finishBouquetAssembly);
                  mixerRef.current = mixer;
                  actionsRef.current = actions;
                  hasGlbAnimationsRef.current = true;
                  seekMixerToStart();
                }
              }

              if (!silentError) setGlbStatus(`${label} loaded`);
            },
            undefined,
            () => {
              if (disposed) return;
              if (retry < 2) {
                setTimeout(() => {
                  if (!disposed) loadGlbModel(slot, url, label, silentError, retry + 1);
                }, 1500 * (retry + 1));
              } else if (!silentError) {
                setGlbStatus('Could not decode .glb — check file format.');
              }
            }
          );
        } catch {
          if (!silentError && !disposed) {
            setGlbStatus('Error initializing GLTF/Meshopt loader.');
          }
        }
      };

      loadGlbRef.current = loadGlbModel;

      loadMediaBlob('model:bouquet-glb').then((record) => {
        if (disposed) return;
        if (record?.blob) {
          const url = URL.createObjectURL(record.blob);
          blobUrlsRef.current.push(url);
          loadGlbModel(
            'assemble',
            url,
            record.name || '14-Step Hello Kitty Bouquet',
            true
          );
        } else {
          loadGlbModel('assemble', mediaUrl('/media/models/bouquet.glb'), '14-Step Hello Kitty Bouquet', true);
        }
      });

      loadMediaBlob('model:bouquet-final-glb').then((record) => {
        if (disposed) return;
        if (record?.blob) {
          const url = URL.createObjectURL(record.blob);
          blobUrlsRef.current.push(url);
          loadGlbModel(
            'final',
            url,
            record.name || 'Final Bouquet .GLB',
            true
          );
        } else {
          loadGlbModel('final', mediaUrl('/media/models/bouquet-final.glb'), 'Final Bouquet .GLB', true);
        }
      });

      let isDragging = false;
      let prevX = 0;
      let prevY = 0;
      let targetRotY = 0;
      let currentRotY = 0;
      let targetRotX = 0.08;
      let currentRotX = 0.08;

      const onDown = (e) => {
        isDragging = true;
        prevX = e.clientX || (e.touches && e.touches[0]?.clientX) || 0;
        prevY = e.clientY || (e.touches && e.touches[0]?.clientY) || 0;
      };
      const onMove = (e) => {
        if (!isDragging) return;
        const cx = e.clientX || (e.touches && e.touches[0]?.clientX) || 0;
        const cy = e.clientY || (e.touches && e.touches[0]?.clientY) || 0;
        targetRotY += (cx - prevX) * 0.01;
        targetRotX = Math.max(-0.55, Math.min(0.65, targetRotX + (cy - prevY) * 0.006));
        prevX = cx;
        prevY = cy;
      };
      const onUp = () => {
        isDragging = false;
      };
      const onResize = () => {
        if (!mountRef.current || !renderer) return;
        const w = mountRef.current.clientWidth || 500;
        const h = mountRef.current.clientHeight || 460;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const dom = renderer.domElement;
      dom.addEventListener('mousedown', onDown);
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
      dom.addEventListener('touchstart', onDown, { passive: true });
      window.addEventListener('touchmove', onMove, { passive: true });
      window.addEventListener('touchend', onUp);
      window.addEventListener('resize', onResize);

      cleanupEvents = () => {
        dom.removeEventListener('mousedown', onDown);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
        dom.removeEventListener('touchstart', onDown);
        window.removeEventListener('touchmove', onMove);
        window.removeEventListener('touchend', onUp);
        window.removeEventListener('resize', onResize);
      };

      setWebglReady(true);

      const clock = new THREE.Clock();
      const animate = () => {
        if (disposed) return;
        animId = requestAnimationFrame(animate);
        const delta = Math.min(clock.getDelta(), 0.05);
        const t = clock.getElapsedTime();
        const {
          step: curStep,
          zoomed: curZoom,
          reducedMotion: rm,
          modelMode: curMode,
          hasAssembleGlb: asmLoaded,
          hasFinalGlb: finalLoaded,
          stageStatus: curStatus,
        } = stateRef.current;

        const showingGlb = curMode === 'glb' && (asmLoaded || finalLoaded);
        proceduralGroup.visible = !showingGlb;

        if (showingGlb) {
          if (curStatus === 'assembled' && finalLoaded) {
            glbAssembleGroup.visible = false;
            glbFinalGroup.visible = true;
          } else {
            glbAssembleGroup.visible = asmLoaded;
            glbFinalGroup.visible = false;
          }
          if (mixerRef.current && curStatus === 'assembling') {
            mixerRef.current.update(delta);
            const actions = actionsRef.current;
            if (actions.length > 0) {
              let maxDur = 0;
              let maxTime = 0;
              for (let i = 0; i < actions.length; i++) {
                const dur = actions[i].getClip()?.duration || 0;
                if (dur > maxDur) maxDur = dur;
                if (actions[i].time > maxTime) maxTime = actions[i].time;
              }
              if (maxDur > 0) {
                const progress = Math.max(0, Math.min(1, maxTime / maxDur));
                const nextStep = Math.min(14, Math.max(1, 1 + Math.floor(progress * 13)));
                if (nextStep !== lastReportedStepRef.current) {
                  lastReportedStepRef.current = nextStep;
                  onStepChangeRef.current?.(nextStep);
                }
              }
            }
          }
        } else {
          glbAssembleGroup.visible = false;
          glbFinalGroup.visible = false;
          for (let i = 1; i <= 14; i++) {
            const active = curStep >= i;
            groups[i].visible = active;
            if (active) {
              groups[i].scale.lerp(new THREE.Vector3(1, 1, 1), 0.14);
            } else {
              groups[i].scale.set(0.01, 0.01, 0.01);
            }
          }
        }

        if (!isDragging && !rm) {
          // Gentle, unhurried 360 spin once assembled
          targetRotY += showingGlb && curStatus === 'assembled' ? 0.0035 : 0.002;
        }
        currentRotY += (targetRotY - currentRotY) * 0.08;
        currentRotX += (targetRotX - currentRotX) * 0.08;
        root.rotation.y = currentRotY;
        root.rotation.x = currentRotX;
        root.position.y = rm ? 0 : Math.sin(t * 1.4) * 0.05;

        const targetZ = curZoom ? 3.85 : 5.8;
        const targetY = curZoom ? 0.95 : 1.1;
        camera.position.z += (targetZ - camera.position.z) * 0.08;
        camera.position.y += (targetY - camera.position.y) * 0.08;
        camera.lookAt(0, 0.15, 0);

        renderer.render(scene, camera);
      };
      animate();
    };

    initThree();

    return () => {
      disposed = true;
      clearTimeout(finishFallbackTimerRef.current);
      if (animId) cancelAnimationFrame(animId);
      cleanupEvents();
      if (mixerRef.current) {
        mixerRef.current.stopAllAction();
        mixerRef.current = null;
      }
      if (renderer) {
        renderer.dispose();
      }
    };
  }, []);

  const handleGlbFile = async (slot, file) => {
    if (!file || !loadGlbRef.current) return;
    const dbKey = slot === 'final' ? 'model:bouquet-final-glb' : 'model:bouquet-glb';
    await saveMediaBlob(dbKey, file);
    const blobUrl = URL.createObjectURL(file);
    blobUrlsRef.current.push(blobUrl);
    loadGlbRef.current(slot, blobUrl, file.name, false);
  };

  return (
    <div
      className="relative h-[430px] sm:h-[500px] rounded-3xl bg-[radial-gradient(circle_at_50%_32%,#FCF9F5_0%,#EFE5DA_66%,#DFCFC0_100%)] border border-[#B69A72]/50 shadow-[0_28px_70px_-24px_rgba(33,25,27,0.28)] overflow-hidden flex items-center justify-center select-none transition-colors"
    >
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {!webglReady && (
        <div
          className="absolute inset-0 flex items-center justify-center transition-transform duration-500"
          style={{ transform: zoomed ? 'scale(1.22)' : 'scale(1)' }}
        >
          <svg viewBox="0 0 380 460" className="w-[310px] h-[380px] drop-shadow-xl">
            {step >= 2 && (
              <path
                d="M190 410 L145 225 M190 410 L172 200 M190 410 L190 185 M190 410 L212 205 M190 410 L236 230"
                stroke="#3D5A45"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
              />
            )}
            {step >= 3 && (
              <g fill="#5C7A67" opacity="0.92">
                <ellipse cx="105" cy="215" rx="18" ry="10" transform="rotate(-35 105 215)" />
                <ellipse cx="122" cy="188" rx="19" ry="10" transform="rotate(-22 122 188)" />
                <ellipse cx="275" cy="215" rx="18" ry="10" transform="rotate(35 275 215)" />
                <ellipse cx="258" cy="188" rx="19" ry="10" transform="rotate(22 258 188)" />
              </g>
            )}
            {step >= 4 && (
              <g>
                <circle cx="190" cy="152" r="42" fill="#5A1D2C" />
                <circle cx="190" cy="152" r="28" fill="#702C3C" />
                <circle cx="132" cy="188" r="34" fill="#5A1D2C" />
                <circle cx="248" cy="186" r="35" fill="#5A1D2C" />
              </g>
            )}
            {step >= 6 && (
              <g>
                <circle cx="154" cy="132" r="29" fill="#E9CECA" />
                <circle cx="228" cy="136" r="29" fill="#F7F1EA" stroke="#E9CECA" strokeWidth="2" />
              </g>
            )}
            {step >= 7 && (
              <g fill="#FFFFFF" opacity="0.95">
                <circle cx="96" cy="156" r="4" />
                <circle cx="282" cy="154" r="4" />
                <circle cx="190" cy="96" r="4" />
              </g>
            )}
            {step >= 9 && (
              <path
                d="M84 220 L152 405 L228 405 L296 220 L190 268 Z"
                fill="#F7F1EA"
                stroke="#D9B5B1"
                strokeWidth="1.5"
              />
            )}
            {step >= 10 && (
              <g opacity="0.92">
                <path d="M84 220 L152 405 L190 405 L145 245 Z" fill="#702C3C" />
                <path d="M296 220 L228 405 L190 405 L235 245 Z" fill="#461E2B" />
              </g>
            )}
            {step >= 11 && <rect x="144" y="318" width="92" height="16" rx="6" fill="#B69A72" />}
            {step >= 12 && (
              <g>
                <path d="M190 326 C164 304, 146 316, 162 336 Z" fill="#D9B5B1" />
                <path d="M190 326 C216 304, 234 316, 218 336 Z" fill="#D9B5B1" />
                <circle cx="190" cy="326" r="7" fill="#702C3C" />
              </g>
            )}
          </svg>
        </div>
      )}

      {modelMode === 'glb' && (hasAssembleGlb || hasFinalGlb) && stageStatus === 'idle' && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
          <button
            type="button"
            onClick={() => {
              if (onReplay) {
                onReplay();
              } else if (!playGlbAssemblyRef.current?.() && hasFinalGlb) {
                setModelMode('glb');
                setStageStatus('assembled');
              }
            }}
            className="pointer-events-auto group max-w-sm rounded-3xl bg-[#FCF9F5]/92 backdrop-blur-md border border-[#B69A72]/65 px-7 py-6 text-center shadow-[0_24px_60px_-16px_rgba(70,30,43,0.3)] hover:scale-[1.03] hover:bg-[#FCF9F5] transition-all duration-300 cursor-pointer space-y-2"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE5DA] border border-[#B69A72]/45 text-[10px] uppercase tracking-[0.22em] text-[#702C3C] font-sans-editorial">
              <Sparkles className="w-3 h-3" /> 2027 Surprise
            </span>
            <p className="font-invite-serif italic text-2xl sm:text-3xl text-[#461E2B] leading-snug">
              Tap to get your first surprise of 2027, Sweetheart !!
            </p>
            <p className="font-letter-script text-2xl text-[#702C3C]">
              Hand-tied with love ♡
            </p>
          </button>
        </div>
      )}

      {step >= 13 && (
        <div className="pointer-events-none absolute bottom-6 right-6 bg-[#FCF9F5]/95 border border-[#B69A72] px-4 py-2 rounded-lg shadow-lg rotate-3">
          <p className="font-invite-script text-xl text-[#461E2B] leading-none">
            For Palak ♡
          </p>
          <p className="text-[9px] uppercase tracking-[0.18em] text-[#702C3C]/80 mt-1">
            From Mocha Shot
          </p>
        </div>
      )}

      <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="px-3 py-1 rounded-full bg-[#FCF9F5]/88 backdrop-blur-sm border border-[#B69A72]/45 text-[10px] uppercase tracking-[0.18em] text-[#461E2B]">
          {modelMode === 'glb'
            ? stageStatus === 'assembled' && hasFinalGlb
              ? 'Final Hello Kitty .GLB · 360° Spin'
              : '14-Step Hello Kitty .GLB · Drag to Orbit'
            : webglReady
            ? '3D Studio · Drag to Orbit'
            : 'Botanical Studio View'}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            disabled={stageStatus === 'assembling'}
            onClick={() => {
              if (onReplay) {
                onReplay();
              } else if (!playGlbAssemblyRef.current?.() && hasFinalGlb) {
                setModelMode('glb');
                setStageStatus('assembled');
              }
            }}
            className="px-3 py-1.5 rounded-full bg-[#461E2B] text-[#F7F1EA] text-[10px] uppercase tracking-[0.14em] hover:bg-[#702C3C] transition cursor-pointer shadow-sm disabled:opacity-60"
          >
            {stageStatus === 'assembling'
              ? 'Assembling...'
              : stageStatus === 'assembled'
              ? 'Replay 14-Step ♡'
              : 'Assemble 14-Step ♡'}
          </button>
          <button
            type="button"
            onClick={() => {
              clearTimeout(finishFallbackTimerRef.current);
              if (mixerRef.current) {
                mixerRef.current.stopAllAction();
              }
              setModelMode('glb');
              setStageStatus('assembled');
            }}
            className="px-3 py-1.5 rounded-full bg-[#FCF9F5]/92 border border-[#B69A72]/50 text-[10px] uppercase tracking-[0.14em] text-[#461E2B] hover:bg-[#EFE5DA] transition cursor-pointer shadow-sm"
          >
            Ur First Bouquet of 2027 Love !!
          </button>
        </div>
      </div>

      {glbStatus && (
        <div className="pointer-events-none absolute bottom-5 left-5 px-3 py-1.5 rounded-full bg-[#461E2B]/88 text-[#F7F1EA] text-[10px] tracking-[0.12em] backdrop-blur-sm shadow">
          {glbStatus}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// 2B. INTERACTIVE 3D CHOCOLATE BOX -> CHOCOLATE .GLB STAGE (SWEET TREATS)
// =========================================================================
function ThreeChocolateStage({ opened, onToggle, reducedMotion }) {
  const mountRef = useRef(null);
  const boxInputRef = useRef(null);
  const chocoInputRef = useRef(null);
  const loadModelRef = useRef(null);
  const onToggleRef = useRef(onToggle);
  onToggleRef.current = onToggle;

  const [webglReady, setWebglReady] = useState(false);
  const [hasBoxGlb, setHasBoxGlb] = useState(false);
  const [hasChocoGlb, setHasChocoGlb] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const stateRef = useRef({ opened, reducedMotion, hasBoxGlb, hasChocoGlb });
  stateRef.current = { opened, reducedMotion, hasBoxGlb, hasChocoGlb };

  const spinKickRef = useRef(0);
  const prevOpenedRef = useRef(opened);
  useEffect(() => {
    if (prevOpenedRef.current !== opened) {
      spinKickRef.current += Math.PI * 0.65;
      prevOpenedRef.current = opened;
    }
  }, [opened]);

  useEffect(() => {
    if (!opened || hasChocoGlb || !webglReady || !loadModelRef.current) return;
    let active = true;
    loadMediaBlob('model:chocolate-glb').then((record) => {
      if (!active || !loadModelRef.current) return;
      if (record?.blob) {
        loadModelRef.current(
          'choco',
          URL.createObjectURL(record.blob),
          record.name || 'Chocolate .GLB',
          true
        );
      } else {
        loadModelRef.current('choco', mediaUrl('/media/models/chocolate.glb'), 'Chocolate', true);
      }
    });
    return () => {
      active = false;
    };
  }, [opened, hasChocoGlb, webglReady]);

  useEffect(() => {
    let disposed = false;
    let animId = null;
    let renderer = null;
    let cleanupEvents = () => {};

    const initThree = async () => {
      try {
        if (!window.THREE) {
          await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
        }
        await loadScriptOnce(
          'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js'
        );
        await loadScriptOnce(
          'https://cdn.jsdelivr.net/npm/meshoptimizer@0.20.0/meshopt_decoder.js'
        );
      } catch {
        if (!disposed) setWebglReady(false);
        return;
      }

      if (disposed || !mountRef.current || !window.THREE) return;
      const THREE = window.THREE;
      const container = mountRef.current;
      const width = container.clientWidth || 440;
      const height = container.clientHeight || 320;

      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        setWebglReady(false);
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, width / height, 0.05, 100);
      camera.position.set(0, 1.25, 4.7);

      scene.add(new THREE.AmbientLight(0xfff6ef, 1.0));
      scene.add(new THREE.HemisphereLight(0xfff5ec, 0x5c2c3a, 0.78));

      const keyLight = new THREE.DirectionalLight(0xfff2e6, 1.45);
      keyLight.position.set(3.5, 6, 4.5);
      keyLight.castShadow = true;
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xe9ceca, 1.1, 14);
      rimLight.position.set(-3.2, 3, -3.5);
      scene.add(rimLight);

      const root = new THREE.Group();
      scene.add(root);

      const boxContainer = new THREE.Group();
      root.add(boxContainer);

      const proceduralBox = new THREE.Group();
      boxContainer.add(proceduralBox);

      const burgundyMat = new THREE.MeshStandardMaterial({
        color: 0x6b2235,
        roughness: 0.45,
        metalness: 0.08,
      });
      const deepBurgundyMat = new THREE.MeshStandardMaterial({
        color: 0x461522,
        roughness: 0.4,
        metalness: 0.12,
      });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xc9a977,
        roughness: 0.28,
        metalness: 0.65,
      });

      const baseBox = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.68, 1.5), burgundyMat);
      baseBox.position.y = -0.1;
      proceduralBox.add(baseBox);

      const lidBox = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.22, 1.58), deepBurgundyMat);
      lidBox.position.y = 0.32;
      proceduralBox.add(lidBox);

      const ribbonX = new THREE.Mesh(new THREE.BoxGeometry(2.17, 0.92, 0.2), goldMat);
      ribbonX.position.y = -0.02;
      const ribbonZ = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.92, 1.61), goldMat);
      ribbonZ.position.y = -0.02;
      proceduralBox.add(ribbonX, ribbonZ);

      const bowL = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 12, 24), goldMat);
      bowL.position.set(-0.22, 0.54, 0);
      bowL.rotation.set(0.25, 0.2, 0.45);
      const bowR = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 12, 24), goldMat);
      bowR.position.set(0.22, 0.54, 0);
      bowR.rotation.set(0.25, -0.2, -0.45);
      const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 14), goldMat);
      bowKnot.position.set(0, 0.5, 0);
      proceduralBox.add(bowL, bowR, bowKnot);

      const glbBoxGroup = new THREE.Group();
      glbBoxGroup.visible = false;
      boxContainer.add(glbBoxGroup);

      const chocoContainer = new THREE.Group();
      chocoContainer.scale.set(0.001, 0.001, 0.001);
      chocoContainer.visible = false;
      root.add(chocoContainer);

      const proceduralChoco = new THREE.Group();
      chocoContainer.add(proceduralChoco);

      const darkChocoMat = new THREE.MeshStandardMaterial({
        color: 0x3b1e14,
        roughness: 0.26,
        metalness: 0.14,
      });
      const milkChocoMat = new THREE.MeshStandardMaterial({
        color: 0x542c1d,
        roughness: 0.24,
        metalness: 0.12,
      });

      const barBase = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.24, 1.32), darkChocoMat);
      barBase.position.y = -0.04;
      proceduralChoco.add(barBase);

      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4; c++) {
          const chunk = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.52), milkChocoMat);
          chunk.position.set(-0.76 + c * 0.51, 0.13, -0.3 + r * 0.6);
          proceduralChoco.add(chunk);
        }
      }

      const foilSleeve = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.34, 1.38), goldMat);
      foilSleeve.position.set(-0.78, 0.02, 0);
      proceduralChoco.add(foilSleeve);

      const wrapperBand = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.36, 1.4), burgundyMat);
      wrapperBand.position.set(-0.86, 0.02, 0);
      proceduralChoco.add(wrapperBand);

      const glbChocoGroup = new THREE.Group();
      glbChocoGroup.visible = false;
      chocoContainer.add(glbChocoGroup);

      const loadGlbForSlot = async (slot, url, label, silentError = false, retry = 0) => {
        if (!THREE.GLTFLoader) return;
        const targetGroup = slot === 'box' ? glbBoxGroup : glbChocoGroup;
        try {
          if (!silentError) setStatusMsg(`Decoding ${label}...`);
          if (window.MeshoptDecoder && window.MeshoptDecoder.ready) {
            await window.MeshoptDecoder.ready;
          }
          const loader = new THREE.GLTFLoader();
          if (window.MeshoptDecoder) {
            loader.setMeshoptDecoder(window.MeshoptDecoder);
          }

          loader.load(
            url,
            (gltf) => {
              if (disposed) return;
              while (targetGroup.children.length > 0) {
                targetGroup.remove(targetGroup.children[0]);
              }

              const model = gltf.scene;
              const box = new THREE.Box3().setFromObject(model);
              const size = box.getSize(new THREE.Vector3());
              const center = box.getCenter(new THREE.Vector3());
              const maxDim = Math.max(size.x, size.y, size.z) || 1;
              const scaleFactor = 2.45 / maxDim;

              model.scale.setScalar(scaleFactor);
              model.position.set(
                -center.x * scaleFactor,
                -center.y * scaleFactor,
                -center.z * scaleFactor
              );

              model.traverse((child) => {
                if (child.isMesh) {
                  child.castShadow = true;
                  child.receiveShadow = true;
                }
              });

              targetGroup.add(model);
              if (slot === 'box') {
                setHasBoxGlb(true);
              } else {
                setHasChocoGlb(true);
              }
              if (!silentError) setStatusMsg(`${label} loaded`);
            },
            undefined,
            () => {
              if (disposed) return;
              if (retry < 2) {
                setTimeout(() => {
                  if (!disposed) loadGlbForSlot(slot, url, label, silentError, retry + 1);
                }, 1500 * (retry + 1));
              } else if (!silentError) {
                setStatusMsg(`Could not decode ${label}`);
              }
            }
          );
        } catch {
          if (!silentError && !disposed) {
            setStatusMsg('Error initializing GLB loader');
          }
        }
      };

      loadModelRef.current = loadGlbForSlot;

      loadMediaBlob('model:chocolate-box-glb').then((record) => {
        if (disposed) return;
        if (record?.blob) {
          loadGlbForSlot('box', URL.createObjectURL(record.blob), record.name || 'Box .GLB', true);
        } else {
          loadGlbForSlot('box', mediaUrl('/media/models/chocolate-box.glb'), 'Chocolate Box', true);
        }
      });

      let isDragging = false;
      let downX = 0;
      let downY = 0;
      let movedDist = 0;
      let prevX = 0;
      let prevY = 0;
      let targetRotY = -0.35;
      let currentRotY = -0.35;
      let targetRotX = 0.28;
      let currentRotX = 0.28;

      let activePointerId = null;
      const onDown = (e) => {
        if (activePointerId !== null) return;
        activePointerId = e.pointerId ?? 'mouse';
        isDragging = true;
        const cx = e.clientX ?? 0;
        const cy = e.clientY ?? 0;
        downX = cx;
        downY = cy;
        prevX = cx;
        prevY = cy;
        movedDist = 0;
      };
      const onMove = (e) => {
        if (!isDragging || (e.pointerId ?? 'mouse') !== activePointerId) return;
        const cx = e.clientX ?? 0;
        const cy = e.clientY ?? 0;
        movedDist = Math.max(movedDist, Math.hypot(cx - downX, cy - downY));
        targetRotY += (cx - prevX) * 0.011;
        targetRotX = Math.max(-0.55, Math.min(0.75, targetRotX + (cy - prevY) * 0.007));
        prevX = cx;
        prevY = cy;
      };
      const onUp = (e) => {
        if (!isDragging || (e.pointerId ?? 'mouse') !== activePointerId) return;
        activePointerId = null;
        isDragging = false;
        if (movedDist < 16 && e.type !== 'pointercancel') {
          onToggleRef.current?.();
        }
      };
      const onResize = () => {
        if (!mountRef.current || !renderer) return;
        const w = mountRef.current.clientWidth || 440;
        const h = mountRef.current.clientHeight || 320;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const dom = renderer.domElement;
      dom.style.touchAction = 'pan-y';
      dom.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      window.addEventListener('resize', onResize);

      cleanupEvents = () => {
        dom.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        window.removeEventListener('resize', onResize);
      };

      setWebglReady(true);

      const clock = new THREE.Clock();
      const targetOne = new THREE.Vector3(1, 1, 1);
      const targetZero = new THREE.Vector3(0.001, 0.001, 0.001);

      const animate = () => {
        if (disposed) return;
        animId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        const {
          opened: isOpened,
          reducedMotion: rm,
          hasBoxGlb: boxGlbLoaded,
          hasChocoGlb: chocoGlbLoaded,
        } = stateRef.current;

        glbBoxGroup.visible = boxGlbLoaded;
        proceduralBox.visible = !boxGlbLoaded;
        glbChocoGroup.visible = chocoGlbLoaded;
        proceduralChoco.visible = !chocoGlbLoaded;

        boxContainer.scale.lerp(isOpened ? targetZero : targetOne, 0.14);
        boxContainer.visible = boxContainer.scale.x > 0.02;

        chocoContainer.scale.lerp(isOpened ? targetOne : targetZero, 0.14);
        chocoContainer.visible = chocoContainer.scale.x > 0.02;

        if (spinKickRef.current > 0.001) {
          const stepSpin = spinKickRef.current * 0.14;
          targetRotY += stepSpin;
          spinKickRef.current -= stepSpin;
        }

        if (!isDragging && !rm) {
          targetRotY += 0.0055;
        }
        currentRotY += (targetRotY - currentRotY) * 0.09;
        currentRotX += (targetRotX - currentRotX) * 0.09;
        root.rotation.y = currentRotY;
        root.rotation.x = currentRotX;
        root.position.y = rm ? 0 : Math.sin(t * 1.7) * 0.06;

        camera.lookAt(0, 0.05, 0);
        renderer.render(scene, camera);
      };
      animate();
    };

    initThree();

    return () => {
      disposed = true;
      if (animId) cancelAnimationFrame(animId);
      cleanupEvents();
      if (renderer) renderer.dispose();
    };
  }, []);

  const handleGlbUpload = async (slot, file) => {
    if (!file || !loadModelRef.current) return;
    const dbKey = slot === 'box' ? 'model:chocolate-box-glb' : 'model:chocolate-glb';
    await saveMediaBlob(dbKey, file);
    const blobUrl = URL.createObjectURL(file);
    loadModelRef.current(slot, blobUrl, file.name, false);
  };

  return (
    <div className="space-y-3">
      <div
        className="relative h-72 sm:h-80 rounded-2xl bg-[radial-gradient(circle_at_50%_35%,#FCF9F5_0%,#EFE5DA_68%,#DFCFC0_100%)] border border-[#B69A72]/45 overflow-hidden select-none transition-colors"
      >
        <div
          ref={mountRef}
          title={opened ? 'Click to wrap back into box' : 'Click to unwrap chocolate'}
          className="w-full h-full cursor-pointer active:cursor-grabbing"
        />

        <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-full bg-[#FCF9F5]/90 border border-[#B69A72]/45 text-[9px] uppercase tracking-[0.16em] text-[#461E2B]">
            {opened
              ? hasChocoGlb
                ? '3D Chocolate .GLB'
                : '3D Chocolate · Tap to Re-Box'
              : hasBoxGlb
              ? '3D Box .GLB · Tap to Open'
              : webglReady
              ? '3D Box · Tap to Unwrap'
              : '3D Chocolate Stage'}
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
          {statusMsg ? (
            <span className="px-2.5 py-1 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] tracking-[0.1em] backdrop-blur-sm">
              {statusMsg}
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-full bg-[#FCF9F5]/80 text-[#702C3C] text-[9px] uppercase tracking-[0.14em]">
              Drag to Orbit · Click to {opened ? 'Wrap' : 'Unwrap'}
            </span>
          )}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onToggle}
          className="px-6 py-2.5 rounded-full bg-[#461E2B] text-[#F7F1EA] text-xs uppercase tracking-[0.16em] hover:bg-[#702C3C] transition shadow cursor-pointer"
        >
          {opened ? 'Put Back in Gift Box' : 'Tap to Unwrap Chocolate ♡'}
        </button>
      </div>
    </div>
  );
}

// =========================================================================
// 2C. INTERACTIVE 3D PROMISE CAKE .GLB STAGE (ASSEMBLY GLB -> COMPLETED GLB)
// =========================================================================
function ThreeCakeStage({ cakeStage, onBake, reducedMotion }) {
  const mountRef = useRef(null);
  const assembleInputRef = useRef(null);
  const doneInputRef = useRef(null);
  const loadModelRef = useRef(null);
  const playGlbAssemblyRef = useRef(null);
  const mixerRef = useRef(null);
  const actionsRef = useRef([]);
  const hasGlbAnimationsRef = useRef(false);
  const particlesRef = useRef(null);
  const particleVelocitiesRef = useRef(null);
  const candleLightRef = useRef(null);
  const baseCandleIntensityRef = useRef(1.8);
  const finishFallbackTimerRef = useRef(null);
  const blobUrlsRef = useRef([]);
  const triggerCakeAssemblyRef = useRef(null);
  const onBakeRef = useRef(onBake);
  onBakeRef.current = onBake;

  const [webglReady, setWebglReady] = useState(false);
  const [hasAssembleGlb, setHasAssembleGlb] = useState(false);
  const [hasDoneGlb, setHasDoneGlb] = useState(false);
  const [stageStatus, setStageStatus] = useState('idle');
  const [showCompletionNote, setShowCompletionNote] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [isDraggingFile, setIsDraggingFile] = useState(false);

  const stateRef = useRef({ cakeStage, reducedMotion, hasAssembleGlb, hasDoneGlb, stageStatus });
  stateRef.current = { cakeStage, reducedMotion, hasAssembleGlb, hasDoneGlb, stageStatus };

  const spinKickRef = useRef(0);
  const prevStageRef = useRef(cakeStage);
  useEffect(() => {
    if (prevStageRef.current !== cakeStage && cakeStage === 1) {
      spinKickRef.current += Math.PI * 0.85;
    }
    prevStageRef.current = cakeStage;
  }, [cakeStage]);

  useEffect(() => {
    return () => {
      clearTimeout(finishFallbackTimerRef.current);
      blobUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      blobUrlsRef.current = [];
    };
  }, []);

  useEffect(() => {
    let disposed = false;
    let animId = null;
    let renderer = null;
    let cleanupEvents = () => {};

    const isDesktopViewport = () =>
      typeof window !== 'undefined' && window.innerWidth >= 768;

    const syncParticlesVisibility = (enabled) => {
      const points = particlesRef.current;
      if (!points) return;
      points.visible =
        Boolean(enabled) &&
        isDesktopViewport() &&
        !stateRef.current.reducedMotion;
    };

    const initThree = async () => {
      try {
        if (!window.THREE) {
          await loadScriptOnce('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
        }
        await loadScriptOnce(
          'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js'
        );
        await loadScriptOnce(
          'https://cdn.jsdelivr.net/npm/meshoptimizer@0.20.0/meshopt_decoder.js'
        );
      } catch {
        if (!disposed) setWebglReady(false);
        return;
      }

      if (disposed || !mountRef.current || !window.THREE) return;
      const THREE = window.THREE;
      const container = mountRef.current;
      const width = container.clientWidth || 440;
      const height = container.clientHeight || 320;

      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        setWebglReady(false);
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2));
      renderer.setSize(width, height);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, width / height, 0.05, 100);
      camera.position.set(0, 0.72, 5.35);

      scene.add(new THREE.AmbientLight(0xfff6ef, 0.98));
      scene.add(new THREE.HemisphereLight(0xfff5ec, 0x5c2c3a, 0.78));

      const keyLight = new THREE.DirectionalLight(0xfff2e6, 1.45);
      keyLight.position.set(3.5, 6.2, 4.8);
      keyLight.castShadow = true;
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0xe9ceca, 1.05, 14);
      rimLight.position.set(-3.4, 3.2, -3.5);
      scene.add(rimLight);

      const candleLight = new THREE.PointLight(0xffbe55, baseCandleIntensityRef.current, 6);
      candleLight.position.set(0, 1.35, 0);
      scene.add(candleLight);
      candleLightRef.current = candleLight;

      const particleCount = 90;
      const positions = new Float32Array(particleCount * 3);
      const velocities = new Float32Array(particleCount);
      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 2.4;
        positions[i * 3 + 1] = -0.65 + Math.random() * 2.3;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
        velocities[i] = 0.0035 + Math.random() * 0.006;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: 0xf3cf7a,
        size: 0.05,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      particles.visible = false;
      scene.add(particles);
      particlesRef.current = particles;
      particleVelocitiesRef.current = velocities;

      const root = new THREE.Group();
      scene.add(root);

      const proceduralCake = new THREE.Group();
      root.add(proceduralCake);

      const stages = {};
      for (let i = 1; i <= 6; i++) {
        stages[i] = new THREE.Group();
        proceduralCake.add(stages[i]);
      }

      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xc9a977,
        roughness: 0.26,
        metalness: 0.68,
      });
      const velvetMat = new THREE.MeshStandardMaterial({
        color: 0x7b2d3f,
        roughness: 0.58,
        metalness: 0.05,
      });
      const creamMat = new THREE.MeshStandardMaterial({
        color: 0xf9f3ea,
        roughness: 0.42,
        metalness: 0.04,
      });
      const ganacheMat = new THREE.MeshStandardMaterial({
        color: 0x3b1a14,
        roughness: 0.22,
        metalness: 0.16,
      });
      const berryMat = new THREE.MeshStandardMaterial({
        color: 0x992642,
        roughness: 0.3,
        metalness: 0.1,
      });

      const standPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.3, 0.1, 44), goldMat);
      standPlate.position.y = -0.82;
      const standStem = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 0.42, 28), goldMat);
      standStem.position.y = -1.06;
      const standFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.72, 0.08, 36), goldMat);
      standFoot.position.y = -1.28;
      stages[1].add(standPlate, standStem, standFoot);

      const lowerSponge = new THREE.Mesh(
        new THREE.CylinderGeometry(1.06, 1.08, 0.54, 44),
        velvetMat
      );
      lowerSponge.position.y = -0.5;
      stages[2].add(lowerSponge);

      const creamBand = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.18, 44), creamMat);
      creamBand.position.y = -0.14;
      stages[3].add(creamBand);

      const upperSponge = new THREE.Mesh(
        new THREE.CylinderGeometry(0.86, 0.88, 0.44, 40),
        velvetMat
      );
      upperSponge.position.y = 0.16;
      const ganacheCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.89, 0.89, 0.14, 40),
        ganacheMat
      );
      ganacheCap.position.y = 0.42;
      stages[4].add(upperSponge, ganacheCap);

      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const pearl = new THREE.Mesh(
          new THREE.SphereGeometry(0.085, 16, 16),
          i % 2 === 0 ? berryMat : goldMat
        );
        pearl.position.set(Math.cos(a) * 0.62, 0.54, Math.sin(a) * 0.62);
        stages[5].add(pearl);
      }

      const candleStick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.48, 18),
        creamMat
      );
      candleStick.position.y = 0.72;
      const flameMesh = new THREE.Mesh(
        new THREE.ConeGeometry(0.065, 0.2, 16),
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
      );
      flameMesh.position.y = 1.08;
      stages[6].add(candleStick, flameMesh);

      const glbAssembleGroup = new THREE.Group();
      glbAssembleGroup.visible = false;
      root.add(glbAssembleGroup);

      const glbDoneGroup = new THREE.Group();
      glbDoneGroup.visible = false;
      root.add(glbDoneGroup);

      const seekMixerToStart = () => {
        const mixer = mixerRef.current;
        const actions = actionsRef.current;
        if (!mixer || actions.length === 0) return;
        mixer.stopAllAction();
        actions.forEach((action) => {
          action.reset();
          action.setLoop(THREE.LoopOnce, 1);
          action.clampWhenFinished = true;
          action.paused = true;
          action.play();
        });
        mixer.update(0);
      };

      const finishGlbAssembly = () => {
        clearTimeout(finishFallbackTimerRef.current);
        if (disposed) return;
        const actions = actionsRef.current;
        const allDone =
          actions.length === 0 ||
          actions.every((a) => {
            const dur = a.getClip()?.duration || 0;
            return dur === 0 || a.time >= dur - 0.05 || !a.isRunning();
          });
        if (!allDone) return;

        // Shift to the 2nd completed GLB once assembly completes (if loaded)
        if (glbDoneGroup.children.length > 0) {
          glbAssembleGroup.visible = false;
          glbDoneGroup.visible = true;
        }

        setStageStatus('assembled');
        setShowCompletionNote(true);
        if (candleLightRef.current) {
          candleLightRef.current.intensity = baseCandleIntensityRef.current * 1.85;
        }
        syncParticlesVisibility(true);
      };

      const playGlbAssembly = () => {
        const mixer = mixerRef.current;
        const actions = actionsRef.current;
        const { hasAssembleGlb: asmLoaded, hasDoneGlb: doneLoaded } = stateRef.current;

        if (!hasGlbAnimationsRef.current || !mixer || actions.length === 0) {
          if (doneLoaded) {
            glbAssembleGroup.visible = false;
            glbDoneGroup.visible = true;
            setStageStatus('assembled');
            setShowCompletionNote(true);
            return true;
          }
          return false;
        }
        if (stateRef.current.stageStatus === 'assembling') {
          return true;
        }

        clearTimeout(finishFallbackTimerRef.current);
        setStageStatus('assembling');
        setShowCompletionNote(false);
        syncParticlesVisibility(false);

        // Switch back to the assembly GLB for playback / replay (same as 14-step bouquet)
        glbDoneGroup.visible = false;
        glbAssembleGroup.visible = asmLoaded && glbAssembleGroup.children.length > 0;

        if (candleLightRef.current) {
          candleLightRef.current.intensity = baseCandleIntensityRef.current;
        }

        seekMixerToStart();
        let maxDuration = 6;
        actions.forEach((action) => {
          const clipDur = action.getClip()?.duration || 0;
          if (clipDur > maxDuration) maxDuration = clipDur;
          action.paused = false;
        });
        mixer.update(0);

        finishFallbackTimerRef.current = setTimeout(() => {
          finishGlbAssembly();
        }, Math.max(6000, maxDuration * 1000) + 400);

        return true;
      };

      playGlbAssemblyRef.current = playGlbAssembly;

      const normalizeModel = (model, targetSize = 2.15) => {
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scaleFactor = targetSize / maxDim;

        model.scale.setScalar(scaleFactor);
        model.position.set(
          -center.x * scaleFactor,
          -center.y * scaleFactor + 0.05,
          -center.z * scaleFactor
        );

        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
      };

      const loadGlbModel = async (slot, url, label, silentError = false, retry = 0) => {
        if (!THREE.GLTFLoader) return;
        const isDoneSlot = slot === 'done';
        const targetGroup = isDoneSlot ? glbDoneGroup : glbAssembleGroup;

        try {
          if (!silentError) setStatusMsg(`Decoding ${label}...`);
          if (window.MeshoptDecoder && window.MeshoptDecoder.ready) {
            await window.MeshoptDecoder.ready;
          }
          const loader = new THREE.GLTFLoader();
          if (window.MeshoptDecoder) {
            loader.setMeshoptDecoder(window.MeshoptDecoder);
          }

          loader.load(
            url,
            (gltf) => {
              if (disposed) return;
              while (targetGroup.children.length > 0) {
                targetGroup.remove(targetGroup.children[0]);
              }

              const model = gltf.scene;
              normalizeModel(model, 2.15);
              targetGroup.add(model);

              if (isDoneSlot) {
                setHasDoneGlb(true);
                if (stateRef.current.stageStatus === 'assembled') {
                  glbAssembleGroup.visible = false;
                  glbDoneGroup.visible = true;
                }
              } else {
                clearTimeout(finishFallbackTimerRef.current);
                if (mixerRef.current) {
                  mixerRef.current.stopAllAction();
                  mixerRef.current = null;
                }
                actionsRef.current = [];
                hasGlbAnimationsRef.current = false;
                syncParticlesVisibility(false);
                setShowCompletionNote(false);
                setStageStatus('idle');
                setHasAssembleGlb(true);

                const clips = gltf.animations || [];
                if (clips.length > 0) {
                  const mixer = new THREE.AnimationMixer(model);
                  const actions = clips.map((clip) => {
                    const action = mixer.clipAction(clip);
                    action.setLoop(THREE.LoopOnce, 1);
                    action.clampWhenFinished = true;
                    action.paused = true;
                    return action;
                  });
                  mixer.addEventListener('finished', finishGlbAssembly);
                  mixerRef.current = mixer;
                  actionsRef.current = actions;
                  hasGlbAnimationsRef.current = true;
                  seekMixerToStart();
                }
              }

              if (!silentError) setStatusMsg(`${label} loaded`);
            },
            undefined,
            () => {
              if (disposed) return;
              if (retry < 2) {
                setTimeout(() => {
                  if (!disposed) loadGlbModel(slot, url, label, silentError, retry + 1);
                }, 1500 * (retry + 1));
              } else if (!silentError) {
                setStatusMsg(`Could not decode ${label}`);
              }
            }
          );
        } catch {
          if (!silentError && !disposed) {
            setStatusMsg('Error initializing GLB loader');
          }
        }
      };

      loadModelRef.current = loadGlbModel;

      loadMediaBlob('model:cake-glb').then((record) => {
        if (disposed) return;
        if (record?.blob) {
          const url = URL.createObjectURL(record.blob);
          blobUrlsRef.current.push(url);
          loadGlbModel('assemble', url, record.name || 'Assemble .GLB', true);
        } else {
          loadGlbModel('assemble', mediaUrl('/media/models/cake.glb'), 'Assemble Cake', true);
        }
      });

      loadMediaBlob('model:cake-assembled-glb').then((record) => {
        if (disposed) return;
        if (record?.blob) {
          const url = URL.createObjectURL(record.blob);
          blobUrlsRef.current.push(url);
          loadGlbModel('done', url, record.name || 'Completed .GLB', true);
        } else {
          loadGlbModel('done', mediaUrl('/media/models/cake-assembled.glb'), 'Completed Cake', true);
        }
      });

      let isDragging = false;
      let downX = 0;
      let downY = 0;
      let movedDist = 0;
      let prevX = 0;
      let prevY = 0;
      let targetRotY = 0.25;
      let currentRotY = 0.25;
      let targetRotX = 0.22;
      let currentRotX = 0.22;

      let activePointerId = null;
      const onDown = (e) => {
        if (activePointerId !== null) return;
        activePointerId = e.pointerId ?? 'mouse';
        isDragging = true;
        const cx = e.clientX ?? 0;
        const cy = e.clientY ?? 0;
        downX = cx;
        downY = cy;
        prevX = cx;
        prevY = cy;
        movedDist = 0;
      };
      const onMove = (e) => {
        if (!isDragging || (e.pointerId ?? 'mouse') !== activePointerId) return;
        const cx = e.clientX ?? 0;
        const cy = e.clientY ?? 0;
        movedDist = Math.max(movedDist, Math.hypot(cx - downX, cy - downY));
        targetRotY += (cx - prevX) * 0.011;
        targetRotX = Math.max(-0.5, Math.min(0.7, targetRotX + (cy - prevY) * 0.007));
        prevX = cx;
        prevY = cy;
      };
      const onUp = (e) => {
        if (!isDragging || (e.pointerId ?? 'mouse') !== activePointerId) return;
        activePointerId = null;
        isDragging = false;
        if (movedDist < 16 && e.type !== 'pointercancel' && stateRef.current.stageStatus === 'idle') {
          triggerCakeAssemblyRef.current?.();
        }
      };
      const onResize = () => {
        if (!mountRef.current || !renderer) return;
        const w = mountRef.current.clientWidth || 440;
        const h = mountRef.current.clientHeight || 320;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        syncParticlesVisibility(stateRef.current.stageStatus === 'assembled');
      };

      const dom = renderer.domElement;
      dom.style.touchAction = 'pan-y';
      dom.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      window.addEventListener('resize', onResize);

      cleanupEvents = () => {
        dom.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        window.removeEventListener('resize', onResize);
      };

      setWebglReady(true);

      const clock = new THREE.Clock();
      const targetOne = new THREE.Vector3(1, 1, 1);

      const animate = () => {
        if (disposed) return;
        animId = requestAnimationFrame(animate);
        const delta = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;
        const {
          cakeStage: curStage,
          reducedMotion: rm,
          hasAssembleGlb: asmLoaded,
          hasDoneGlb: doneLoaded,
          stageStatus: curStatus,
        } = stateRef.current;

        const hasAnyGlb = asmLoaded || doneLoaded;
        proceduralCake.visible = !hasAnyGlb;

        if (!hasAnyGlb) {
          glbAssembleGroup.visible = false;
          glbDoneGroup.visible = false;
          for (let i = 1; i <= 6; i++) {
            const active = curStage >= i;
            stages[i].visible = active;
            if (active) {
              stages[i].scale.lerp(targetOne, 0.16);
            } else {
              stages[i].scale.set(0.01, 0.01, 0.01);
            }
          }
          candleLight.intensity = curStage >= 6 ? 0.85 + Math.sin(t * 9) * 0.2 : 0;
          if (!rm && curStage >= 6) {
            flameMesh.scale.y = 1 + Math.sin(t * 11) * 0.14;
            flameMesh.scale.x = 1 + Math.cos(t * 9) * 0.08;
          }
        } else {
          if (curStatus === 'assembled' && doneLoaded) {
            glbAssembleGroup.visible = false;
            glbDoneGroup.visible = true;
          } else {
            glbAssembleGroup.visible = asmLoaded;
            glbDoneGroup.visible = false;
          }

          if (mixerRef.current && curStatus === 'assembling') {
            mixerRef.current.update(delta);
          }
          const boost = curStatus === 'assembled' ? 1.85 : 1;
          const flicker = Math.sin(t * 7.5) * 0.14 + Math.cos(t * 13) * 0.07;
          candleLight.intensity = baseCandleIntensityRef.current * boost + flicker;
        }

        const points = particlesRef.current;
        const velocities = particleVelocitiesRef.current;
        if (points && points.visible && velocities && !rm && isDesktopViewport()) {
          const posAttr = points.geometry.getAttribute('position');
          const arr = posAttr.array;
          for (let i = 0; i < velocities.length; i++) {
            arr[i * 3 + 1] += velocities[i];
            if (arr[i * 3 + 1] > 1.85) {
              arr[i * 3 + 1] = -0.65;
            }
          }
          posAttr.needsUpdate = true;
        } else if (points && (!isDesktopViewport() || rm)) {
          points.visible = false;
        }

        if (spinKickRef.current > 0.001) {
          const stepSpin = spinKickRef.current * 0.12;
          targetRotY += stepSpin;
          spinKickRef.current -= stepSpin;
        }

        if (!isDragging && !rm) {
          targetRotY += curStatus === 'assembled' ? 0.004 : 0.0025;
        }
        currentRotY += (targetRotY - currentRotY) * 0.09;
        currentRotX += (targetRotX - currentRotX) * 0.09;
        root.rotation.y = currentRotY;
        root.rotation.x = currentRotX;
        root.position.y = rm ? 0 : Math.sin(t * 1.5) * 0.05;

        const targetZ = curStatus === 'assembled' ? 3.85 : 5.35;
        const targetY = curStatus === 'assembled' ? 0.35 : 0.72;
        camera.position.z += (targetZ - camera.position.z) * 0.07;
        camera.position.y += (targetY - camera.position.y) * 0.07;

        camera.lookAt(0, 0.02, 0);
        renderer.render(scene, camera);
      };
      animate();
    };

    initThree();

    return () => {
      disposed = true;
      clearTimeout(finishFallbackTimerRef.current);
      if (animId) cancelAnimationFrame(animId);
      cleanupEvents();
      if (mixerRef.current) {
        mixerRef.current.stopAllAction();
        mixerRef.current = null;
      }
      if (renderer) renderer.dispose();
    };
  }, []);

  const triggerCakeAssembly = () => {
    if (stageStatus === 'assembling') return;
    if (playGlbAssemblyRef.current?.()) {
      return;
    }
    setStageStatus('assembling');
    setShowCompletionNote(false);
    if (!hasAssembleGlb && !hasDoneGlb) {
      onBake?.();
    }
    clearTimeout(finishFallbackTimerRef.current);
    finishFallbackTimerRef.current = setTimeout(() => {
      setStageStatus('assembled');
      setShowCompletionNote(true);
    }, 2200);
  };
  triggerCakeAssemblyRef.current = triggerCakeAssembly;

  const handleGlbUpload = async (slot, file) => {
    if (!file || !loadModelRef.current) return;
    const dbKey = slot === 'done' ? 'model:cake-assembled-glb' : 'model:cake-glb';
    await saveMediaBlob(dbKey, file);
    const blobUrl = URL.createObjectURL(file);
    blobUrlsRef.current.push(blobUrl);
    loadModelRef.current(slot, blobUrl, file.name, false);
  };

  return (
    <div className="space-y-3">
      <div
        className="relative h-72 sm:h-80 rounded-2xl bg-[radial-gradient(circle_at_50%_35%,#FCF9F5_0%,#EFE5DA_68%,#DFCFC0_100%)] border border-[#B69A72]/45 overflow-hidden select-none transition-colors"
      >
        <div
          ref={mountRef}
          title={
            stageStatus === 'assembled'
              ? 'Drag to orbit · Spinning 360°'
              : 'Drag to orbit or click to assemble promise cake'
          }
          className="w-full h-full cursor-pointer active:cursor-grabbing"
        />

        <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-full bg-[#FCF9F5]/90 border border-[#B69A72]/45 text-[9px] uppercase tracking-[0.16em] text-[#461E2B]">
            {stageStatus === 'assembled' && hasDoneGlb
              ? 'Completed Cake .GLB · 360° Spin'
              : hasAssembleGlb
              ? 'Assemble Cake .GLB · Drag to Orbit'
              : webglReady
              ? '3D Patisserie Cake · Drag to Orbit'
              : '3D Promise Cake'}
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
          {statusMsg ? (
            <span className="px-2.5 py-1 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] tracking-[0.1em] backdrop-blur-sm">
              {statusMsg}
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-full bg-[#FCF9F5]/80 text-[#702C3C] text-[9px] uppercase tracking-[0.14em]">
              Drag to Orbit · Click to Assemble
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          disabled={stageStatus === 'assembling'}
          onClick={triggerCakeAssembly}
          className="px-6 py-2.5 rounded-full bg-[#702C3C] text-[#F7F1EA] text-xs uppercase tracking-[0.16em] hover:bg-[#461E2B] transition shadow cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {stageStatus === 'assembling'
            ? 'Assembling Cake...'
            : stageStatus === 'assembled'
            ? 'Replay Assembly ♡'
            : 'Assemble Promise Cake ♡'}
        </button>

        {showCompletionNote && (
          <p className="pointer-events-none font-invite-script text-2xl text-[#702C3C] text-center">
            Made with love, just for you. ♡
          </p>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// MAIN APP
// =========================================================================
export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const { musicOn, toggle: toggleMusic, loadAudioFile, songTitle, songSavedLocally, playTrack } =
    useAmbientMusic();
  const songInputRef = useRef(null);
  const [lightbox, setLightbox] = useState(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [brownieRevealed, setBrownieRevealed] = useState(false);
  const [bouquetStep, setBouquetStep] = useState(14);
  const [bouquetZoom, setBouquetZoom] = useState(false);
  const [bouquetReplayNonce, setBouquetReplayNonce] = useState(0);
  const [chocoOpen, setChocoOpen] = useState(false);
  const [cakeStage, setCakeStage] = useState(6);
  const [loveClicked, setLoveClicked] = useState(false);
  const [loveBurst, setLoveBurst] = useState([]);
  const [signatureDataUrl, setSignatureDataUrl] = useState('');
  const [hasSigned, setHasSigned] = useState(false);
  const [isSigning, setIsSigning] = useState(false);
  const signatureCanvasRef = useRef(null);
  const signatureCtxRef = useRef(null);
  const [notifyStatus, setNotifyStatus] = useState(
    'Server hook ready: POST /api/love-notification (Resend).'
  );
  const [hugsShown, setHugsShown] = useState(false);

  const bouquetTimerRef = useRef(null);

  useEffect(() => {
    return () => clearInterval(bouquetTimerRef.current);
  }, []);

  useEffect(() => {
    if (loveClicked && hasSigned) return;
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || 440;
    const height = canvas.clientHeight || 160;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#461E2B';
    ctx.lineWidth = 2.6;
    signatureCtxRef.current = ctx;
  }, [loveClicked, hasSigned]);

  const getSignaturePoint = (e) => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handleSignatureDown = (e) => {
    const ctx = signatureCtxRef.current;
    if (!ctx) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const pt = getSignaturePoint(e);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    setIsSigning(true);
  };

  const handleSignatureMove = (e) => {
    if (!isSigning) return;
    const ctx = signatureCtxRef.current;
    if (!ctx) return;
    const pt = getSignaturePoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    if (!hasSigned) setHasSigned(true);
  };

  const handleSignatureUp = (e) => {
    if (!isSigning) return;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    setIsSigning(false);
    const canvas = signatureCanvasRef.current;
    if (canvas) {
      setSignatureDataUrl(canvas.toDataURL('image/png'));
    }
  };

  const handleClearSignature = () => {
    const canvas = signatureCanvasRef.current;
    const ctx = signatureCtxRef.current;
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setHasSigned(false);
    setSignatureDataUrl('');
    setLoveClicked(false);
    setLoveBurst([]);
  };

  const openLightbox = (items, index = 0) => {
    setLightbox({ items, index });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const replayBouquet = () => {
    clearInterval(bouquetTimerRef.current);
    setBouquetReplayNonce((n) => n + 1);
    let step = 1;
    setBouquetStep(1);
    bouquetTimerRef.current = setInterval(() => {
      step += 1;
      setBouquetStep(step);
      if (step >= 14) clearInterval(bouquetTimerRef.current);
    }, 340);
  };

  const handleBakeCake = () => {
    setCakeStage(0);
    [1, 2, 3, 4, 5, 6].forEach((s, idx) => {
      setTimeout(() => setCakeStage(s), idx * 340);
    });
  };

  const handleLoveClick = async () => {
    if (!hasSigned) return;
    setLoveClicked(true);
    if (!reducedMotion) {
      setLoveBurst(
        Array.from({ length: 24 }, (_, i) => {
          const angle = (Math.PI * 2 * i) / 24;
          const dist = 110 + (i % 4) * 45;
          return {
            id: `${Date.now()}-${i}`,
            tx: Math.cos(angle) * dist,
            ty: Math.sin(angle) * dist,
            rot: (i % 2 === 0 ? 1 : -1) * (20 + i * 7),
            symbol: i % 2 === 0 ? '♡' : '♥',
          };
        })
      );
    }

    try {
      const res = await fetch('/api/love-notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'palak_signed_and_clicked_love_uhh_more',
          signed: true,
          timestamp: new Date().toISOString(),
        }),
      });
      if (res.ok) {
        setNotifyStatus('Signed keepsake & notification accepted by /api/love-notification.');
      } else {
        setNotifyStatus(
          'Preview mode: configure POST /api/love-notification with Resend (RESEND_API_KEY, NOTIFICATION_EMAIL, SENDER_EMAIL).'
        );
      }
    } catch {
      setNotifyStatus(
        'Preview mode: configure POST /api/love-notification with Resend (RESEND_API_KEY, NOTIFICATION_EMAIL, SENDER_EMAIL).'
      );
    }
  };

  const memJan = MEMORIES_CONFIG[0];
  const memValentine = MEMORIES_CONFIG[1];
  const memAkashBday = MEMORIES_CONFIG[2];
  const memWonderland = MEMORIES_CONFIG[3];
  const memPalakBday = MEMORIES_CONFIG[4];
  const memJalandhar = MEMORIES_CONFIG[5];
  const memGurgaon = MEMORIES_CONFIG[6];
  const memParkDate = MEMORIES_CONFIG[7];

  return (
    <div className="min-h-screen w-full bg-[#F7F1EA] text-[#21191B] overflow-x-hidden selection:bg-[#702C3C] selection:text-[#F7F1EA]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,600&family=DM+Sans:wght@400;500;600&family=Dancing+Script:wght@500;600;700&family=Great+Vibes&family=Lora:ital,wght@0,400;0,500;1,400;1,500&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,600&display=swap');

        .font-invite-serif { font-family: 'Playfair Display', 'Cormorant Garamond', Georgia, serif; }
        .font-invite-script { font-family: 'Dancing Script', cursive; }
        .font-letter-script { font-family: 'Great Vibes', 'Dancing Script', cursive; }
        .font-letter-body { font-family: 'Lora', 'Cormorant Garamond', Georgia, serif; }
        .font-sans-editorial { font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif; }
        .font-cert-display { font-family: 'Cinzel', 'Playfair Display', Georgia, serif; }

        .film-grain {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 60;
          opacity: 0.03;
          background-image: radial-gradient(rgba(33, 25, 27, 0.7) 0.5px, transparent 0.5px);
          background-size: 4px 4px;
        }

        .scrapbook-cream-bg {
          background-color: #F4EBDF;
          background-image:
            radial-gradient(circle at 14% 12%, rgba(255, 250, 244, 0.9) 0%, transparent 42%),
            radial-gradient(circle at 86% 26%, rgba(217, 181, 177, 0.22) 0%, transparent 46%),
            radial-gradient(circle at 22% 72%, rgba(182, 154, 114, 0.16) 0%, transparent 48%),
            radial-gradient(circle at 82% 88%, rgba(255, 249, 241, 0.85) 0%, transparent 45%),
            repeating-linear-gradient(
              0deg,
              rgba(138, 108, 82, 0.032) 0px,
              rgba(138, 108, 82, 0.032) 1px,
              transparent 1px,
              transparent 5px
            ),
            repeating-linear-gradient(
              90deg,
              rgba(138, 108, 82, 0.026) 0px,
              rgba(138, 108, 82, 0.026) 1px,
              transparent 1px,
              transparent 6px
            ),
            radial-gradient(rgba(112, 44, 60, 0.075) 0.75px, transparent 0.75px),
            linear-gradient(180deg, #F8F1E7 0%, #EFE4D6 50%, #F5ECE0 100%);
          background-size:
            100% 100%,
            100% 100%,
            100% 100%,
            100% 100%,
            100% 100%,
            100% 100%,
            24px 24px,
            100% 100%;
        }

        .love-velvet-parchment-bg {
          background-color: #EFE3D6;
          background-image:
            radial-gradient(circle at 15% 18%, rgba(255, 248, 242, 0.85) 0%, transparent 45%),
            radial-gradient(circle at 85% 20%, rgba(168, 67, 90, 0.14) 0%, transparent 46%),
            radial-gradient(circle at 50% 88%, rgba(182, 154, 114, 0.22) 0%, transparent 52%),
            repeating-linear-gradient(
              45deg,
              rgba(112, 44, 60, 0.025) 0px,
              rgba(112, 44, 60, 0.025) 1px,
              transparent 1px,
              transparent 9px
            ),
            repeating-linear-gradient(
              -45deg,
              rgba(182, 154, 114, 0.03) 0px,
              rgba(182, 154, 114, 0.03) 1px,
              transparent 1px,
              transparent 9px
            ),
            linear-gradient(180deg, #F5ECE2 0%, #EADBD0 50%, #F2E6DA 100%);
        }

        .certificate-vellum-bg {
          background-color: #FCF7EE;
          background-image:
            radial-gradient(circle at 50% 45%, rgba(255, 253, 249, 0.92) 0%, rgba(247, 236, 220, 0.55) 68%, rgba(226, 206, 180, 0.45) 100%),
            repeating-linear-gradient(
              0deg,
              rgba(182, 154, 114, 0.04) 0px,
              rgba(182, 154, 114, 0.04) 1px,
              transparent 1px,
              transparent 4px
            ),
            repeating-linear-gradient(
              90deg,
              rgba(112, 44, 60, 0.024) 0px,
              rgba(112, 44, 60, 0.024) 1px,
              transparent 1px,
              transparent 4px
            );
        }

        @keyframes letterUnfold {
          0% { opacity: 0; transform: translateY(22px) scale(0.94); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes paperUnfoldReal {
          0% { opacity: 0; transform: perspective(1200px) rotateX(-16deg) translateY(26px) scale(0.94); }
          60% { opacity: 1; transform: perspective(1200px) rotateX(2deg) translateY(-2px) scale(1.005); }
          100% { opacity: 1; transform: perspective(1200px) rotateX(0deg) translateY(0) scale(1); }
        }
        @keyframes ambient3DFall {
          0% {
            transform: translate3d(0, -10vh, 0) rotateX(0deg) rotateY(0deg) rotateZ(0deg);
            opacity: 0;
          }
          12% {
            opacity: 0.42;
          }
          50% {
            transform: translate3d(var(--drift-x, 32px), 50vh, 45px) rotateX(180deg) rotateY(150deg) rotateZ(90deg);
            opacity: 0.36;
          }
          88% {
            opacity: 0.32;
          }
          100% {
            transform: translate3d(calc(var(--drift-x, 32px) * -0.5), 112vh, -20px) rotateX(360deg) rotateY(320deg) rotateZ(210deg);
            opacity: 0;
          }
        }
        @keyframes inkReveal {
          0% { opacity: 0; transform: translateY(9px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes letterSheen {
          0% { transform: translateX(-115%); }
          100% { transform: translateX(115%); }
        }
        @keyframes sealBurst {
          0% { transform: translate(-50%, -50%) scale(0.4); opacity: 1; }
          100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.2) rotate(var(--rot)); opacity: 0; }
        }
        @keyframes polaroidFloat {
          0%, 100% { transform: rotate(var(--base-tilt, 0deg)) translateY(0px); }
          50% { transform: rotate(var(--base-tilt, 0deg)) translateY(-6px); }
        }
        @keyframes petalFloat {
          0% { transform: translate3d(0, -10vh, 0) rotate(0deg); opacity: 0; }
          15% { opacity: 0.78; }
          85% { opacity: 0.65; }
          100% { transform: translate3d(42px, 110vh, 0) rotate(250deg); opacity: 0; }
        }
        @keyframes slowSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes waterSheen {
          0% { transform: translateX(-120%) skewX(-18deg); }
          100% { transform: translateX(220%) skewX(-18deg); }
        }
        @keyframes candleFlicker {
          0%, 100% { transform: scaleY(1) scaleX(1); opacity: 0.95; }
          50% { transform: scaleY(1.13) scaleX(0.93); opacity: 1; }
        }
        @keyframes dividerExpand {
          0% { transform: scaleX(0); opacity: 0; }
          100% { transform: scaleX(1); opacity: 1; }
        }
        @keyframes roseCrestBloom {
          0% { transform: scale(0.65) rotate(-14deg); opacity: 0; }
          60% { transform: scale(1.06) rotate(3deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes roseVideoBloom {
          0% { transform: scale(0.68) translateY(10px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        @keyframes roseGentleFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes letterMote {
          0%, 100% { transform: translateY(0px) scale(0.92); opacity: 0.35; }
          50% { transform: translateY(-9px) scale(1.15); opacity: 0.85; }
        }
        @keyframes flourishDraw {
          0% { stroke-dasharray: 120; stroke-dashoffset: 120; opacity: 0.2; }
          100% { stroke-dasharray: 120; stroke-dashoffset: 0; opacity: 1; }
        }
        @keyframes heroRise {
          0% { opacity: 0; transform: translateY(18px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes doraemonBob {
          0%, 100% { transform: translateY(0px) rotate(-1.5deg); }
          50% { transform: translateY(-8px) rotate(2deg); }
        }

        .letter-unfold { animation: letterUnfold 0.75s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .paper-unfold-real { animation: paperUnfoldReal 0.85s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .ambient-3d-drop { animation: ambient3DFall 18s linear infinite; will-change: transform, opacity; }
        .ink-line { animation: inkReveal 0.7s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .letter-sheen { animation: letterSheen 6.5s ease-in-out infinite; }
        .polaroid-float { animation: polaroidFloat 5.5s ease-in-out infinite; }
        .petal-drift { animation: petalFloat 11s linear infinite; }
        .spin-slow { animation: slowSpin 42s linear infinite; }
        .water-sheen { animation: waterSheen 5.5s ease-in-out infinite; }
        .candle-flame { transform-origin: bottom center; animation: candleFlicker 1.15s ease-in-out infinite; }
        .divider-expand { animation: dividerExpand 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.25s both; }
        .rose-crest-bloom { animation: roseCrestBloom 0.95s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .rose-video-bloom { animation: roseVideoBloom 1.1s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .rose-gentle-float { animation: roseGentleFloat 4.8s ease-in-out 1.1s infinite; }
        .letter-mote { animation: letterMote 4.2s ease-in-out infinite; }
        .flourish-draw { animation: flourishDraw 1.4s ease-out 0.2s both; }
        .hero-rise { animation: heroRise 0.85s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .doraemon-bob { animation: doraemonBob 3.6s ease-in-out infinite; }
      `}</style>

      <div className="film-grain" aria-hidden="true" />
      <GlobalAmbientMotion reducedMotion={reducedMotion} />
      <MemoryCursorFollower reducedMotion={reducedMotion} />

      {/* High-Contrast Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 py-3 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => scrollToSection('opening')}
            className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FCF9F5] border border-[#B69A72]/55 text-[#21191B] shadow-md hover:bg-[#EFE5DA] transition cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-[#702C3C]" />
            <span className="font-invite-serif italic text-sm font-medium whitespace-nowrap">
              More Us, 2027
            </span>
          </button>

          <nav className="pointer-events-auto hidden xl:flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FCF9F5]/95 backdrop-blur-md border border-[#B69A72]/50 shadow-md">
            {CHAPTER_NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="px-3 py-1.5 rounded-full text-xs font-invite-serif text-[#21191B] hover:bg-[#EFE5DA] hover:text-[#702C3C] transition whitespace-nowrap cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="pointer-events-auto flex items-center gap-2">
            <input
              ref={songInputRef}
              type="file"
              accept="audio/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) loadAudioFile(file);
              }}
            />
            <button
              type="button"
              onClick={() => setReducedMotion((m) => !m)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FCF9F5] border border-[#B69A72]/55 text-[#21191B] text-xs font-sans-editorial font-medium shadow-md hover:bg-[#EFE5DA] transition cursor-pointer"
            >
              {reducedMotion ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">
                {reducedMotion ? 'Keep It Still' : 'Let It Move'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => songInputRef.current?.click()}
              title="Load your MP3 / audio file (saved permanently in this browser)"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#FCF9F5] border border-[#B69A72]/55 text-[#461E2B] text-xs font-sans-editorial font-medium shadow-md hover:bg-[#EFE5DA] transition cursor-pointer"
            >
              <Music className="w-3.5 h-3.5 text-[#702C3C]" />
              <span className="hidden md:inline">
                {songSavedLocally ? 'Swap Song' : 'Load Song'}
              </span>
            </button>
            <button
              type="button"
              onClick={toggleMusic}
              title={musicOn ? `Playing: ${songTitle}` : `Play: ${songTitle}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#461E2B] border border-[#B69A72]/60 text-[#FCF9F5] text-xs font-sans-editorial font-medium shadow-md hover:bg-[#702C3C] transition cursor-pointer"
            >
              {musicOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span className="max-w-[140px] truncate">
                {musicOn ? songTitle : 'Play Song'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 1. Opening 3D Love Letter */}
      <OpeningInvitation
        reducedMotion={reducedMotion}
        onEnter={() => {
          if (!musicOn) playTrack();
          scrollToSection('timeline');
        }}
      />

      {/* 2. 2026 Memory Timeline */}
      <section
        id="timeline"
        className="scrapbook-cream-bg relative py-24 sm:py-32 px-4 sm:px-8 border-y border-[#B69A72]/30 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#2A0E18]/10 to-transparent"
        />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <p className="text-xs uppercase tracking-[0.26em] text-[#702C3C] font-sans-editorial">
              Our Little World
            </p>
            <h2 className="font-invite-serif text-4xl sm:text-5xl text-[#21191B]">
              2026 Memory Scrapbook
            </h2>
            <p className="text-sm sm:text-base text-[#21191B]/75">
              Jump to any chapter below, or tap any Polaroid to expand.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-16">
            {[
              { id: 'mem-jan-2026', label: 'Jan · Where It Began' },
              { id: 'mem-valentine-2026', label: 'Feb · Forever Valentine' },
              { id: 'mem-birthday-akash', label: '28 Apr · My Birthday' },
              { id: 'mem-wonderland', label: 'Sep · Wonderland' },
              { id: 'mem-birthday-palak', label: '25 Oct · Turned 20' },
              { id: 'mem-jalandhar', label: 'Jalandhar Dates' },
              { id: 'mem-gurgaon', label: '15–16 Dec · Gurgaon' },
              { id: 'mem-park-date', label: 'Park Date · Us' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => scrollToSection(pill.id)}
                className="px-4 py-2 rounded-full text-xs tracking-[0.12em] uppercase border border-[#B69A72]/50 bg-[#FCF9F5] text-[#461E2B] hover:bg-[#702C3C] hover:text-[#F7F1EA] transition shadow-sm cursor-pointer"
              >
                {pill.label}
              </button>
            ))}
          </div>

          <div className="relative space-y-20 sm:space-y-24">
            {/* CHAPTER 01 — JANUARY 2026 */}
            <article
              id="mem-jan-2026"
              className="relative rounded-3xl bg-[#FCF9F5] border border-[#B69A72]/45 p-6 sm:p-10 shadow-xl space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#B69A72]/30 pb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-[#702C3C] mb-1.5 font-sans-editorial font-medium">
                    {memJan.dateLabel}
                  </p>
                  <h3 className="font-invite-serif italic text-4xl sm:text-5xl text-[#21191B] tracking-[-0.01em]">
                    {memJan.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE5DA] border border-[#B69A72]/45 text-[11px] uppercase tracking-[0.18em] text-[#461E2B]">
                  January Album · 13 Memories
                </span>
              </div>

              <p className="font-invite-serif text-base sm:text-lg text-[#21191B]/85 leading-relaxed max-w-5xl">
                {memJan.caption}
              </p>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-[#702C3C] text-[#F7F1EA] text-[10px] uppercase tracking-[0.2em]">
                    19 Jan 2026
                  </span>
                  <span className="font-invite-script text-2xl sm:text-3xl text-[#461E2B]">
                    Movie Date, Handshake, Tan Cafe &amp; Blessings
                  </span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-4">
                    <LivingMemoryPolaroid
                      label={memJan.subMedia[2].label}
                      dateLabel={memJan.subMedia[2].dateLabel}
                      caption={memJan.subMedia[2].caption}
                      imagePath={memJan.subMedia[2].imagePath}
                      videoPath={memJan.subMedia[2].videoPath}
                      aspectClass="aspect-[9/16]"
                      tilt="-1.5deg"
                      reducedMotion={reducedMotion}
                      onExpand={() => openLightbox(memJan.subMedia, 2)}
                    />
                  </div>
                  <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4 items-center">
                    {[0, 1, 3, 4, 5, 11].map((mediaIdx) => {
                      const item = memJan.subMedia[mediaIdx];
                      return (
                        <div
                          key={item.id}
                          style={{ '--base-tilt': mediaIdx % 2 === 0 ? '-1.2deg' : '1.2deg' }}
                          className={`bg-[#F7F1EA] p-2.5 pb-4 rounded-sm border border-[#B69A72]/40 shadow-md transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:scale-[1.03] hover:shadow-xl ${
                            reducedMotion ? '' : 'polaroid-float'
                          }`}
                        >
                          <EditorialMedia
                            imagePath={item.imagePath}
                            slotId={item.id}
                            label={item.label}
                            aspectClass={mediaIdx === 5 ? 'aspect-video' : 'aspect-[9/16]'}
                            onExpand={() => openLightbox(memJan.subMedia, mediaIdx)}
                          />
                          <p className="mt-2 text-center font-invite-serif text-xs font-medium text-[#461E2B] leading-snug">
                            {item.label}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-5 border-t border-[#B69A72]/25">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {[6, 7, 8].map((mediaIdx) => {
                    const item = memJan.subMedia[mediaIdx];
                    return (
                      <div
                        key={item.id}
                        style={{ '--base-tilt': mediaIdx === 7 ? '1deg' : '-1deg' }}
                        className={`rounded-2xl bg-[#F7F1EA] p-3.5 border border-[#B69A72]/40 shadow-md space-y-3 transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-xl ${
                          reducedMotion ? '' : 'polaroid-float'
                        }`}
                      >
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFE5DA] text-[10px] uppercase tracking-[0.18em] text-[#702C3C]">
                          {item.dateLabel}
                        </span>
                        <EditorialMedia
                          imagePath={item.imagePath}
                          slotId={item.id}
                          label={item.label}
                          aspectClass="aspect-[9/16]"
                          className="rounded-lg"
                          onExpand={() => openLightbox(memJan.subMedia, mediaIdx)}
                        />
                        <div>
                          <p className="font-invite-serif italic text-xl text-[#21191B] leading-tight">
                            {item.label}
                          </p>
                          <p className="text-xs text-[#21191B]/75 mt-1">{item.caption}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 items-start">
                  <div className="flex flex-col gap-5">
                    {[9, 12].map((mediaIdx) => {
                      const item = memJan.subMedia[mediaIdx];
                      return (
                        <div
                          key={item.id}
                          style={{ '--base-tilt': mediaIdx === 9 ? '-1deg' : '1deg' }}
                          className={`rounded-2xl bg-[#F7F1EA] p-3.5 border border-[#B69A72]/40 shadow-md space-y-3 transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-xl ${
                            reducedMotion ? '' : 'polaroid-float'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFE5DA] text-[10px] uppercase tracking-[0.18em] text-[#702C3C]">
                              {item.dateLabel}
                            </span>
                            {mediaIdx === 9 && (
                              <span className="px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] uppercase tracking-[0.16em]">
                                Loop Clip
                              </span>
                            )}
                          </div>
                          <EditorialMedia
                            imagePath={item.imagePath}
                            slotId={item.id}
                            label={item.label}
                            aspectClass="aspect-video"
                            className="rounded-lg"
                            onExpand={() => openLightbox(memJan.subMedia, mediaIdx)}
                          />
                          <div>
                            <p className="font-invite-serif italic text-xl text-[#21191B] leading-tight">
                              {item.label}
                            </p>
                            <p className="text-xs text-[#21191B]/75 mt-1">{item.caption}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {(() => {
                    const mediaIdx = 10;
                    const item = memJan.subMedia[mediaIdx];
                    return (
                      <div
                        key={item.id}
                        style={{ '--base-tilt': '1deg' }}
                        className={`rounded-2xl bg-[#F7F1EA] p-3.5 border border-[#B69A72]/40 shadow-md space-y-3 transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-xl ${
                          reducedMotion ? '' : 'polaroid-float'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFE5DA] text-[10px] uppercase tracking-[0.18em] text-[#702C3C]">
                            {item.dateLabel}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] uppercase tracking-[0.16em]">
                            Loop Clip
                          </span>
                        </div>
                        <EditorialMedia
                          imagePath={item.imagePath}
                          slotId={item.id}
                          label={item.label}
                          aspectClass="aspect-[9/16]"
                          className="rounded-lg"
                          onExpand={() => openLightbox(memJan.subMedia, mediaIdx)}
                        />
                        <div>
                          <p className="font-invite-serif italic text-xl text-[#21191B] leading-tight">
                            {item.label}
                          </p>
                          <p className="text-xs text-[#21191B]/75 mt-1">{item.caption}</p>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            </article>

            {/* CHAPTER 02 — FEBRUARY 2026: VALENTINE'S WEEK */}
            <article
              id="mem-valentine-2026"
              className="relative rounded-3xl bg-gradient-to-br from-[#FCF9F5] via-[#FAF2EE] to-[#F3E1DF]/75 border border-[#B69A72]/50 p-6 sm:p-10 shadow-xl overflow-hidden space-y-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#D9B5B1]/35 blur-3xl"
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#B69A72]/30 pb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-[#702C3C] mb-1.5 font-sans-editorial font-medium">
                    {memValentine.dateLabel}
                  </p>
                  <h3 className="font-invite-serif italic text-4xl sm:text-5xl text-[#461E2B]">
                    {memValentine.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#702C3C] text-[#F7F1EA] text-[11px] uppercase tracking-[0.18em] shadow-sm">
                  <Heart className="w-3.5 h-3.5 fill-[#E9CECA] text-[#E9CECA]" />
                  Valentine's Week · 5 Moments
                </span>
              </div>

              <div className="relative z-10 max-w-3xl space-y-3">
                <p className="font-invite-serif text-base sm:text-lg text-[#21191B]/85 leading-relaxed">
                  {memValentine.caption}
                </p>
                <p className="font-invite-script text-2xl sm:text-3xl text-[#702C3C]">
                  {memValentine.handwritten}
                </p>
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5">
                  <LivingMemoryPolaroid
                    label={memValentine.subMedia[0].label}
                    dateLabel={memValentine.subMedia[0].dateLabel}
                    caption={memValentine.subMedia[0].caption}
                    imagePath={memValentine.subMedia[0].imagePath}
                    aspectClass="auto"
                    tilt="-1.4deg"
                    reducedMotion={reducedMotion}
                    onExpand={() => openLightbox(memValentine.subMedia, 0)}
                  />
                </div>

                <div className="lg:col-span-7 columns-1 sm:columns-2 gap-4 space-y-4">
                  {memValentine.subMedia.slice(1).map((item, idx) => {
                    const mediaIdx = idx + 1;
                    return (
                      <div
                        key={item.id}
                        style={{ '--base-tilt': idx % 2 === 0 ? '1deg' : '-1deg' }}
                        className={`break-inside-avoid inline-block w-full rounded-2xl bg-[#FCF9F5] p-3 border border-[#B69A72]/45 shadow-md space-y-2.5 transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-xl ${
                          reducedMotion ? '' : 'polaroid-float'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFE5DA] text-[10px] uppercase tracking-[0.16em] text-[#702C3C]">
                            {item.dateLabel}
                          </span>
                          {isVideoPath(item.imagePath) && (
                            <span className="px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] uppercase tracking-[0.16em]">
                              Loop
                            </span>
                          )}
                        </div>
                        <EditorialMedia
                          imagePath={item.imagePath}
                          slotId={item.id}
                          label={item.label}
                          aspectClass="auto"
                          className="rounded-lg"
                          onExpand={() => openLightbox(memValentine.subMedia, mediaIdx)}
                        />
                        <div className="px-0.5">
                          <p className="font-invite-serif italic text-lg text-[#461E2B] leading-tight">
                            {item.label}
                          </p>
                          <p className="text-xs text-[#21191B]/72 mt-0.5">{item.caption}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* CHAPTER 03 — 28 APRIL 2026: MY BIRTHDAY */}
            <article
              id="mem-birthday-akash"
              className="relative rounded-3xl bg-[#FCF9F5] border border-[#B69A72]/40 p-6 sm:p-10 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-start overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#E9CECA]/45 blur-3xl"
              />
              <div className="md:col-span-7 space-y-5 relative z-10">
                <div className="space-y-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#702C3C]">
                    {memAkashBday.dateLabel}
                  </p>
                  <h3 className="font-invite-serif text-4xl sm:text-5xl text-[#21191B]">
                    {memAkashBday.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#21191B]/82 leading-relaxed whitespace-pre-line">
                    {memAkashBday.caption}
                  </p>
                  <p className="font-invite-script text-2xl sm:text-3xl text-[#702C3C]">
                    {memAkashBday.handwritten}
                  </p>
                </div>

                {(() => {
                  const laughClip = memAkashBday.gifSlots[1];
                  return (
                    <div
                      style={{ '--base-tilt': '-1.1deg' }}
                      className={`relative w-full rounded-sm bg-[#F7F1EA] p-3 pb-4 border border-[#B69A72]/45 shadow-md transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-xl ${
                        reducedMotion ? '' : 'polaroid-float'
                      }`}
                    >
                      {/* Top-left premium die-cut satin bow sticker */}
                      <svg
                        viewBox="0 0 84 68"
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-5 -left-5 z-20 w-16 h-13 -rotate-12 drop-shadow-[0_6px_12px_rgba(70,30,43,0.28)]"
                      >
                        <defs>
                          <linearGradient id="bowSilkL" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#F8E7E4" />
                            <stop offset="55%" stopColor="#DFAFA9" />
                            <stop offset="100%" stopColor="#B86B78" />
                          </linearGradient>
                          <linearGradient id="bowSilkR" x1="1" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#FCF1EF" />
                            <stop offset="55%" stopColor="#E5B9B3" />
                            <stop offset="100%" stopColor="#BD717E" />
                          </linearGradient>
                          <linearGradient id="bowTail" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#8D3B4D" />
                            <stop offset="100%" stopColor="#581D2B" />
                          </linearGradient>
                          <radialGradient id="bowPearl" cx="38%" cy="32%" r="65%">
                            <stop offset="0%" stopColor="#FFF7DC" />
                            <stop offset="55%" stopColor="#DEC084" />
                            <stop offset="100%" stopColor="#9B753D" />
                          </radialGradient>
                        </defs>
                        {/* Die-cut white sticker backing */}
                        <g stroke="#FCF9F5" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" fill="#FCF9F5">
                          <path d="M42 29 C28 11, 8 11, 10 27 C12 39, 27 37, 42 31 Z" />
                          <path d="M42 29 C56 11, 76 11, 74 27 C72 39, 57 37, 42 31 Z" />
                          <path d="M37 33 L21 58 L29 52 L35 58 L41 35 Z" />
                          <path d="M47 33 L63 58 L55 52 L49 58 L43 35 Z" />
                        </g>
                        {/* Ribbon tails with notched ends */}
                        <path d="M37 33 L21 58 L29 52 L35 58 L41 35 Z" fill="url(#bowTail)" stroke="#461E2B" strokeWidth="1.2" strokeLinejoin="round" />
                        <path d="M47 33 L63 58 L55 52 L49 58 L43 35 Z" fill="url(#bowTail)" stroke="#461E2B" strokeWidth="1.2" strokeLinejoin="round" />
                        {/* Left & right silk loops */}
                        <path d="M42 29 C28 11, 8 11, 10 27 C12 39, 27 37, 42 31 Z" fill="url(#bowSilkL)" stroke="#702C3C" strokeWidth="1.4" />
                        <path d="M42 29 C56 11, 76 11, 74 27 C72 39, 57 37, 42 31 Z" fill="url(#bowSilkR)" stroke="#702C3C" strokeWidth="1.4" />
                        {/* Inner satin fold highlights */}
                        <path d="M36 27 C27 18, 17 18, 16 25" fill="none" stroke="#FFF8F6" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
                        <path d="M48 27 C57 18, 67 18, 68 25" fill="none" stroke="#FFF8F6" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
                        <path d="M38 30 C29 29, 22 30, 18 32" fill="none" stroke="#702C3C" strokeWidth="1" strokeLinecap="round" opacity="0.45" />
                        <path d="M46 30 C55 29, 62 30, 66 32" fill="none" stroke="#702C3C" strokeWidth="1" strokeLinecap="round" opacity="0.45" />
                        {/* Center gold-pearl knot */}
                        <ellipse cx="42" cy="30" rx="6.2" ry="5.6" fill="url(#bowPearl)" stroke="#702C3C" strokeWidth="1.3" />
                      </svg>

                      {/* Top-right premium die-cut royal crown sticker */}
                      <svg
                        viewBox="0 0 80 68"
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-5 -right-4 z-20 w-15 h-13 rotate-12 drop-shadow-[0_6px_12px_rgba(70,30,43,0.28)]"
                      >
                        <defs>
                          <linearGradient id="crownGold" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#FFF2C6" />
                            <stop offset="45%" stopColor="#E1BE75" />
                            <stop offset="100%" stopColor="#A67D3E" />
                          </linearGradient>
                          <linearGradient id="crownBand" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#B68E4D" />
                            <stop offset="50%" stopColor="#F5DC9B" />
                            <stop offset="100%" stopColor="#A57B3C" />
                          </linearGradient>
                          <radialGradient id="rubyGem" cx="35%" cy="30%" r="65%">
                            <stop offset="0%" stopColor="#E68A9E" />
                            <stop offset="55%" stopColor="#8F2640" />
                            <stop offset="100%" stopColor="#461E2B" />
                          </radialGradient>
                        </defs>
                        {/* Die-cut white sticker backing */}
                        <g stroke="#FCF9F5" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" fill="#FCF9F5">
                          <path d="M16 47 L11 23 L25 32 L40 14 L55 32 L69 23 L64 47 Z" />
                          <rect x="14" y="45" width="52" height="9" rx="4.5" />
                          <circle cx="40" cy="12" r="3.4" />
                          <circle cx="11" cy="21" r="2.8" />
                          <circle cx="69" cy="21" r="2.8" />
                        </g>
                        {/* Velvet inner cushion */}
                        <path d="M20 45 L17 28 L28 35 L40 20 L52 35 L63 28 L60 45 Z" fill="#702C3C" opacity="0.92" />
                        {/* Brushed gold crown body */}
                        <path
                          d="M16 47 L11 23 L25 32 L40 14 L55 32 L69 23 L64 47 Z"
                          fill="url(#crownGold)"
                          stroke="#6B4A1E"
                          strokeWidth="1.4"
                          strokeLinejoin="round"
                        />
                        {/* Gold base band */}
                        <rect x="14" y="45" width="52" height="9" rx="4.5" fill="url(#crownBand)" stroke="#6B4A1E" strokeWidth="1.4" />
                        {/* Tip pearls & ruby jewels */}
                        <circle cx="40" cy="12" r="3.4" fill="url(#rubyGem)" stroke="#6B4A1E" strokeWidth="1.1" />
                        <circle cx="11" cy="21" r="2.7" fill="#FCF9F5" stroke="#6B4A1E" strokeWidth="1.1" />
                        <circle cx="69" cy="21" r="2.7" fill="#FCF9F5" stroke="#6B4A1E" strokeWidth="1.1" />
                        <circle cx="25" cy="30" r="2" fill="#FCF9F5" stroke="#6B4A1E" strokeWidth="0.9" />
                        <circle cx="55" cy="30" r="2" fill="#FCF9F5" stroke="#6B4A1E" strokeWidth="0.9" />
                        {/* Band jewels */}
                        <circle cx="40" cy="49.5" r="2.6" fill="url(#rubyGem)" stroke="#FFF4D6" strokeWidth="0.8" />
                        <circle cx="26" cy="49.5" r="2" fill="#E9CECA" stroke="#6B4A1E" strokeWidth="0.8" />
                        <circle cx="54" cy="49.5" r="2" fill="#E9CECA" stroke="#6B4A1E" strokeWidth="0.8" />
                      </svg>

                      <div className="relative">
                        <EditorialMedia
                          imagePath={laughClip.imagePath}
                          slotId={laughClip.id}
                          label={laughClip.label}
                          aspectClass="auto"
                          onExpand={() =>
                            openLightbox(
                              [
                                {
                                  label: memAkashBday.title,
                                  dateLabel: memAkashBday.dateLabel,
                                  caption: memAkashBday.caption,
                                  imagePath: memAkashBday.imagePath,
                                },
                                ...memAkashBday.extraPolaroids,
                                ...memAkashBday.gifSlots,
                              ],
                              1 + memAkashBday.extraPolaroids.length + 1
                            )
                          }
                        />
                        <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] font-medium uppercase tracking-[0.18em] shadow">
                          Loop
                        </span>
                      </div>
                      <div className="mt-2.5 text-center px-1">
                        <p className="font-invite-script text-xl text-[#461E2B] leading-tight">
                          {laughClip.label}
                        </p>
                        <p className="text-[11px] text-[#21191B]/72 mt-0.5 leading-snug">
                          {laughClip.caption}
                        </p>
                      </div>
                    </div>
                  );
                })()}
              </div>
              <div className="md:col-span-5 relative z-10">
                <LivingMemoryPolaroid
                  label={memAkashBday.title}
                  dateLabel={memAkashBday.dateLabel}
                  caption="Warm light leak & birthday memories"
                  imagePath={memAkashBday.imagePath}
                  aspectClass="auto"
                  tilt="1.5deg"
                  reducedMotion={reducedMotion}
                  onExpand={() =>
                    openLightbox(
                      [
                        {
                          label: memAkashBday.title,
                          dateLabel: memAkashBday.dateLabel,
                          caption: memAkashBday.caption,
                          imagePath: memAkashBday.imagePath,
                        },
                        ...memAkashBday.extraPolaroids,
                        ...memAkashBday.gifSlots,
                      ],
                      0
                    )
                  }
                />
              </div>

              <div className="md:col-span-12 relative z-10 pt-6 border-t border-[#B69A72]/25 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-invite-script text-2xl text-[#702C3C]">
                    More Birthday Polaroids ♡
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#EFE5DA] border border-[#B69A72]/40 text-[10px] uppercase tracking-[0.18em] text-[#461E2B]">
                    3 Photo Polaroids
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
                  {memAkashBday.extraPolaroids.map((photo, idx) => {
                    const tilts = ['-1.4deg', '1.5deg', '-1.2deg'];
                    return (
                      <div
                        key={photo.id}
                        style={{
                          '--base-tilt': tilts[idx % tilts.length],
                          animationDelay: `${idx * 0.6}s`,
                        }}
                        className={`relative rounded-sm bg-[#F7F1EA] p-2.5 pb-4 border border-[#B69A72]/45 shadow-md transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-xl ${
                          reducedMotion ? '' : 'polaroid-float'
                        }`}
                      >
                        <EditorialMedia
                          imagePath={photo.imagePath}
                          slotId={photo.id}
                          label={photo.label}
                          aspectClass="auto"
                          onExpand={() =>
                            openLightbox(
                              [
                                {
                                  label: memAkashBday.title,
                                  dateLabel: memAkashBday.dateLabel,
                                  caption: memAkashBday.caption,
                                  imagePath: memAkashBday.imagePath,
                                },
                                ...memAkashBday.extraPolaroids,
                                ...memAkashBday.gifSlots,
                              ],
                              idx + 1
                            )
                          }
                        />
                        <div className="mt-2.5 text-center px-1">
                          <p className="font-invite-script text-xl text-[#461E2B] leading-tight">
                            {photo.label}
                          </p>
                          <p className="text-[11px] text-[#21191B]/72 mt-0.5 leading-snug">
                            {photo.caption}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="md:col-span-12 relative z-10 pt-6 border-t border-[#B69A72]/25 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-invite-script text-2xl text-[#702C3C]">
                    Little Birthday GIF Loops ♡
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#EFE5DA] border border-[#B69A72]/40 text-[10px] uppercase tracking-[0.18em] text-[#461E2B]">
                    3 GIF Polaroids
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
                  {[
                    { gif: memAkashBday.gifSlots[0], slotIdx: 0 },
                    { gif: memAkashBday.gifSlots[2], slotIdx: 2 },
                    { gif: memAkashBday.gifSlots[3], slotIdx: 3 },
                  ].map(({ gif, slotIdx }, idx) => {
                    const tilts = ['-1.6deg', '1.4deg', '-1.2deg'];
                    return (
                      <div
                        key={gif.id}
                        style={{
                          '--base-tilt': tilts[idx % tilts.length],
                          animationDelay: `${idx * 0.65}s`,
                        }}
                        className={`relative rounded-sm bg-[#F7F1EA] p-2.5 pb-4 border border-[#B69A72]/45 shadow-md transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-xl ${
                          reducedMotion ? '' : 'polaroid-float'
                        }`}
                      >
                        <div className="relative">
                          <EditorialMedia
                            imagePath={gif.imagePath}
                            slotId={gif.id}
                            label={gif.label}
                            aspectClass="auto"
                            onExpand={() =>
                              openLightbox(
                                [
                                  {
                                    label: memAkashBday.title,
                                    dateLabel: memAkashBday.dateLabel,
                                    caption: memAkashBday.caption,
                                    imagePath: memAkashBday.imagePath,
                                  },
                                  ...memAkashBday.extraPolaroids,
                                  ...memAkashBday.gifSlots,
                                ],
                                slotIdx + 1 + memAkashBday.extraPolaroids.length
                              )
                            }
                          />
                          <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] font-medium uppercase tracking-[0.18em] shadow">
                            GIF
                          </span>
                        </div>
                        <div className="mt-2.5 text-center px-1">
                          <p className="font-invite-script text-xl text-[#461E2B] leading-tight">
                            {gif.label}
                          </p>
                          <p className="text-[11px] text-[#21191B]/72 mt-0.5 leading-snug">
                            {gif.caption}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* CHAPTER 04 — SEPTEMBER 2026: WONDERLAND */}
            <article
              id="mem-wonderland"
              className="relative rounded-3xl bg-[#381421] text-[#F7F1EA] border border-[#B69A72]/50 p-6 sm:p-10 shadow-2xl overflow-hidden space-y-8"
            >
              {!reducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden opacity-20"
                >
                  <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#E9CECA] to-transparent water-sheen" />
                </div>
              )}

              <svg
                viewBox="0 0 200 200"
                className={`pointer-events-none absolute -right-12 -top-12 w-64 h-64 text-[#E9CECA]/15 ${
                  reducedMotion ? '' : 'spin-slow'
                }`}
                aria-hidden="true"
              >
                <circle cx="100" cy="100" r="82" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="100" cy="100" r="56" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="100" cy="100" r="10" fill="currentColor" />
                {Array.from({ length: 12 }).map((_, i) => {
                  const a = (i * 30 * Math.PI) / 180;
                  return (
                    <g key={i}>
                      <line
                        x1="100"
                        y1="100"
                        x2={100 + Math.cos(a) * 82}
                        y2={100 + Math.sin(a) * 82}
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                      <circle
                        cx={100 + Math.cos(a) * 82}
                        cy={100 + Math.sin(a) * 82}
                        r="5"
                        fill="currentColor"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-[#D9B5B1]">
                    {memWonderland.dateLabel}
                  </p>
                  <h3 className="font-invite-serif italic text-4xl sm:text-5xl text-[#F7F1EA] mt-1">
                    {memWonderland.title}
                  </h3>
                </div>
                <div className="px-4 py-2.5 rounded-xl bg-[#FCF9F5] text-[#461E2B] border-2 border-dashed border-[#B69A72] shadow-lg -rotate-2">
                  <p className="text-[10px] uppercase tracking-[0.22em] font-semibold">
                    ADMIT TWO · WONDERLAND
                  </p>
                  <p className="font-invite-script text-lg text-[#702C3C] leading-none mt-0.5">
                    No. 0926 · Unspoken Wish
                  </p>
                </div>
              </div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <p className="text-sm sm:text-base text-[#F7F1EA]/88 leading-relaxed whitespace-pre-line">
                    {memWonderland.caption}
                  </p>
                  <div className="rounded-2xl bg-[#2A0E18]/80 border border-[#B69A72]/45 p-5 space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-invite-script text-2xl text-[#E9CECA]">
                        Brownie Silk &amp; Gift Shop Reveal
                      </span>
                      <button
                        type="button"
                        onClick={() => setBrownieRevealed((v) => !v)}
                        className="px-4 py-1.5 rounded-full bg-[#F7F1EA] text-[#461E2B] text-[10px] uppercase tracking-[0.18em] font-medium hover:bg-[#E9CECA] transition cursor-pointer"
                      >
                        {brownieRevealed ? 'Hide' : 'Unwrap'}
                      </button>
                    </div>
                    <p className="text-xs text-[#D9B5B1]/80">
                      {brownieRevealed
                        ? '5 sweet & goofy moments unwrapped below ♡'
                        : 'Tap Unwrap to reveal 5 Brownie Silk & Gift Shop Polaroids ♡'}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <LivingMemoryPolaroid
                    label="Ferris Wheel & Waterslides"
                    dateLabel="Sep 2026"
                    caption="Our adventure film in a Polaroid."
                    imagePath={memWonderland.imagePath}
                    videoPath={memWonderland.videoPath}
                    aspectClass="auto"
                    tilt="-1.5deg"
                    reducedMotion={reducedMotion}
                    onExpand={() => openLightbox(memWonderland.subMedia, 1)}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                    {[7, 1].map((mediaIdx, idx) => {
                      const slot = memWonderland.subMedia[mediaIdx];
                      const tilts = ['-1.3deg', '1.2deg'];
                      return (
                        <div
                          key={slot.id}
                          style={{
                            '--base-tilt': tilts[idx % tilts.length],
                            animationDelay: `${idx * 0.45}s`,
                          }}
                          className={`bg-[#FCF9F5] p-2.5 pb-4 rounded-sm text-[#21191B] shadow-lg transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 ${
                            reducedMotion ? '' : 'polaroid-float'
                          }`}
                        >
                          <div className="relative">
                            <EditorialMedia
                              imagePath={slot.imagePath}
                              slotId={slot.id}
                              label={slot.label}
                              aspectClass="auto"
                              onExpand={() => openLightbox(memWonderland.subMedia, mediaIdx)}
                            />
                            {isVideoPath(slot.imagePath) && (
                              <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] font-medium uppercase tracking-[0.18em] shadow">
                                Loop
                              </span>
                            )}
                          </div>
                          <div className="mt-2.5 text-center px-1">
                            <p className="font-invite-script text-xl text-[#461E2B] leading-tight">
                              {slot.label}
                            </p>
                            <p className="text-[11px] text-[#21191B]/72 mt-0.5 leading-snug">
                              {slot.caption}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {brownieRevealed && (
                <div className="relative z-10 pt-6 border-t border-[#E9CECA]/20 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-invite-script text-2xl text-[#E9CECA]">
                      Brownie Silk &amp; Gift Shop Chaos ♡
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#2A0E18]/80 border border-[#B69A72]/45 text-[10px] uppercase tracking-[0.18em] text-[#D9B5B1]">
                      5 Secret Polaroids
                    </span>
                  </div>
                  <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                    {[9, 10, 11, 15, 16].map((mediaIdx, idx) => {
                      const item = memWonderland.subMedia[mediaIdx];
                      const tilts = ['-1.3deg', '1.2deg', '-1.1deg'];
                      return (
                        <div
                          key={item.id}
                          style={{
                            '--base-tilt': tilts[idx % tilts.length],
                            animationDelay: `${idx * 0.45}s`,
                          }}
                          className={`break-inside-avoid inline-block w-full bg-[#FCF9F5] p-2.5 pb-4 rounded-sm text-[#21191B] shadow-lg transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 ${
                            reducedMotion ? '' : 'polaroid-float'
                          }`}
                        >
                          <div className="relative">
                            <EditorialMedia
                              imagePath={item.imagePath}
                              slotId={item.id}
                              label={item.label}
                              aspectClass="auto"
                              onExpand={() => openLightbox(memWonderland.subMedia, mediaIdx)}
                            />
                            {isVideoPath(item.imagePath) && (
                              <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] font-medium uppercase tracking-[0.18em] shadow">
                                Loop
                              </span>
                            )}
                          </div>
                          <div className="mt-2.5 text-center px-1">
                            <p className="font-invite-script text-xl text-[#461E2B] leading-tight">
                              {item.label}
                            </p>
                            <p className="text-[11px] text-[#21191B]/72 mt-0.5 leading-snug">
                              {item.caption}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="relative z-10 pt-6 border-t border-[#E9CECA]/20 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-invite-script text-2xl text-[#E9CECA]">
                    Wonderland Moments ♡
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#2A0E18]/80 border border-[#B69A72]/45 text-[10px] uppercase tracking-[0.18em] text-[#D9B5B1]">
                    6 Polaroids
                  </span>
                </div>

                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                  {[0, 2, 3, 4, 5, 6].map((mediaIdx, idx) => {
                    const slot = memWonderland.subMedia[mediaIdx];
                    const tilts = ['-1.4deg', '1.3deg', '-1.1deg', '1.4deg'];
                    return (
                      <div
                        key={slot.id}
                        style={{
                          '--base-tilt': tilts[idx % tilts.length],
                          animationDelay: `${idx * 0.45}s`,
                        }}
                        className={`break-inside-avoid inline-block w-full bg-[#FCF9F5] p-2.5 pb-4 rounded-sm text-[#21191B] shadow-lg transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 ${
                          reducedMotion ? '' : 'polaroid-float'
                        }`}
                      >
                        <div className="relative">
                          <EditorialMedia
                            imagePath={slot.imagePath}
                            slotId={slot.id}
                            label={slot.label}
                            aspectClass="auto"
                            onExpand={() => openLightbox(memWonderland.subMedia, mediaIdx)}
                          />
                          {isVideoPath(slot.imagePath) && (
                            <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] font-medium uppercase tracking-[0.18em] shadow">
                              Loop
                            </span>
                          )}
                        </div>
                        <div className="mt-2.5 text-center px-1">
                          <p className="font-invite-script text-xl text-[#461E2B] leading-tight">
                            {slot.label}
                          </p>
                          <p className="text-[11px] text-[#21191B]/72 mt-0.5 leading-snug">
                            {slot.caption}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative z-10 pt-6 border-t border-[#E9CECA]/20 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-invite-script text-2xl text-[#E9CECA]">
                    Walking Together Through Wonderland ♡
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#2A0E18]/80 border border-[#B69A72]/45 text-[10px] uppercase tracking-[0.18em] text-[#D9B5B1]">
                    3 Walking Polaroids
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
                  {memWonderland.subMedia.slice(12, 15).map((slot, idx) => {
                    const tilts = ['-1.4deg', '1.3deg', '-1.2deg'];
                    return (
                      <div
                        key={slot.id}
                        style={{
                          '--base-tilt': tilts[idx % tilts.length],
                          animationDelay: `${idx * 0.5}s`,
                        }}
                        className={`bg-[#FCF9F5] p-2.5 pb-4 rounded-sm text-[#21191B] shadow-lg transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 ${
                          reducedMotion ? '' : 'polaroid-float'
                        }`}
                      >
                        <div className="relative">
                          <EditorialMedia
                            imagePath={slot.imagePath}
                            slotId={slot.id}
                            label={slot.label}
                            aspectClass="auto"
                            onExpand={() => openLightbox(memWonderland.subMedia, 12 + idx)}
                          />
                          {isVideoPath(slot.imagePath) && (
                            <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] font-medium uppercase tracking-[0.18em] shadow">
                              Loop
                            </span>
                          )}
                        </div>
                        <div className="mt-2.5 text-center px-1">
                          <p className="font-invite-script text-xl text-[#461E2B] leading-tight">
                            {slot.label}
                          </p>
                          <p className="text-[11px] text-[#21191B]/72 mt-0.5 leading-snug">
                            {slot.caption}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* CHAPTER 05 — 25 OCTOBER 2026: MY GIRL TURNED 20 */}
            <article
              id="mem-birthday-palak"
              className="relative rounded-3xl bg-[#FCF9F5] border border-[#B69A72]/40 p-6 sm:p-10 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#D9B5B1]/35 blur-3xl"
              />
              <div className="md:col-span-6 md:order-1 relative z-10">
                {/* Top-left premium die-cut satin bow sticker */}
                <svg
                  viewBox="0 0 84 68"
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 -left-5 z-20 w-16 h-13 -rotate-12 drop-shadow-[0_6px_12px_rgba(70,30,43,0.28)]"
                >
                  <defs>
                    <linearGradient id="palakBowSilkL" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#F8E7E4" />
                      <stop offset="55%" stopColor="#DFAFA9" />
                      <stop offset="100%" stopColor="#B86B78" />
                    </linearGradient>
                    <linearGradient id="palakBowSilkR" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FCF1EF" />
                      <stop offset="55%" stopColor="#E5B9B3" />
                      <stop offset="100%" stopColor="#BD717E" />
                    </linearGradient>
                    <linearGradient id="palakBowTail" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8D3B4D" />
                      <stop offset="100%" stopColor="#581D2B" />
                    </linearGradient>
                    <radialGradient id="palakBowPearl" cx="38%" cy="32%" r="65%">
                      <stop offset="0%" stopColor="#FFF7DC" />
                      <stop offset="55%" stopColor="#DEC084" />
                      <stop offset="100%" stopColor="#9B753D" />
                    </radialGradient>
                  </defs>
                  <g stroke="#FCF9F5" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" fill="#FCF9F5">
                    <path d="M42 29 C28 11, 8 11, 10 27 C12 39, 27 37, 42 31 Z" />
                    <path d="M42 29 C56 11, 76 11, 74 27 C72 39, 57 37, 42 31 Z" />
                    <path d="M37 33 L21 58 L29 52 L35 58 L41 35 Z" />
                    <path d="M47 33 L63 58 L55 52 L49 58 L43 35 Z" />
                  </g>
                  <path d="M37 33 L21 58 L29 52 L35 58 L41 35 Z" fill="url(#palakBowTail)" stroke="#461E2B" strokeWidth="1.2" strokeLinejoin="round" />
                  <path d="M47 33 L63 58 L55 52 L49 58 L43 35 Z" fill="url(#palakBowTail)" stroke="#461E2B" strokeWidth="1.2" strokeLinejoin="round" />
                  <path d="M42 29 C28 11, 8 11, 10 27 C12 39, 27 37, 42 31 Z" fill="url(#palakBowSilkL)" stroke="#702C3C" strokeWidth="1.4" />
                  <path d="M42 29 C56 11, 76 11, 74 27 C72 39, 57 37, 42 31 Z" fill="url(#palakBowSilkR)" stroke="#702C3C" strokeWidth="1.4" />
                  <path d="M36 27 C27 18, 17 18, 16 25" fill="none" stroke="#FFF8F6" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
                  <path d="M48 27 C57 18, 67 18, 68 25" fill="none" stroke="#FFF8F6" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
                  <path d="M38 30 C29 29, 22 30, 18 32" fill="none" stroke="#702C3C" strokeWidth="1" strokeLinecap="round" opacity="0.45" />
                  <path d="M46 30 C55 29, 62 30, 66 32" fill="none" stroke="#702C3C" strokeWidth="1" strokeLinecap="round" opacity="0.45" />
                  <ellipse cx="42" cy="30" rx="6.2" ry="5.6" fill="url(#palakBowPearl)" stroke="#702C3C" strokeWidth="1.3" />
                </svg>

                {/* Top-right premium die-cut royal crown sticker */}
                <svg
                  viewBox="0 0 80 68"
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-5 -right-4 z-20 w-15 h-13 rotate-12 drop-shadow-[0_6px_12px_rgba(70,30,43,0.28)]"
                >
                  <defs>
                    <linearGradient id="palakCrownGold" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#FFF2C6" />
                      <stop offset="45%" stopColor="#E1BE75" />
                      <stop offset="100%" stopColor="#A67D3E" />
                    </linearGradient>
                    <linearGradient id="palakCrownBand" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#B68E4D" />
                      <stop offset="50%" stopColor="#F5DC9B" />
                      <stop offset="100%" stopColor="#A57B3C" />
                    </linearGradient>
                    <radialGradient id="palakRubyGem" cx="35%" cy="30%" r="65%">
                      <stop offset="0%" stopColor="#E68A9E" />
                      <stop offset="55%" stopColor="#8F2640" />
                      <stop offset="100%" stopColor="#461E2B" />
                    </radialGradient>
                  </defs>
                  <g stroke="#FCF9F5" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" fill="#FCF9F5">
                    <path d="M16 47 L11 23 L25 32 L40 14 L55 32 L69 23 L64 47 Z" />
                    <rect x="14" y="45" width="52" height="9" rx="4.5" />
                    <circle cx="40" cy="12" r="3.4" />
                    <circle cx="11" cy="21" r="2.8" />
                    <circle cx="69" cy="21" r="2.8" />
                  </g>
                  <path d="M20 45 L17 28 L28 35 L40 20 L52 35 L63 28 L60 45 Z" fill="#702C3C" opacity="0.92" />
                  <path
                    d="M16 47 L11 23 L25 32 L40 14 L55 32 L69 23 L64 47 Z"
                    fill="url(#palakCrownGold)"
                    stroke="#6B4A1E"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <rect x="14" y="45" width="52" height="9" rx="4.5" fill="url(#palakCrownBand)" stroke="#6B4A1E" strokeWidth="1.4" />
                  <circle cx="40" cy="12" r="3.4" fill="url(#palakRubyGem)" stroke="#6B4A1E" strokeWidth="1.1" />
                  <circle cx="11" cy="21" r="2.7" fill="#FCF9F5" stroke="#6B4A1E" strokeWidth="1.1" />
                  <circle cx="69" cy="21" r="2.7" fill="#FCF9F5" stroke="#6B4A1E" strokeWidth="1.1" />
                  <circle cx="25" cy="30" r="2" fill="#FCF9F5" stroke="#6B4A1E" strokeWidth="0.9" />
                  <circle cx="55" cy="30" r="2" fill="#FCF9F5" stroke="#6B4A1E" strokeWidth="0.9" />
                  <circle cx="40" cy="49.5" r="2.6" fill="url(#palakRubyGem)" stroke="#FFF4D6" strokeWidth="0.8" />
                  <circle cx="26" cy="49.5" r="2" fill="#E9CECA" stroke="#6B4A1E" strokeWidth="0.8" />
                  <circle cx="54" cy="49.5" r="2" fill="#E9CECA" stroke="#6B4A1E" strokeWidth="0.8" />
                </svg>

                <LivingMemoryPolaroid
                  label={memPalakBday.title}
                  dateLabel={memPalakBday.dateLabel}
                  caption="Happy 20th to my favourite girl. ♡"
                  imagePath={memPalakBday.imagePath}
                  aspectClass="auto"
                  tilt="-1.5deg"
                  reducedMotion={reducedMotion}
                  onExpand={() =>
                    openLightbox(
                      [
                        {
                          label: memPalakBday.title,
                          dateLabel: memPalakBday.dateLabel,
                          caption: memPalakBday.caption,
                          imagePath: memPalakBday.imagePath,
                        },
                        ...memPalakBday.extraPolaroids,
                        ...memPalakBday.gifSlots,
                      ],
                      0
                    )
                  }
                />
              </div>
              <div className="md:col-span-6 md:order-2 space-y-4 relative z-10">
                <p className="text-xs uppercase tracking-[0.24em] text-[#702C3C]">
                  {memPalakBday.dateLabel}
                </p>
                <h3 className="font-invite-serif text-4xl sm:text-5xl text-[#21191B]">
                  {memPalakBday.title}
                </h3>
                <p className="text-sm sm:text-base text-[#21191B]/82 leading-relaxed whitespace-pre-line">
                  {memPalakBday.caption}
                </p>
                <p className="font-invite-script text-2xl sm:text-3xl text-[#702C3C]">
                  {memPalakBday.handwritten}
                </p>
              </div>

              <div className="md:col-span-12 md:order-3 relative z-10 pt-6 border-t border-[#B69A72]/25 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-invite-script text-2xl text-[#702C3C]">
                    20th Birthday Wishes, Polaroids &amp; Loops ♡
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#EFE5DA] border border-[#B69A72]/40 text-[10px] uppercase tracking-[0.18em] text-[#461E2B]">
                    8 Polaroids
                  </span>
                </div>
                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                  {[
                    ...memPalakBday.extraPolaroids.slice(0, 4).map((item, idx) => ({
                      item,
                      lbIdx: idx + 1,
                    })),
                    {
                      item: memPalakBday.gifSlots[0],
                      lbIdx: 1 + memPalakBday.extraPolaroids.length,
                    },
                    {
                      item: memPalakBday.extraPolaroids[4],
                      lbIdx: 5,
                    },
                    ...memPalakBday.gifSlots.slice(1).map((item, idx) => ({
                      item,
                      lbIdx: 2 + memPalakBday.extraPolaroids.length + idx,
                    })),
                  ].map(({ item, lbIdx }, idx) => {
                    const tilts = ['1.4deg', '-1.5deg', '1.2deg', '-1.3deg', '1.5deg', '-1.4deg', '1.3deg', '-1.2deg'];
                    return (
                      <div
                        key={item.id}
                        style={{
                          '--base-tilt': tilts[idx % tilts.length],
                          animationDelay: `${idx * 0.5}s`,
                        }}
                        className={`break-inside-avoid inline-block w-full relative rounded-sm bg-[#F7F1EA] p-2.5 pb-4 border border-[#B69A72]/45 shadow-md transition-all duration-500 hover:rotate-0 hover:-translate-y-1.5 hover:shadow-xl ${
                          reducedMotion ? '' : 'polaroid-float'
                        }`}
                      >
                        <div className="relative">
                          <EditorialMedia
                            imagePath={item.imagePath}
                            slotId={item.id}
                            label={item.label}
                            aspectClass="auto"
                            onExpand={() =>
                              openLightbox(
                                [
                                  {
                                    label: memPalakBday.title,
                                    dateLabel: memPalakBday.dateLabel,
                                    caption: memPalakBday.caption,
                                    imagePath: memPalakBday.imagePath,
                                  },
                                  ...memPalakBday.extraPolaroids,
                                  ...memPalakBday.gifSlots,
                                ],
                                lbIdx
                              )
                            }
                          />
                          {isVideoPath(item.imagePath) && (
                            <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] font-medium uppercase tracking-[0.18em] shadow">
                              Loop
                            </span>
                          )}
                        </div>
                        <div className="mt-2.5 text-center px-1">
                          <p className="font-invite-script text-xl text-[#461E2B] leading-tight">
                            {item.label}
                          </p>
                          <p className="text-[11px] text-[#21191B]/72 mt-0.5 leading-snug">
                            {item.caption}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* CHAPTER 06 — RANDOM JALANDHAR DATES */}
            <article
              id="mem-jalandhar"
              className="relative rounded-3xl bg-[#FCF9F5] border border-[#B69A72]/45 p-6 sm:p-10 shadow-xl space-y-8 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#702C3C]">
                    {memJalandhar.dateLabel}
                  </p>
                  <h3 className="font-invite-serif text-4xl sm:text-5xl text-[#21191B]">
                    {memJalandhar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#21191B]/82 leading-relaxed whitespace-pre-line">
                    {memJalandhar.caption}
                  </p>
                  <button
                    type="button"
                    onClick={() => setBagOpen((o) => !o)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#702C3C] text-[#F7F1EA] text-xs uppercase tracking-[0.18em] hover:bg-[#461E2B] transition shadow-md cursor-pointer"
                  >
                    <Gift className="w-4 h-4" />
                    {bagOpen ? 'Zip Doraemon Pocket' : 'Open Doraemon Pocket ♡'}
                  </button>
                </div>

                <div className="lg:col-span-6">
                  <button
                    type="button"
                    onClick={() => setBagOpen((o) => !o)}
                    className="group relative w-full text-left rounded-3xl bg-gradient-to-b from-[#EBF4FA] via-[#F7FBFE] to-[#EFE5DA] border border-[#B69A72]/50 p-6 sm:p-7 shadow-inner transition-all duration-500 hover:shadow-lg cursor-pointer overflow-hidden"
                  >
                    {/* Golden Doraemon Bell Charm */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCF9F5] border border-[#B69A72]/45 text-[10px] uppercase tracking-[0.2em] text-[#461E2B]">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#E7C98F] border border-[#702C3C] inline-block" />
                        4D Pocket · {bagOpen ? 'Unzipped' : 'Zipped'}
                      </span>
                      <span className="font-invite-script text-xl text-[#702C3C]">
                        {bagOpen ? 'Tap to zip ↑' : 'Tap to open ↓'}
                      </span>
                    </div>

                    {/* Animated 4D Pocket Silhouette + Cute Doraemon */}
                    <div className="relative mx-auto max-w-sm pt-1">
                      {/* Cute floating Doraemon peeking over the 4D pocket */}
                      <div className="relative flex flex-col items-center justify-center mb-2">
                        <div className="relative flex items-center justify-center">
                          <div
                            className={`absolute inset-2 rounded-full blur-xl transition-all duration-700 ${
                              bagOpen
                                ? 'bg-[#F3D7B6]/70 scale-115'
                                : 'bg-[#BCE0F7]/70 scale-100 group-hover:scale-110'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={`pointer-events-none absolute -top-1 -left-4 text-sm transition-all duration-500 ${
                              bagOpen ? 'opacity-100 -translate-y-1 scale-110' : 'opacity-65'
                            }`}
                            aria-hidden="true"
                          >
                            ✨
                          </span>
                          <span
                            className={`pointer-events-none absolute top-4 -right-5 text-xs text-[#702C3C] transition-all duration-500 ${
                              bagOpen ? 'opacity-100 translate-y-0 scale-125' : 'opacity-60 translate-y-1'
                            }`}
                            aria-hidden="true"
                          >
                            ♡
                          </span>
                          <img
                            src="/media/doraemon-cute.webp"
                            alt="Cute 3D Doraemon with his 4D pocket"
                            loading="lazy"
                            className={`relative z-10 w-36 h-36 sm:w-44 sm:h-44 object-contain drop-shadow-[0_14px_22px_rgba(70,30,43,0.18)] transition-transform duration-700 ${
                              reducedMotion ? '' : 'doraemon-bob'
                            } ${
                              bagOpen
                                ? '-translate-y-2 scale-105 -rotate-3'
                                : 'group-hover:-translate-y-1 group-hover:scale-[1.03]'
                            }`}
                          />
                          <div
                            className={`relative z-20 -ml-3 sm:-ml-2 self-start mt-2 px-3 py-1.5 rounded-2xl rounded-bl-sm border shadow-sm transition-all duration-500 ${
                              bagOpen
                                ? 'bg-[#702C3C] border-[#702C3C] text-[#FCF9F5] scale-105'
                                : 'bg-[#FCF9F5]/95 border-[#6495B8]/45 text-[#461E2B]'
                            }`}
                          >
                            <p className="text-[11px] font-medium whitespace-nowrap leading-tight">
                              {bagOpen ? 'All for Palak Ji! ♡' : 'Psst! Tap my pocket ✨'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Snack pills popping up when open */}
                      <div
                        className={`flex flex-wrap items-center justify-center gap-2 mb-3 transition-all duration-700 ${
                          bagOpen
                            ? 'opacity-100 -translate-y-1 scale-100'
                            : 'opacity-45 translate-y-2 scale-95'
                        }`}
                      >
                        {[
                          { label: 'Chocolates', delay: '0ms' },
                          { label: 'Brownies', delay: '100ms' },
                          { label: 'Iced Coffee', delay: '200ms' },
                          { label: 'McD Burgers', delay: '300ms' },
                        ].map((snack) => (
                          <span
                            key={snack.label}
                            style={{ transitionDelay: bagOpen ? snack.delay : '0ms' }}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FCF9F5] border border-[#B69A72]/45 text-[11px] text-[#461E2B] shadow-sm transition-all duration-500"
                          >
                            <Coffee className="w-3 h-3 text-[#702C3C]" />
                            {snack.label}
                          </span>
                        ))}
                      </div>

                      {/* Stitched Semi-Circle Pocket */}
                      <div
                        className={`relative mx-auto w-full rounded-b-[110px] rounded-t-2xl border-2 border-dashed transition-all duration-700 px-6 py-7 text-center ${
                          bagOpen
                            ? 'bg-[#FCF9F5] border-[#702C3C]/55 shadow-[0_18px_38px_-14px_rgba(112,44,60,0.28)] scale-[1.02]'
                            : 'bg-[#FFFFFF]/90 border-[#6495B8]/60 shadow-md group-hover:scale-[1.01]'
                        }`}
                      >
                        <div
                          className={`mx-auto mb-2 w-24 h-1.5 rounded-full transition-all duration-500 ${
                            bagOpen ? 'bg-[#702C3C]/70 w-32' : 'bg-[#6495B8]/50'
                          }`}
                        />
                        <p className="font-invite-script text-2xl sm:text-3xl text-[#461E2B]">
                          {bagOpen
                            ? '3 Jalandhar surprises popped out! ♡'
                            : 'What’s inside the Doraemon Pocket?'}
                        </p>
                        <p className="text-xs text-[#21191B]/70 mt-1">
                          {bagOpen
                            ? 'Scroll just below to see them full-sized.'
                            : 'Click to unzip & reveal our Jalandhar memories.'}
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {bagOpen && (
                <div className="pt-6 border-t border-[#B69A72]/25 space-y-4 paper-unfold-real">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-invite-script text-2xl text-[#702C3C]">
                      Popped Out of the Doraemon Pocket ♡
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#EFE5DA] border border-[#B69A72]/40 text-[10px] uppercase tracking-[0.18em] text-[#461E2B]">
                      3 Polaroids
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-start">
                    {memJalandhar.subMedia.map((item, idx) => {
                      const tilts = ['-1.3deg', '1.2deg', '-1.1deg'];
                      return (
                        <div
                          key={item.id}
                          style={{
                            '--base-tilt': tilts[idx % tilts.length],
                            animationDelay: `${idx * 140}ms`,
                          }}
                          className={`hero-rise rounded-sm bg-[#F7F1EA] p-3 pb-4 border border-[#B69A72]/45 shadow-lg transition-all duration-500 hover:rotate-0 hover:-translate-y-2 hover:shadow-xl ${
                            reducedMotion ? '' : 'polaroid-float'
                          }`}
                        >
                          <div className="relative">
                            <EditorialMedia
                              imagePath={item.imagePath}
                              slotId={item.id}
                              label={item.label}
                              aspectClass="auto"
                              onExpand={() => openLightbox(memJalandhar.subMedia, idx)}
                            />
                            {isVideoPath(item.imagePath) && (
                              <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] font-medium uppercase tracking-[0.18em] shadow">
                                Loop
                              </span>
                            )}
                          </div>
                          <div className="mt-2.5 text-center px-1">
                            <p className="font-invite-script text-xl text-[#461E2B] leading-tight">
                              {item.label}
                            </p>
                            <p className="text-[11px] text-[#21191B]/72 mt-0.5 leading-snug">
                              {item.caption}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </article>

            {/* CHAPTER 07 — 15–16 DECEMBER 2026: GURGAON */}
            <article
              id="mem-gurgaon"
              className="relative rounded-3xl bg-[#FCF9F5] border border-[#B69A72]/45 p-6 sm:p-10 shadow-xl space-y-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#B69A72]/30 pb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[#702C3C]">
                    {memGurgaon.dateLabel}
                  </p>
                  <h3 className="font-invite-serif text-4xl sm:text-5xl text-[#21191B] mt-1">
                    {memGurgaon.title}
                  </h3>
                </div>
                <div className="px-4 py-2 rounded-xl bg-[#461E2B] text-[#F7F1EA] text-[10px] uppercase tracking-[0.2em] shadow-md">
                  Travel Ticket · Gurgaon → Bus Ride Back
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-sm sm:text-base text-[#21191B]/82 leading-relaxed whitespace-pre-line">
                    {memGurgaon.caption}
                  </p>
                  <p className="font-invite-script text-2xl sm:text-3xl text-[#702C3C]">
                    Just a day. But it was ours. ♡
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <LivingMemoryPolaroid
                    label={memGurgaon.subMedia[5].label}
                    dateLabel={memGurgaon.subMedia[5].dateLabel}
                    caption={memGurgaon.subMedia[5].caption}
                    imagePath={memGurgaon.subMedia[5].imagePath}
                    videoPath={memGurgaon.subMedia[5].videoPath}
                    aspectClass="auto"
                    tilt="1.2deg"
                    reducedMotion={reducedMotion}
                    onExpand={() => openLightbox(memGurgaon.subMedia, 5)}
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-[#B69A72]/25 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-invite-script text-2xl text-[#702C3C]">
                    Gurgaon Stops &amp; Moments ♡
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#EFE5DA] border border-[#B69A72]/40 text-[10px] uppercase tracking-[0.18em] text-[#461E2B]">
                    7 Polaroids
                  </span>
                </div>

                <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                  {memGurgaon.subMedia
                    .map((item, mediaIdx) => ({ item, mediaIdx }))
                    .filter(({ mediaIdx }) => mediaIdx !== 5)
                    .map(({ item, mediaIdx }, idx) => {
                      const tilts = ['-1.6deg', '1.4deg', '-1.2deg', '1.5deg', '-1.4deg', '1.3deg', '-1.1deg'];
                      return (
                        <div
                          key={item.id}
                          style={{
                            '--base-tilt': tilts[idx % tilts.length],
                            animationDelay: `${idx * 0.5}s`,
                          }}
                          className={`break-inside-avoid inline-block w-full rounded-sm bg-[#F7F1EA] p-2.5 pb-4 border border-[#B69A72]/45 shadow-lg transition-all duration-500 hover:rotate-0 hover:-translate-y-2 hover:shadow-xl ${
                            reducedMotion ? '' : 'polaroid-float'
                          }`}
                        >
                          <div className="relative">
                            <EditorialMedia
                              imagePath={item.imagePath}
                              slotId={item.id}
                              label={item.label}
                              aspectClass="auto"
                              onExpand={() => openLightbox(memGurgaon.subMedia, mediaIdx)}
                            />
                            {isVideoPath(item.imagePath) && (
                              <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] font-medium uppercase tracking-[0.18em] shadow">
                                Loop
                              </span>
                            )}
                          </div>
                          <div className="mt-2.5 text-center px-1">
                            <p className="font-invite-script text-xl text-[#461E2B] leading-tight">
                              {item.label}
                            </p>
                            <p className="text-[11px] text-[#21191B]/72 mt-0.5 leading-snug">
                              {item.caption}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            </article>

            {/* CHAPTER 08 — PARK DATE: US BEING US <3 */}
            <article
              id="mem-park-date"
              className="relative rounded-3xl bg-gradient-to-br from-[#FCF9F5] via-[#F7F2EA] to-[#EFE7DB]/85 border border-[#B69A72]/45 p-6 sm:p-10 shadow-xl overflow-hidden space-y-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#B69A72]/20 blur-3xl"
              />
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#B69A72]/30 pb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-[#702C3C]">
                    {memParkDate.dateLabel}
                  </p>
                  <h3 className="font-invite-serif italic text-4xl sm:text-5xl text-[#461E2B] mt-1">
                    {memParkDate.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE5DA] border border-[#B69A72]/45 text-[11px] uppercase tracking-[0.18em] text-[#461E2B]">
                  Park Date · 6 Polaroids
                </span>
              </div>

              <div className="relative z-10 max-w-3xl space-y-2">
                <p className="font-invite-serif text-base sm:text-lg text-[#21191B]/84 leading-relaxed">
                  {memParkDate.caption}
                </p>
                <p className="font-invite-script text-2xl sm:text-3xl text-[#702C3C]">
                  {memParkDate.handwritten}
                </p>
              </div>

              <div className="relative z-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                {memParkDate.subMedia.map((item, idx) => {
                  const tilts = ['-1.6deg', '1.4deg', '-1.2deg', '1.5deg', '-1.4deg', '1.3deg'];
                  return (
                    <div
                      key={item.id}
                      style={{
                        '--base-tilt': tilts[idx % tilts.length],
                        animationDelay: `${idx * 0.5}s`,
                      }}
                      className={`break-inside-avoid inline-block w-full rounded-sm bg-[#FCF9F5] p-2.5 pb-4 border border-[#B69A72]/45 shadow-lg transition-all duration-500 hover:rotate-0 hover:-translate-y-2 hover:shadow-xl ${
                        reducedMotion ? '' : 'polaroid-float'
                      }`}
                    >
                      <div className="relative">
                        <EditorialMedia
                          imagePath={item.imagePath}
                          slotId={item.id}
                          label={item.label}
                          aspectClass="auto"
                          onExpand={() => openLightbox(memParkDate.subMedia, idx)}
                        />
                        {isVideoPath(item.imagePath) && (
                          <span className="pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#461E2B]/85 text-[#F7F1EA] text-[9px] font-medium uppercase tracking-[0.18em] shadow">
                            Loop
                          </span>
                        )}
                      </div>
                      <div className="mt-2.5 text-center px-1">
                        <p className="font-invite-script text-xl text-[#461E2B] leading-tight">
                          {item.label}
                        </p>
                        <p className="text-[11px] text-[#21191B]/72 mt-0.5 leading-snug">
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. THE UNHEARD WISHES */}
      <section
        id="unheard-wishes"
        className="relative py-28 sm:py-40 px-4 sm:px-6 bg-gradient-to-b from-[#F7F1EA] via-[#FBF7F2] to-[#EFE5DA] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 22%, rgba(217,181,177,0.48), transparent 52%), radial-gradient(circle at 82% 76%, rgba(182,154,114,0.24), transparent 52%)',
          }}
        />
        <DriftingPetals count={12} reducedMotion={reducedMotion} />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="text-center space-y-4 mb-14 sm:mb-16">
            <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FCF9F5] border border-[#B69A72]/50 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#702C3C] shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#702C3C]" />
              Little Wishes · The Emotional Centre
            </span>
            <h2 className="font-invite-serif italic text-5xl sm:text-6xl text-[#461E2B] leading-[1.08] tracking-[-0.015em]">
              Quietly, between the lines.
            </h2>
            <p className="font-letter-script text-3xl sm:text-4xl text-[#702C3C]/90">
              For all the moments we never had to say out loud
            </p>
            <div className="mx-auto w-24 h-px bg-gradient-to-r from-transparent via-[#B69A72] to-transparent pt-1" />
          </div>

          <div className="rounded-3xl bg-[#FCF9F5]/95 border border-[#B69A72]/45 shadow-[0_24px_60px_-24px_rgba(70,30,43,0.18)] p-7 sm:p-12 space-y-8">
            <p className="font-invite-serif text-2xl sm:text-3xl text-[#461E2B] leading-snug text-center">
              You know what I think is one of the most beautiful things about us?
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "Doing things neither of us thought we'd ever get to do.",
                "Going places we never imagined we'd visit.",
                'Finding little cafés to explore.',
                'Making plans, changing plans, and making memories anyway.',
              ].map((line, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-[#F7F1EA] border border-[#B69A72]/30 p-5 font-letter-body text-sm sm:text-base text-[#2E1C21]/90 leading-relaxed flex items-start gap-3"
                >
                  <span className="font-invite-serif italic text-lg text-[#702C3C]/70 leading-none mt-0.5">
                    0{i + 1}
                  </span>
                  <span>{line}</span>
                </div>
              ))}
            </div>

            <div className="py-6 border-y border-[#B69A72]/35 text-center space-y-2">
              <p className="font-letter-body text-base sm:text-lg text-[#2E1C21]/80">
                But I think our most special unheard wish was something much simpler.
              </p>
              <p className="font-invite-serif italic text-3xl sm:text-5xl text-[#702C3C] leading-tight">
                “To see each other smile.”
              </p>
              <p className="font-letter-body text-sm sm:text-base text-[#2E1C21]/80 pt-2">
                Khush ho, dukhi ho, confused ho, having the best day or the worst one...
                <br />
                <span className="font-medium text-[#461E2B]">
                  Somehow, we kept choosing each other.
                </span>
              </p>
            </div>
          </div>

          <div className="relative my-10 sm:my-14 rounded-3xl bg-[#2F111C] text-[#F7F1EA] border border-[#B69A72]/55 p-8 sm:p-14 shadow-[0_32px_80px_-18px_rgba(33,10,18,0.55)] overflow-hidden text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(168,67,90,0.34),transparent_65%)]"
            />
            <div className="relative z-10 max-w-xl mx-auto space-y-5">
              <p className="font-letter-script text-4xl sm:text-5xl text-[#E9CECA]">
                A quiet pause
              </p>
              <div className="mx-auto w-16 h-px bg-[#B69A72]/70" />
              <p className="font-letter-body text-base sm:text-[19px] leading-[1.95] text-[#F7F1EA]/92">
                And I still remember that moment at McDonald's.
                <br />
                <span className="font-invite-serif italic text-2xl sm:text-[26px] text-[#E9CECA]">
                  When I started crying, and you kissed me.
                </span>
                <br />
                I don't know if you realise how much that moment meant to me.
                <br />
                It wasn't about some grand gesture.
                <br />
                It was just you being there.
              </p>
              <p className="font-invite-serif italic text-2xl sm:text-3xl text-[#D9B5B1] pt-1">
                And sometimes, that's everything.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-[#FCF9F5]/95 border border-[#B69A72]/45 p-8 sm:p-12 text-center shadow-lg space-y-7">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {[
                'Making each other smile',
                'Showing up',
                'Finding joy in little things',
                'Choosing each other on hard days',
              ].map((vow) => (
                <span
                  key={vow}
                  className="px-4 py-1.5 rounded-full bg-[#EFE5DA] border border-[#B69A72]/40 font-letter-body text-xs sm:text-sm text-[#461E2B]"
                >
                  ♡ {vow}
                </span>
              ))}
            </div>

            <div className="w-20 h-px mx-auto bg-gradient-to-r from-transparent via-[#B69A72] to-transparent" />

            <div className="space-y-2">
              <p className="font-invite-serif italic text-3xl sm:text-4xl text-[#461E2B] leading-snug">
                Maybe that's what our little world is.
              </p>
              <p className="font-letter-body text-base sm:text-lg text-[#2E1C21]/80">
                Not perfect. Not planned.
              </p>
              <p className="font-letter-script text-4xl sm:text-5xl text-[#702C3C] pt-1">
                Just us, choosing us. ♡
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. @CHAOTICALLYUS */}
      <section id="chaoticallyus" className="py-24 px-6 bg-[#EFE5DA]">
        <div className="max-w-5xl mx-auto rounded-3xl bg-[#FCF9F5] border border-[#B69A72]/45 p-8 sm:p-12 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E9CECA]/75 text-[#461E2B] text-xs uppercase tracking-[0.18em]">
              @chaoticallyus
            </span>
            <h2 className="font-invite-serif text-3xl sm:text-5xl text-[#21191B] leading-tight">
              We even made our own little corner of the internet.
            </h2>
            <p className="text-sm sm:text-base text-[#21191B]/82 leading-relaxed">
              And yessss, we made @chaoticallyus too! Because apparently, just making memories
              wasn't enough. We had to give our chaos a name. 😭 I love that we have little things
              that belong only to us. Our jokes. Our pictures. Our adventures. Our random
              conversations. Our own little world. And I hope we keep adding to it.
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="rounded-2xl bg-[#461E2B] text-[#F7F1EA] p-5 border border-[#B69A72]/45 space-y-4 shadow-lg">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#D9B5B1]">
                <span>Channel Frame</span>
                <span>@chaoticallyus</span>
              </div>
              <EditorialMedia
                imagePath="/media/memories/chaoticallyus-01.webp"
                slotId="chaoticallyus-01"
                label="@chaoticallyus Channel"
                aspectClass="aspect-[4/3]"
                onExpand={() =>
                  openLightbox(
                    [
                      {
                        label: '@chaoticallyus',
                        dateLabel: 'Our Corner of the Internet',
                        caption: 'A little bit of chaos, a lot of us. ♡ — Palak x Akash!!',
                        imagePath: '/media/memories/chaoticallyus-01.webp',
                      },
                    ],
                    0
                  )
                }
              />
              <p className="text-xs text-[#D9B5B1]/90 text-center">
                Tap to inspect our channel keepsake.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NICKNAME DICTIONARY */}
      <section id="dictionary" className="py-24 sm:py-32 px-6 bg-[#F7F1EA]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
            <p className="text-xs uppercase tracking-[0.25em] text-[#702C3C]">Our Dictionary</p>
            <h2 className="font-invite-serif text-4xl sm:text-5xl text-[#21191B]">
              Things that only make sense to us.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {NICKNAME_ENTRIES.map((entry, idx) => (
              <div
                key={entry.term}
                className="rounded-2xl bg-[#FCF9F5] border border-[#B69A72]/45 p-6 shadow-md hover:-translate-y-1 transition duration-300 space-y-2"
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#702C3C]/75">
                  Entry 0{idx + 1}
                </p>
                <h3 className="font-invite-serif italic text-3xl text-[#461E2B]">{entry.term}</h3>
                <p className="text-sm text-[#21191B]/85 leading-relaxed">{entry.meaning}</p>
                <p className="font-invite-script text-xl text-[#702C3C]/90 pt-1">{entry.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 3D BOUQUET STUDIO */}
      <section id="bouquet-stage" className="py-24 sm:py-32 px-6 bg-[#EFE5DA]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <p className="text-xs uppercase tracking-[0.25em] text-[#702C3C]">
              First Bouquet of 2027
            </p>
            <h2 className="font-invite-serif text-4xl sm:text-5xl text-[#21191B]">
              A Bouquet for You
            </h2>
            <p className="text-sm sm:text-base text-[#21191B]/75">
              Drag to orbit in 3D, load your Blender .GLB model, or step through the 14-stage
              hand-tied assembly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <ActiveThreeStage minHeightClass="min-h-[420px]" preloadUrl={mediaUrl('/media/models/bouquet.glb')}>
                <ThreeBouquetStage
                  step={bouquetStep}
                  zoomed={bouquetZoom}
                  reducedMotion={reducedMotion}
                  replayNonce={bouquetReplayNonce}
                  onReplay={replayBouquet}
                  onStepChange={setBouquetStep}
                  onGlbAssemblyStart={() => clearInterval(bouquetTimerRef.current)}
                />
              </ActiveThreeStage>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="font-invite-serif italic text-3xl text-[#461E2B]">
                  Saw this...
                  <br />
                  And got this for uh. ♡
                </p>
                <p className="text-sm sm:text-base text-[#21191B]/82 leading-relaxed">
                  Because the first bouquet of 2027 had to belong to my favourite girl. To my
                  Cappuccino, from your Mocha Shot.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FCF9F5] border border-[#B69A72]/45 shadow-md space-y-4">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#702C3C]">
                  <span>Assembly Step {bouquetStep} / 14</span>
                  <span>{BOUQUET_STEP_LABELS[bouquetStep] || ''}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="14"
                  value={bouquetStep}
                  onChange={(e) => {
                    clearInterval(bouquetTimerRef.current);
                    setBouquetStep(Number(e.target.value));
                  }}
                  className="w-full accent-[#702C3C] cursor-pointer"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={replayBouquet}
                    className="px-4 py-2 rounded-full bg-[#702C3C] text-[#F7F1EA] text-xs uppercase tracking-[0.14em] hover:bg-[#461E2B] transition cursor-pointer"
                  >
                    Replay Assembly
                  </button>
                  <button
                    type="button"
                    onClick={() => setBouquetZoom((z) => !z)}
                    className="px-4 py-2 rounded-full border border-[#702C3C]/40 text-[#461E2B] text-xs uppercase tracking-[0.14em] hover:bg-[#EFE5DA] transition cursor-pointer"
                  >
                    {bouquetZoom ? 'Reset Zoom' : 'Toggle Close-Up'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CHOCOLATE BOX & CAKE PROMISE — LUXURY PATISSERIE EDITION */}
      <section
        id="gifts-stage"
        className="relative py-28 sm:py-36 px-4 sm:px-6 bg-gradient-to-b from-[#F7F1EA] via-[#FBF7F2] to-[#EFE5DA] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 16% 18%, rgba(217,181,177,0.34), transparent 48%), radial-gradient(circle at 84% 82%, rgba(182,154,114,0.22), transparent 50%)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16 space-y-3">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FCF9F5] border border-[#B69A72]/50 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#702C3C] font-sans-editorial shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#702C3C]" />
              Patisserie &amp; Promises
            </span>
            <h2 className="font-invite-serif text-4xl sm:text-6xl text-[#21191B] leading-[1.08] tracking-[-0.015em]">
              Sweet Treats &amp;{' '}
              <span className="italic text-[#702C3C]">A Cake Date.</span>
            </h2>
            <p className="font-letter-script text-3xl sm:text-4xl text-[#702C3C]/90">
              Handpicked indulgences for my favourite girl
            </p>
            <div className="mx-auto w-24 h-px bg-gradient-to-r from-transparent via-[#B69A72] to-transparent pt-1" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
            <article className="group relative rounded-[30px] bg-[#FCF9F5] border border-[#B69A72]/50 p-3 shadow-[0_28px_70px_-24px_rgba(70,30,43,0.2)] transition-shadow duration-500 hover:shadow-[0_34px_85px_-22px_rgba(70,30,43,0.28)]">
              <div className="h-full rounded-[22px] border border-[#B69A72]/28 bg-gradient-to-b from-[#FCF9F5] via-[#FAF4EC] to-[#F3E9DE]/75 p-6 sm:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE5DA] border border-[#B69A72]/45 text-[10px] uppercase tracking-[0.22em] text-[#702C3C] font-sans-editorial font-medium">
                      01 · Sweet Treats
                    </span>
                    <span className="font-letter-script text-2xl text-[#702C3C]/85">
                      Reserve Edition
                    </span>
                  </div>

                  <h3 className="font-invite-serif text-3xl sm:text-[40px] leading-[1.12] text-[#21191B] tracking-[-0.01em]">
                    The Burgundy{' '}
                    <span className="italic text-[#702C3C]">Chocolate Box</span>
                  </h3>

                  <p className="font-letter-body text-[15px] sm:text-base text-[#2E1C21]/84 leading-[1.82]">
                    Okay, I obviously couldn't forget this. Because I know someone has a serious
                    weakness for chocolates. Brownies, chocolates, Brownie Silk... I think we've
                    established the evidence. So here's a little chocolate-shaped reminder that I
                    pay attention to the things you love.
                  </p>
                </div>

                <ActiveThreeStage minHeightClass="min-h-[340px]" preloadUrl={mediaUrl('/media/models/chocolate-box.glb')}>
                  <ThreeChocolateStage
                    opened={chocoOpen}
                    onToggle={() => setChocoOpen((o) => !o)}
                    reducedMotion={reducedMotion}
                  />
                </ActiveThreeStage>

                <div className="pt-3 border-t border-[#B69A72]/25 text-center space-y-1">
                  <p className="font-letter-script text-3xl sm:text-4xl text-[#702C3C] leading-none">
                    For my sweetest chocolate lover. ♡
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#461E2B]/70 font-sans-editorial">
                    Tap to Unwrap · Interactive 3D Keepsake
                  </p>
                </div>
              </div>
            </article>

            <article
              id="cake-stage"
              className="group relative rounded-[30px] bg-[#FCF9F5] border border-[#B69A72]/50 p-3 shadow-[0_28px_70px_-24px_rgba(70,30,43,0.2)] transition-shadow duration-500 hover:shadow-[0_34px_85px_-22px_rgba(70,30,43,0.28)]"
            >
              <div className="h-full rounded-[22px] border border-[#B69A72]/28 bg-gradient-to-b from-[#FCF9F5] via-[#FAF4EC] to-[#F3E9DE]/75 p-6 sm:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE5DA] border border-[#B69A72]/45 text-[10px] uppercase tracking-[0.22em] text-[#702C3C] font-sans-editorial font-medium">
                      02 · A Cake Date?
                    </span>
                    <span className="font-letter-script text-2xl text-[#702C3C]/85">
                      Chef Mocha Shot
                    </span>
                  </div>

                  <h3 className="font-invite-serif text-3xl sm:text-[40px] leading-[1.12] text-[#21191B] tracking-[-0.01em]">
                    The Cake I'm Going to{' '}
                    <span className="italic text-[#702C3C]">Bake You</span>
                  </h3>

                  <p className="font-letter-body text-[15px] sm:text-base text-[#2E1C21]/84 leading-[1.82]">
                    And there's one more thing... Your favourite person is going to bake you a
                    cake. Yes babe. ME. 😭 I haven't forgotten that you deserve something made with
                    a little extra love. So save some space, okay? Because I intend to make you
                    smile, feed you cake and probably steal a bite of yours too.
                  </p>
                </div>

                <ActiveThreeStage minHeightClass="min-h-[340px]" preloadUrl={mediaUrl('/media/models/cake.glb')}>
                  <ThreeCakeStage
                    cakeStage={cakeStage}
                    onBake={handleBakeCake}
                    reducedMotion={reducedMotion}
                  />
                </ActiveThreeStage>

                <div className="pt-3 border-t border-[#B69A72]/25 text-center space-y-1">
                  <p className="font-letter-script text-3xl sm:text-4xl text-[#702C3C] leading-none">
                    Save some space for our date. ♡
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#461E2B]/70 font-sans-editorial">
                    Future Kitchen Date · Confirmed
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 8. THE LOVE BUTTON & MARRIAGE CERTIFICATE */}
      <section
        id="love-button"
        className="love-velvet-parchment-bg relative py-28 sm:py-36 px-4 sm:px-6 text-center overflow-hidden border-t border-[#B69A72]/35"
      >
        <DriftingPetals count={14} reducedMotion={reducedMotion} />

        {loveClicked && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(112,44,60,0.22),transparent_68%)]"
          />
        )}
        {loveBurst.map((b) => (
          <span
            key={b.id}
            className="pointer-events-none absolute left-1/2 top-1/2 z-30 text-2xl text-[#702C3C]"
            style={{
              '--tx': `${b.tx}px`,
              '--ty': `${b.ty}px`,
              '--rot': `${b.rot}deg`,
              animation: 'sealBurst 1.1s cubic-bezier(0.16,1,0.3,1) forwards',
            }}
          >
            {b.symbol}
          </span>
        ))}

        <div className="relative z-10 max-w-4xl mx-auto">
          {!(loveClicked && hasSigned) ? (
            <div className="max-w-2xl mx-auto rounded-[32px] bg-[#FCF9F5]/95 border border-[#B69A72]/55 p-3 shadow-[0_32px_80px_-24px_rgba(70,30,43,0.28)]">
              <div className="rounded-[24px] border border-[#B69A72]/30 bg-gradient-to-b from-[#FCF9F5] via-[#FAF3EA] to-[#F3E7DA]/80 px-6 py-10 sm:px-12 sm:py-14 space-y-8">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFE5DA] border border-[#B69A72]/50 text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#702C3C] font-sans-editorial shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#702C3C]" />
                    A Little Love Note
                  </span>

                  <h2 className="font-invite-serif text-3xl sm:text-5xl text-[#21191B] leading-[1.2] tracking-[-0.01em]">
                    Okay, Palak ji.
                    <br />
                    <span className="text-2xl sm:text-3xl font-normal text-[#461E2B]/85">
                      One last thing...
                    </span>
                    <br />
                    <span className="italic text-[#702C3C]">Who loves whom more?</span>
                  </h2>

                  <p className="font-letter-script text-3xl sm:text-4xl text-[#702C3C]/90 leading-snug pt-1">
                    I mean, I already know the answer.
                    <br />
                    But I want you to say it.
                  </p>

                  <div className="mx-auto w-24 h-px bg-gradient-to-r from-transparent via-[#B69A72] to-transparent pt-1" />
                </div>

                <div className="rounded-3xl bg-[#FCF9F5] border border-[#B69A72]/55 p-5 sm:p-7 shadow-inner space-y-4 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-[0.24em] text-[#702C3C] font-sans-editorial font-medium">
                      Sign Below to Seal &amp; Unlock
                    </span>
                    <button
                      type="button"
                      onClick={handleClearSignature}
                      className="text-[10px] uppercase tracking-[0.18em] text-[#461E2B]/75 hover:text-[#702C3C] transition cursor-pointer font-sans-editorial"
                    >
                      Clear Signature
                    </button>
                  </div>

                  <div className="relative rounded-2xl border border-dashed border-[#B69A72]/80 bg-[#FBF7F2] overflow-hidden shadow-sm">
                    <canvas
                      ref={signatureCanvasRef}
                      onPointerDown={handleSignatureDown}
                      onPointerMove={handleSignatureMove}
                      onPointerUp={handleSignatureUp}
                      onPointerCancel={handleSignatureUp}
                      className="w-full h-36 sm:h-40 touch-none cursor-crosshair block"
                    />
                    {!hasSigned && (
                      <p className="pointer-events-none absolute inset-0 flex items-center justify-center font-letter-script text-3xl sm:text-4xl text-[#702C3C]/35 select-none px-4 text-center">
                        Palak Ji, sign your name here...
                      </p>
                    )}
                    <div className="pointer-events-none absolute bottom-4 inset-x-8 border-b border-[#B69A72]/55" />
                  </div>

                  <p className="text-xs font-letter-body italic text-[#461E2B]/75 text-center">
                    {hasSigned
                      ? 'Signature captured ♡ Now tap the button below to make it official.'
                      : 'Draw your signature above to unlock the official seal.'}
                  </p>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={handleLoveClick}
                    disabled={!hasSigned}
                    aria-disabled={!hasSigned}
                    className={`inline-flex items-center gap-2.5 px-10 py-4 rounded-full text-xs sm:text-sm font-sans-editorial font-medium uppercase tracking-[0.22em] transition-all duration-300 ${
                      hasSigned
                        ? 'bg-gradient-to-r from-[#5A1D2C] via-[#702C3C] to-[#5A1D2C] text-[#FCF9F5] shadow-[0_18px_40px_-10px_rgba(112,44,60,0.65)] hover:scale-105 cursor-pointer ring-2 ring-[#B69A72]/60'
                        : 'bg-[#702C3C]/30 text-[#F7F1EA]/80 border border-[#B69A72]/40 cursor-not-allowed'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" /> I LOVE UHH MORE &lt;3
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="paper-unfold-real certificate-vellum-bg relative rounded-[30px] border-2 border-[#B69A72]/85 p-3 sm:p-5 shadow-[0_36px_95px_-22px_rgba(42,14,24,0.45)] text-left">
              <div className="relative rounded-[22px] border border-[#702C3C]/40 p-6 sm:p-10 md:p-12 space-y-8">
                {/* Decorative corner flourishes */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 w-7 h-7 border-t-2 border-l-2 border-[#B69A72]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 right-3 w-7 h-7 border-t-2 border-r-2 border-[#B69A72]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-3 w-7 h-7 border-b-2 border-l-2 border-[#B69A72]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-3 w-7 h-7 border-b-2 border-r-2 border-[#B69A72]"
                />

                {/* Certificate Header */}
                <div className="text-center space-y-3 border-b border-[#B69A72]/40 pb-7">
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <span className="px-3.5 py-1 rounded-full bg-[#EFE5DA] border border-[#B69A72]/55 text-[10px] uppercase tracking-[0.26em] text-[#702C3C] font-sans-editorial font-medium">
                      Official Keepsake · Registry No. 2027-∞
                    </span>
                  </div>
                  <h2 className="font-cert-display text-3xl sm:text-5xl text-[#461E2B] tracking-[0.06em] uppercase pt-1">
                    Certificate of Marriage
                  </h2>
                  <p className="font-letter-script text-3xl sm:text-5xl text-[#702C3C] leading-none">
                    Forever &amp; Always · Husband &amp; Wifee
                  </p>
                  <p className="font-letter-body italic text-xs sm:text-sm text-[#461E2B]/75">
                    Issued by the Court of Chaotic Love, Unheard Wishes &amp; Infinite Café Dates
                  </p>
                </div>

                {/* Polaroid of Us + Romantic Vow Note */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-5 flex justify-center">
                    <div className="relative w-full max-w-[280px] rounded-sm bg-[#FCF9F5] p-3 pb-5 border border-[#B69A72]/55 shadow-[0_20px_45px_-14px_rgba(42,14,24,0.35)] -rotate-2 hover:rotate-0 transition-transform duration-500">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#E9CECA]/85 border border-[#B69A72]/40 rotate-1 shadow-sm"
                      />
                      <EditorialMedia
                        imagePath="/media/memories/marriage-polaroid-us.webp"
                        slotId="marriage-polaroid-us"
                        label="Us · Husband & Wifee"
                        aspectClass="aspect-[4/5]"
                        onExpand={() =>
                          openLightbox(
                            [
                              {
                                label: 'Official Husband & Wifee ♡',
                                dateLabel: 'Sealed for 2027 & Always',
                                caption: 'My Cappuccino & her Mocha Shot — official forever.',
                                imagePath: '/media/memories/marriage-polaroid-us.webp',
                              },
                            ],
                            0
                          )
                        }
                      />
                      <div className="mt-3 text-center space-y-0.5">
                        <p className="font-letter-script text-3xl text-[#461E2B] leading-none">
                          Us · Forever ♡
                        </p>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#702C3C]/80 font-sans-editorial">
                          Mocha Shot &amp; Cappuccino
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-5 text-center md:text-left">
                    <p className="font-cert-display text-xs uppercase tracking-[0.24em] text-[#702C3C]">
                      Be It Known That
                    </p>
                    <p className="font-invite-serif italic text-3xl sm:text-4xl text-[#461E2B] leading-snug">
                      So now it&apos;s official—we are husband and wifee. ♡
                    </p>
                    <p className="font-letter-body text-sm sm:text-base text-[#2E1C21]/90 leading-[1.88]">
                      This certifies that{' '}
                      <span className="font-semibold text-[#461E2B]">Palak Ji (Cappuccino)</span>{' '}
                      and{' '}
                      <span className="font-semibold text-[#461E2B]">Akash (Mocha Shot)</span>{' '}
                      are officially bound by endless nok-jhoks, stolen kisses, Doraemon-bag
                      chocolates, and a lifetime of choosing each other on every single day.
                    </p>
                    <p className="font-letter-body italic text-sm sm:text-base text-[#702C3C] leading-relaxed bg-[#EFE5DA]/65 border-l-2 border-[#702C3C] pl-4 py-2.5 rounded-r-xl">
                      “Okay fineeee, you win this one. You&apos;re my official wifee now,
                      M&apos;love—and I&apos;m going to love you even more tomorrow, and every day
                      after that.”
                    </p>
                  </div>
                </div>

                {/* Signatures & Wax Seal */}
                <div className="pt-6 border-t border-[#B69A72]/40 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end text-center">
                  <div className="space-y-2">
                    <div className="h-16 flex items-end justify-center border-b border-[#B69A72]/70 pb-1.5">
                      {signatureDataUrl && (
                        <img
                          src={signatureDataUrl}
                          alt="Palak's signature"
                          className="max-h-14 object-contain"
                        />
                      )}
                    </div>
                    <p className="font-cert-display text-[11px] uppercase tracking-[0.2em] text-[#461E2B]">
                      Palak Ji · Official Wifee
                    </p>
                    <p className="text-[10px] text-[#702C3C]/80 font-sans-editorial">
                      Signed by Cappuccino
                    </p>
                  </div>

                  <div className="flex flex-col items-center justify-center py-1">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#8D384D] via-[#702C3C] to-[#461E2B] border-2 border-[#B69A72] shadow-lg flex flex-col items-center justify-center text-[#FCF9F5]">
                      <span className="font-cert-display text-[10px] tracking-[0.18em]">SEALED</span>
                      <span className="font-letter-script text-2xl leading-none text-[#E9CECA]">
                        2027
                      </span>
                      <span className="text-[9px] tracking-[0.15em] text-[#E9CECA]">♡</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="h-16 flex items-end justify-center border-b border-[#B69A72]/70 pb-1.5">
                      <span className="font-letter-script text-4xl text-[#461E2B] leading-none">
                        Mocha Shot
                      </span>
                    </div>
                    <p className="font-cert-display text-[11px] uppercase tracking-[0.2em] text-[#461E2B]">
                      Akash · Official Husband
                    </p>
                    <p className="text-[10px] text-[#702C3C]/80 font-sans-editorial">
                      Yours Always &amp; Forever
                    </p>
                  </div>
                </div>

                {/* Footer Status & Re-sign */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-[11px] text-[#702C3C]/80">
                  <span>{notifyStatus}</span>
                  <button
                    type="button"
                    onClick={handleClearSignature}
                    className="px-3.5 py-1.5 rounded-full bg-[#EFE5DA] border border-[#B69A72]/50 text-[#461E2B] text-[10px] uppercase tracking-[0.16em] hover:bg-[#E9CECA] transition cursor-pointer"
                  >
                    Re-Sign Certificate
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 9. THE FINAL SCENE */}
      <section className="relative py-28 sm:py-36 px-6 bg-[#2A0E18] text-[#F7F1EA] text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(112,44,60,0.6),rgba(24,8,14,0.97)_75%)]" />
        <DriftingPetals count={22} reducedMotion={reducedMotion} />

        <div className="relative z-10 max-w-4xl mx-auto space-y-8">
          <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-xl mx-auto">
            <div className="rounded-2xl bg-[#F7F1EA]/10 border border-[#B69A72]/35 p-4 backdrop-blur-sm">
              <p className="font-invite-script text-xl text-[#E9CECA]">3D Bouquet</p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#D9B5B1] mt-1">
                Roses &amp; Eucalyptus
              </p>
            </div>
            <div className="rounded-2xl bg-[#F7F1EA]/10 border border-[#B69A72]/35 p-4 backdrop-blur-sm">
              <p className="font-invite-script text-xl text-[#E9CECA]">Chocolates</p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#D9B5B1] mt-1">
                Burgundy Reserve
              </p>
            </div>
            <div className="rounded-2xl bg-[#F7F1EA]/10 border border-[#B69A72]/35 p-4 backdrop-blur-sm">
              <p className="font-invite-script text-xl text-[#E9CECA]">Cake Promise</p>
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#D9B5B1] mt-1">
                Baked by Mocha Shot
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#F7F1EA]/88 max-w-2xl mx-auto leading-relaxed">
            2026 gave us so many little stories. Let's make 2027 another year full of them. More
            places we never thought we'd go. More cafés we haven't discovered. More random dates.
            More chocolates disappearing from my bag. More pictures for @chaoticallyus. More moments
            where we simply choose each other. And yes... Let's go on our date soon, babe. Your
            Mocha Shot is waiting.
          </p>

          <h2 className="font-invite-serif text-4xl sm:text-6xl leading-tight">
            If I could gift you a year...
            <br />
            <span className="italic text-[#E9CECA]">I'd fill it with us.</span>
          </h2>
          <p className="font-invite-script text-3xl sm:text-4xl text-[#D9B5B1]">
            Happy New Year, my SweetHeart. ❤️
          </p>
          <button
            type="button"
            onClick={() => {
              setHugsShown(true);
              const msg =
                "Heyy Akash, my official husband!! ❤️ Your Cappuccino just finished reliving our 2026 & signed the certificate — I'm coming to collect all my 2027 hugs right now 🫂✨ Happy New Year, M'love! Forever yours, Palak (your official wifee) ♡";
              window.open(
                `https://wa.me/917719520278?text=${encodeURIComponent(msg)}`,
                '_blank',
                'noopener,noreferrer'
              );
            }}
            className="px-9 py-4 rounded-full bg-[#F7F1EA] text-[#461E2B] text-xs sm:text-sm font-medium uppercase tracking-[0.2em] hover:bg-[#E9CECA] transition cursor-pointer shadow-xl"
          >
            COME COLLECT YOUR HUGS ♡
          </button>
          {hugsShown && (
            <p className="text-sm text-[#E9CECA]">
              Warmest hugs reserved for Palak Ji — 2027 &amp; always. ♡
            </p>
          )}
        </div>
      </section>

      {/* Lightbox Modal with Prev/Next Navigation */}
      {lightbox && (() => {
        const activeItem = lightbox.items[lightbox.index];
        const rawMediaPath = activeItem?.videoPath || activeItem?.imagePath || '';
        const resolvedMediaUrl = mediaUrl(rawMediaPath);
        const showAsVideo = isVideoPath(rawMediaPath);

        return (
          <div
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#18080E]/88 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-fit min-w-[min(92vw,340px)] max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FCF9F5] text-[#21191B] p-5 sm:p-7 shadow-2xl space-y-4"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#EFE5DA] flex items-center justify-center text-[#461E2B] hover:bg-[#702C3C] hover:text-[#F7F1EA] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="pr-10">
                <p className="text-xs uppercase tracking-[0.2em] text-[#702C3C]">
                  {activeItem?.dateLabel}
                </p>
                <h3 className="font-invite-serif text-2xl sm:text-3xl text-[#21191B]">
                  {activeItem?.label}
                </h3>
              </div>

              {resolvedMediaUrl && (
                <div className="flex justify-center">
                  {showAsVideo ? (
                    <video
                      key={resolvedMediaUrl}
                      src={resolvedMediaUrl}
                      controls
                      autoPlay
                      loop
                      playsInline
                      className="block max-h-[65vh] w-auto max-w-full rounded-2xl border border-[#B69A72]/45 shadow-md bg-[#18080E]"
                    />
                  ) : (
                    <img
                      key={resolvedMediaUrl}
                      src={resolvedMediaUrl}
                      alt={activeItem?.label || 'Memory Frame'}
                      className="block max-h-[65vh] w-auto max-w-full rounded-2xl border border-[#B69A72]/45 shadow-md object-contain"
                    />
                  )}
                </div>
              )}

              <p className="text-sm text-[#21191B]/82 leading-relaxed text-center max-w-lg mx-auto">
                {activeItem?.caption}
              </p>
              {lightbox.items.length > 1 && (
                <div className="flex items-center justify-between pt-2 border-t border-[#B69A72]/30">
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((lb) => ({
                        ...lb,
                        index: (lb.index - 1 + lb.items.length) % lb.items.length,
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#EFE5DA] text-xs text-[#461E2B] hover:bg-[#E9CECA] transition cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" /> Prev
                  </button>
                  <span className="text-xs text-[#702C3C]">
                    {lightbox.index + 1} / {lightbox.items.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((lb) => ({
                        ...lb,
                        index: (lb.index + 1) % lb.items.length,
                      }))
                    }
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#EFE5DA] text-xs text-[#461E2B] hover:bg-[#E9CECA] transition cursor-pointer"
                  >
                    Next <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
}