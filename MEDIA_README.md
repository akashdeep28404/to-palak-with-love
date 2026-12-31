# Palak 2027 Wish — Permanent Media & 3D Asset Guide

This guide lists **every photo, GIF, video, audio track, and 3D `.GLB` model** referenced by `make_cake_replay_assembly_match_14_step_replay.tsx`, with the **exact file paths and casing** required.

---

## How Permanent Media Works

There are two ways to attach media:

### Option A: Permanent Static Files (Recommended for Sharing / Deploying)
Place your files inside your app's `public/` folder so they resolve at `/media/...` on every device and browser:

```text
public/
└── media/
    ├── audio/
    │   └── what-makes-you-beautiful.mp3
    ├── memories/
    │   └── (all chapter photos, GIFs, and MP4s listed below)
    └── models/
        ├── bouquet.glb
        ├── bouquet-final.glb
        ├── chocolate-box.glb
        ├── chocolate.glb
        ├── cake.glb
        └── cake-assembled.glb
```

> **Important:** Filenames and extensions are **case-sensitive** on most web hosts (Vercel, Netlify, Linux). Match the exact spelling, spaces, and double extensions (such as `.JPG.jpg`) shown below.

### Option B: Quick In-Browser Upload (Local Browser Only)
If you click **Upload / Swap** on any card, song button, or 3D stage, the file is saved in your browser's IndexedDB (`palak-2027-keepsake-db`). That persists across reloads **only on your current browser/device**—it will not carry over when you send the link to Palak. For a shareable site, always put the files in `public/media/...`.

---

## 1. Background Music

| Slot | Exact Path | Notes |
| --- | --- | --- |
| Main Song | `/media/audio/what-makes-you-beautiful.mp3` | Loops automatically when unlocked or when **Play Song** is clicked. |

---

## 2. 3D Models (`.GLB`)

| Section | Slot | Exact Path | Notes |
| --- | --- | --- | --- |
| **A Bouquet for You** | 14-Step Animated Bouquet | `/media/models/bouquet.glb` | Plays on **Assemble 14-Step ♡** / **Replay Assembly**. |
| **A Bouquet for You** | Final Bouquet | `/media/models/bouquet-final.glb` | Shown automatically after the 14-step animation finishes (360° spin). |
| **Sweet Treats** | Chocolate Gift Box | `/media/models/chocolate-box.glb` | Shown when the box is closed. |
| **Sweet Treats** | Unwrapped Chocolate | `/media/models/chocolate.glb` | Shown when the box is opened. |
| **A Cake Date?** | Animated / Assemble Cake | `/media/models/cake.glb` | Plays on **Assemble Promise Cake ♡** / **Replay Assembly ♡**. |
| **A Cake Date?** | Completed Cake | `/media/models/cake-assembled.glb` | Shown automatically after cake assembly completes (360° spin). |

---

## 3. Chapter 01 — January 2026 (`How Our Year Began.`)

| Label | Type | Exact Path |
| --- | --- | --- |
| Movie Date · Mocha & Brownie | Video (`.mp4`) | `/media/memories/jan-19-movie.mp4` |
| Burger King Date | Photo | `/media/memories/Burgerking.JPG.jpg` |
| Our Iconic Handshake | Video (`.mp4`) | `/media/memories/jan-19-handshake-video.mp4` |
| Tan Cafe · Coffee & Croissant | Photo | `/media/memories/Tan Cafe.JPG.jpg` |
| Highway Sweet Potatoes | Video (`.mp4`) | `/media/memories/jan-19-sweet-potatoes.mp4` |
| Waheguru Blessings | Video (`.mp4`) | `/media/memories/jan-19-waheguru.mp4` |
| Pasta Made For Me | Photo | `/media/memories/Pasta.JPG.jpg` |
| Tao Bao Korean Cafe | Photo | `/media/memories/TaoBao.JPG.jpg` |
| Churi House · Chai, Maska Bun & Maggi | Photo | `/media/memories/Churihouse.JPG.jpg` |
| Us Being Cute ♡ | Video (`.mp4`) | `/media/memories/jan-cafe-selfie.mp4` |
| Sports Day · Walking in Sync | Video (`.mp4`) | `/media/memories/jan-sports-day-walk.mp4` |

---

## 4. Chapter 02 — February 2026 (`My Forever Valentine.`)

| Label | Type | Exact Path |
| --- | --- | --- |
| Fresh Roses For You (7 Feb) | Video (`.MP4`) | `/media/memories/valentine-roses.MP4` |
| Chocolate Day Treats (9 Feb) | Video (`.MP4`) | `/media/memories/valentine-chocolates.MP4` |
| Little Surprises & Promises (11 Feb) | Photo | `/media/memories/valentine-surprises.jpg` |
| Tightest Hugs & Smiles (12 Feb) | Photo | `/media/memories/valentine-hugs.jpg` |
| My Forever Valentine (14 Feb) | Photo | `/media/memories/valentine-forever.jpg` |

---

## 5. Chapter 03 — 28 April 2026 (`My Birthday.`)

| Label | Type | Exact Path |
| --- | --- | --- |
| Main Birthday Polaroid | Photo | `/media/memories/birthday-akash-01.jpg` |
| Midnight Wishes Polaroid | Photo | `/media/memories/birthday-akash-02.jpg` |
| Best Birthday Gift Polaroid | Video (`.mp4`) | `/media/memories/birthday-akash-03.mp4` |
| Birthday Smiles Polaroid | Video (`.mp4`) | `/media/memories/birthday-akash-04.mp4` |
| Cake & Smiles | GIF | `/media/memories/birthday-akash-gif-01.gif` |
| Birthday Laughs | Video (`.MP4`) | `/media/memories/birthday-akash-gif-02.MP4` |
| Favourite Moment | Video (`.mp4`) | `/media/memories/birthday-akash-gif-03.mp4` |
| Sweetest Memories | Video (`.mp4`) | `/media/memories/birthday-akash-gif-04.mp4` |

---

## 6. Chapter 04 — September 2026 (`Wonderland`)

| Label | Type | Exact Path |
| --- | --- | --- |
| Ferris Wheel | Video (`.MP4`) | `/media/memories/wonderland-ferris.MP4` |
| Waterslides / Main Cover | Video (`.MP4`) | `/media/memories/wonderland-01.MP4` |
| OG Soaked Clothes | Video (`.MP4`) | `/media/memories/wonderland-soaked.MP4` |
| Pizzas & Camera | Video (`.MP4`) | `/media/memories/wonderland-pizza.MP4` |
| Rides & Screams | Video (`.MP4`) | `/media/memories/wonderland-02.MP4` |
| Little Bruise, Big Smiles | Video (`.MP4`) | `/media/memories/wonderland-03.MP4` |
| Camera Captures | Video (`.MP4`) | `/media/memories/wonderland-04.MP4` |
| Unspoken Wish | Video (`.mp4`) | `/media/memories/wonderland-05.mp4` |
| Wonderland Film / Polaroid Video | Video (`.MP4`) | `/media/memories/wonderland-video-01.MP4` |
| Brownie Silk (Secret Reveal 1) | Photo | `/media/memories/brownie-silk-01.jpg` |
| Brownie Silk (Secret Reveal 2 — Sweetest Bite) | Video (`.MP4`) | `/media/memories/brownie-silk-02.MP4` |
| Brownie Silk (Secret Reveal 3 — Chocolate Happiness) | Video (`.MP4`) | `/media/memories/brownie-silk-03.MP4` |
| Gift Shop Fun ♡ (Secret Reveal 4) | Video (`.MP4`) | `/media/memories/wonderland-giftshop-01.MP4` |
| More Gift Shop Chaos (Secret Reveal 5) | Photo | `/media/memories/wonderland-giftshop-02.jpg` |
| Walking Together (Wonderland 1) | Video (`.mp4`) | `/media/memories/wonderland-walk-01.mp4` |
| Side by Side (Wonderland 2) | Photo | `/media/memories/wonderland-walk-02.jpg` |
| Us in Step ♡ (Wonderland 3) | Video (`.MP4`) | `/media/memories/wonderland-walk-03.MP4` |

---

## 7. Chapter 05 — 25 October 2026 (`My Girl Turned 20.`)

| Label | Type | Exact Path |
| --- | --- | --- |
| Main 20th Birthday Polaroid | Photo | `/media/memories/birthday-palak-01.jpg` |
| A Wish for You ♡ Polaroid | Photo | `/media/memories/birthday-palak-wish.jpg` |
| Birthday Queen Polaroid | Video (`.MP4`) | `/media/memories/birthday-palak-02.MP4` |
| Celebrating You Polaroid | Video (`.MP4`) | `/media/memories/birthday-palak-03.MP4` |
| Smiles & Cake Polaroid | Video (`.MP4`) | `/media/memories/birthday-palak-04.MP4` |
| Forever My Favourite ♡ Polaroid | Video (`.MP4`) | `/media/memories/birthday-palak-05.MP4` |
| Birthday Girl Glow | Video (`.MP4`) | `/media/memories/birthday-palak-gif-01.MP4` |
| Cake & Cute Drama | Video (`.MP4`) | `/media/memories/birthday-palak-gif-02.MP4` |
| Happy 20th ♡ | Video (`.MP4`) | `/media/memories/birthday-palak-gif-03.MP4` |

---

## 8. Chapter 06 — Random Jalandhar Dates (`The Doraemon Bag Chronicles.`)

| Label | Type | Exact Path |
| --- | --- | --- |
| Pizzaaaaa!!! | Video (`.MP4`) | `/media/memories/jalandhar-dates-01.MP4` |
| McD mei v Treats`<3` | Photo (`.jpeg`) | `/media/memories/jalandhar-dates-02.jpeg` |
| Late Night Choco cravings for my girl !! | Video (`.MP4`) | `/media/memories/jalandhar-dates-03.MP4` |

---

## 9. Chapter 07 — 15–16 December 2026 (`Gurgaon`)

| Label | Type | Exact Path |
| --- | --- | --- |
| Ambience Mall | Photo | `/media/memories/gurgaon-01.jpg` |
| Coffee Cafe `<3` | Photo | `/media/memories/gurgaon-mall-02.jpg` |
| Menuu !! | Photo | `/media/memories/gurgaon-mall-03.jpg` |
| Cappuccino | Photo | `/media/memories/gurgaon-cappuccino.jpg` |
| Sweetheart pouring herself in`<3` | Video (`.MOV`) | `/media/memories/gurgaon-waffle.MOV` |
| The Bus Ride Back (Cover Photo) | Photo | `/media/memories/gurgaon-bus.jpg` |
| The Bus Ride Back (Video) | Video (`.mp4`) | `/media/memories/gurgaon-video-01.mp4` |
| Exploring Together | Video (`.MP4`) | `/media/memories/gurgaon-02.MP4` |
| Just Us in Gurgaon | Video (`.MP4`) | `/media/memories/gurgaon-03.MP4` |

---

## 10. Chapter 08 — Park Date (`Us Being Us <3`)

| Label | Type | Exact Path |
| --- | --- | --- |
| Slow Walks & Sunbeams | Video (`.MP4`) | `/media/memories/park-date-01.MP4` |
| Candid Laughs | Photo | `/media/memories/park-date-02.jpg` |
| Us Being Us `<3` | Video (`.mp4`) | `/media/memories/park-date-03.mp4` |
| Silly Little Poses | Video (`.MP4`) | `/media/memories/park-date-04.MP4` |
| Your Smile in Golden Hour | Photo | `/media/memories/park-date-05.jpg` |
| Wishing Time Would Pause | Photo | `/media/memories/park-date-06.jpg` |

---

## 11. `@chaoticallyus` & Marriage Certificate

| Label | Type | Exact Path |
| --- | --- | --- |
| `@chaoticallyus` Channel Frame | Photo | `/media/memories/chaoticallyus-01.jpg` |
| Marriage Certificate Polaroid (Us) | Photo | `/media/memories/marriage-polaroid-us.jpg` |

---

## Quick Tips
* **Videos (`.mp4`)**: Keep clips short (H.264 `.mp4`) so Polaroid and loop cards autoplay smoothly on mobile and desktop.
* **GIFs (`.gif`)**: Standard animated `.gif` files work directly in the 6 birthday GIF slots.
* **Photos**: If your phone photos are `.HEIC`, convert them to `.jpg` before placing them in `public/media/memories/`.
