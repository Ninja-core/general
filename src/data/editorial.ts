import { webpImage } from '../config/images';

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: 'Festival Guide' | 'Attar & Fragrance' | 'Ritual & Care';
  readTime: string;
  date: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string;
    bullets?: string[];
  }[];
  relatedTags: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'ramzan-essentials',
    title: 'Ramzan Essentials Checklist for Homes & Ziyarat in Jammu',
    category: 'Festival Guide',
    readTime: '4 min read',
    date: '2026-03-01',
    coverImage: webpImage('blog/ramzan-essentials'),
    coverAlt: 'Crystal attar bottle, brass loban burner, wooden tasbeeh, white prayer cap and green prayer mat',
    excerpt: 'Prepare peacefully for Taraweeh, Jumme ki Raat, and Eid with breathable cotton topis, cushioned janamaz, alcohol-free attars, and pure loban.',
    sections: [
      {
        heading: '1. Breathable Prayer Wear for Long Taraweeh Nights',
        body: 'Choosing an airy white jali topi or foldable cotton rumali cap keeps you comfortable during congregational prayers. Pair it with a cushioned velvet janamaz for supportive sujood at home or while travelling.',
        bullets: [
          'White Jali Prayer Cap for daily breathability',
          'Embroidered Rumali Topi for Eid & Friday gatherings',
          'Emerald Velvet Janamaz with non-slip backing',
        ],
      },
      {
        heading: '2. Pure Alcohol-Free Attar & Evening Loban Dhuni',
        body: 'Traditional Kannauj-style rose, mogra, and oud blends stay gentle on the skin and clothes without alcohol. Burning a small pinch of clean Sumatra-style loban resin on Thursday evenings brings calm fragrance throughout the house.',
      },
      {
        heading: '3. Tasbeeh & Dargah Ziyarat Preparation',
        body: 'Keep a smooth 99-bead rosewood or cool green agate tasbeeh handy for daily dhikr, along with fresh rose petals and a neatly packed floral or velvet zari chadar when visiting local shrines in Jammu.',
      },
    ],
    relatedTags: ['ramzan', 'eid', 'jumme ki raat', 'tasbeeh', 'janamaz'],
  },
  {
    id: 'blog-2',
    slug: 'diwali-pooja-checklist',
    title: 'Complete Diwali & Navratri Pooja Samagri Checklist (Jammu Edition)',
    category: 'Festival Guide',
    readTime: '5 min read',
    date: '2026-10-15',
    coverImage: webpImage('blog/diwali-pooja-checklist'),
    coverAlt: 'Brass pooja thali with glowing earthen clay diyas, marigold garlands, camphor, kumkum and chandan',
    excerpt: 'From local potter terracotta diyas and akhand jyot brass lamps to pure bhimseni camphor, kumkum, roli, and fresh genda malas — everything in one list.',
    sections: [
      {
        heading: '1. Diyas, Pure Cotton Wicks & Akhand Jyot Care',
        body: 'Before lighting earthen mitti diyas, soak them in clean water for two hours and let them dry so they absorb less oil. Use hand-rolled pure cotton phool batti for steady golden flames.',
        bullets: [
          '12 to 24 handmade terracotta clay diyas for doorways and balconies',
          'Heavy solid brass diya for the main home mandir',
          '100-piece unbleached cotton wicks & pure camphor tablets for aarti',
        ],
      },
      {
        heading: '2. Tilak, Chandan & Natural Dhoop Purification',
        body: 'Keep fresh crimson kumkum, scarlet roli, and cooling sandalwood chandan powder in clean katoris on your brass pooja thali. Light bamboo-free guggal and chandan dhoop sticks before beginning aarti.',
      },
      {
        heading: '3. Fresh Marigold Garlands & Reusable Torans',
        body: 'Pre-order morning-fresh genda garlands for the main shrine and use washable 5-ft artificial marigold malas along main doors and staircases across all nine days of Navratri or the five days of Diwali.',
      },
    ],
    relatedTags: ['diwali', 'navratri', 'pooja kit', 'diya', 'camphor'],
  },
  {
    id: 'blog-3',
    slug: 'how-to-choose-attar',
    title: 'How to Choose a Real Alcohol-Free Attar: Rose, Mogra, Oud & Chandan',
    category: 'Attar & Fragrance',
    readTime: '4 min read',
    date: '2026-08-20',
    coverImage: webpImage('blog/how-to-choose-attar'),
    coverAlt: 'Artisan crystal attar bottles beside fresh pink rose petals, sandalwood chips and saffron strands',
    excerpt: 'Learn how traditional hydro-distilled Kannauj attars differ from synthetic sprays, how to test skin longevity, and which note suits each season.',
    sections: [
      {
        heading: '1. Check the Base: Sandalwood Oil vs. Synthetic Solvents',
        body: 'Authentic Indian attars are steam-distilled into a mild natural base rather than denatured alcohol. On the wrist, a genuine attar feels silky, warms gently over 15 minutes, and never stings.',
      },
      {
        heading: '2. Matching Fragrance Notes to Season & Occasion',
        body: 'Light floral attars bloom beautifully in warm Jammu summers, while deep resinous woods shine in cool winter evenings and festive gatherings.',
        bullets: [
          'Rose & Mogra: Cooling, fresh, ideal for daily morning prayers & summer',
          'Chandan (Sandalwood): Grounding, meditative, suited for temple rituals & calm focus',
          'Oud & Kesar: Rich, warm, long-lasting for winter evenings, Urs, Eid & Diwali',
        ],
      },
      {
        heading: '3. How to Apply & Store Attar Properly',
        body: 'Dab one tiny drop on pulse points (wrists, behind ears, or collar edges) without rubbing harshly. Keep crystal glass vials upright away from direct sunlight so natural botanical oils stay fresh for years.',
      },
    ],
    relatedTags: ['attar', 'rose', 'mogra', 'oud', 'chandan', 'kesar'],
  },
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Harpreet Sharma',
    area: 'Gandhi Nagar, Jammu',
    faithTag: 'Mandir & Navratri Kit',
    rating: 5,
    quote: 'Ordered the Diwali Festival Pooja Kit and brass diya for our home mandir. Everything was packed neatly and delivered the same afternoon without missing a single item.',
  },
  {
    id: 'rev-2',
    name: 'Imran Qureshi',
    area: 'Talab Tillo, Jammu',
    faithTag: 'Dargah Chadar & Oud Attar',
    rating: 5,
    quote: 'The green velvet zari chadar and 6ml Oud attar were genuinely high quality and respectfully packed. Great to have a reliable shop in Swankha delivering across Jammu.',
  },
  {
    id: 'rev-3',
    name: 'Sunita Devi',
    area: 'Swankha Morh',
    faithTag: 'Fresh Marigold & Kapoor',
    rating: 5,
    quote: 'Our family has trusted this Swankha store for years. Now we pre-order fresh genda malas, pure camphor, and gulab agarbatti on WhatsApp in two minutes.',
  },
  {
    id: 'rev-4',
    name: 'Tariq Ahmed',
    area: 'Bari Brahmana',
    faithTag: 'Ramzan Prayer Combo',
    rating: 5,
    quote: 'Picked up white jali topis, 99-bead agate tasbeeh, and rose attar for Ramzan. Honest prices, zero alcohol attar, and cash on delivery was super convenient.',
  },
];
