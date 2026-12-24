// All site content in one place. Prices = pricing/packages.md (launch prices).
export const CONTACT = {
  email: 'cravecutsbyahmed@gmail.com',
  instagram: 'https://instagram.com/cravecutsbyahmed',
  handle: '@cravecutsbyahmed',
  fiverr: 'https://www.fiverr.com/s/kX2mA2N',
  upwork: 'https://www.upwork.com/freelancers/~01f5ef81da407bba72',
  // Web3Forms access key: it is public by design (can only email Ahmed's inbox). Get it at web3forms.com.
  web3formsKey: 'c9680a10-4fae-403b-8eb1-232fa7620655',
  // WhatsApp number in international format, digits only (no +, no spaces). Empty = button hidden.
  whatsapp: '923333093878',
  whatsappText: "Hi Ahmed, I saw your reels on cravecuts.vercel.app and I'd like a promo reel for my restaurant.",
}

// Concept reels for FICTIONAL brands. Never present as client work.
export const REELS = [
  { slug: 'saffron-and-bean', brand: 'Saffron & Bean', style: 'Café', city: 'Dubai Marina', cat: 'Cafés & sweets' },
  { slug: 'blaze-and-bun', brand: 'Blaze & Bun', style: 'Burgers', city: 'London', cat: 'Burgers & grill' },
  { slug: 'zaitoon-grill', brand: 'Zaitoon Grill', style: 'Arabic grill', city: 'Downtown Dubai', cat: 'Arabic & Ramadan' },
  { slug: 'dewra-serum', brand: 'Dewra', style: 'UGC skincare ad', city: 'Online brand', cat: 'Product ads' },
  { slug: 'velvet-and-crumb', brand: 'Velvet & Crumb', style: 'Desserts', city: 'Brooklyn', cat: 'Cafés & sweets' },
  { slug: 'ember-and-slice', brand: 'Ember & Slice', style: 'Pizza', city: 'Chicago', cat: 'Restaurants & hotels' },
  { slug: 'sable-room', brand: 'Sable Room', style: 'Fine dining', city: 'Riyadh', cat: 'Restaurants & hotels' },
  { slug: 'smoke-and-timber', brand: 'Smoke & Timber', style: 'Texas BBQ', city: 'Austin', cat: 'Burgers & grill' },
  { slug: 'masala-lane', brand: 'Masala Lane', style: 'Biryani & curry', city: 'Birmingham', cat: 'Restaurants & hotels' },
  { slug: 'noor-majlis', brand: 'Noor Majlis', style: 'Ramadan iftar', city: 'Dubai', cat: 'Arabic & Ramadan' },
  { slug: 'yolk-and-linen', brand: 'Yolk & Linen', style: 'Brunch café', city: 'Manchester', cat: 'Cafés & sweets' },
  { slug: 'holler-and-crunch', brand: 'Holler & Crunch', style: 'Hot chicken', city: 'Atlanta', cat: 'Burgers & grill' },
  { slug: 'neon-dallah', brand: 'Neon Dallah', style: 'Karak cafeteria', city: 'Sharjah', cat: 'Arabic & Ramadan' },
  { slug: 'jamr-and-saj', brand: 'Jamr & Saj', style: 'Street food', city: 'Jeddah', cat: 'Arabic & Ramadan' },
  { slug: 'copper-crema', brand: 'Copper Crema', style: 'Specialty coffee', city: 'London', cat: 'Cafés & sweets' },
  { slug: 'hilal-and-honey', brand: 'Hilal & Honey', style: 'Ramadan sweets', city: 'Riyadh', cat: 'Arabic & Ramadan' },
  { slug: 'noon-and-nutmeg', brand: 'Noon & Nutmeg', style: 'Neighbourhood cafe', city: 'Doha', cat: 'Cafés & sweets' },
  { slug: 'alder-and-dune', brand: 'Alder & Dune', style: 'Luxury hotel', city: 'Dubai', cat: 'Restaurants & hotels' },
  { slug: 'double-cheeseburger', brand: 'Unbranded sample', style: 'Burger fast cut', city: 'any city', cat: 'Burgers & grill' },
]

export const CATEGORIES = ['Cafés & sweets', 'Burgers & grill', 'Arabic & Ramadan', 'Restaurants & hotels', 'Product ads']

export const FEATURES = [
  { icon: 'menu', title: 'Menu & prices on screen', body: 'Your dishes and exact prices appear right on the reel, so viewers know what to order.' },
  { icon: 'offer', title: 'Offer card built in', body: 'Meal deal, weekend offer or family feast, shown as a bold card before the end.' },
  { icon: 'music', title: 'Beat-synced music', body: 'Every cut lands on the beat. Original, royalty-free music, safe for Instagram, TikTok and YouTube.' },
  { icon: 'camera', title: 'No filming day', body: 'Food shots are AI-generated to match photos of your real dishes. Or I edit your own clips.' },
  { icon: 'language', title: 'Arabic or English', body: 'On-screen text in English, with an Arabic version available for Gulf audiences.' },
  { icon: 'phone', title: 'Ready to post', body: '9:16 vertical, 1080×1920, with a cover image and caption on Standard and Premium.' },
]

export const STEPS = [
  { title: 'Send', body: 'Your menu, prices, offer and clear photos of your dishes.' },
  { title: 'I plan', body: 'Hook, food scenes, on-screen prices and the end card.' },
  { title: 'Draft', body: 'Your 9:16 reel with beat-synced music, to watch on your phone.' },
  { title: 'Final', body: 'Revisions, then post it on Instagram, TikTok and Shorts.' },
]

export const PACKAGES = [
  { tier: 'Basic', name: 'Single Reel', price: 45, items: ['1 reel · 15–20 sec', '3 food scenes', '3 menu items + prices', 'Logo + end card', '1 revision · 4 days'] },
  { tier: 'Standard', name: 'Promo Reel', price: 85, popular: true, items: ['1 reel · 25–30 sec', '4 food scenes', '4 items + offer card', 'Cover image + caption', '2 revisions · 3 days'] },
  { tier: 'Premium', name: 'Reel Pack', price: 180, items: ['3 reels · 25–30 sec each', 'Different dishes or offers', 'Covers + captions', '3 revisions', '6 days'] },
]

// New Year offer = founding-client offer in pricing/packages.md. Hides itself after `ends`.
// Set `on: false` as soon as 3 clients have paid.
export const OFFER = { on: true, prices: { Basic: 30, Standard: 60, Premium: 120 }, ends: '2027-01-15T23:59:59+05:00', endsLabel: '15 January' }
export const OFFER_LIVE = OFFER.on && Date.now() < Date.parse(OFFER.ends)
// Offer price of a package, or undefined when there is no offer on it right now.
export const offerPrice = (tier) => (OFFER_LIVE ? OFFER.prices[tier] : undefined)

export const MONTHLY = { price: 240, body: '4 Standard reels a month (one a week), covers and captions included. Minimum 2 months.' }

export const ADDONS = [
  ['Extra reel', '+$45'],
  ['Arabic text version', '+$20'],
  ['48-hour delivery', '+$25'],
  ['Extra revision', '+$10'],
  ['1:1 + 16:9 versions', '+$15'],
]

export const FAQ = [
  { q: 'Do you film at my restaurant?', a: 'No. The food shots are AI-generated to match photos of your real dishes, so there is no filming day. If you already have your own videos, I can edit those instead.' },
  { q: 'Will the reel look like my food?', a: 'I match your photos as closely as possible: plating, colours and portion style. That is why clear photos of each dish matter. Revisions are included if something looks off.' },
  { q: 'What do I need to send?', a: 'Your logo, the dishes you want to show with exact prices, any offer or deal, and clear photos of each dish.' },
  { q: 'Is the music copyright-free?', a: 'Yes. It is original and royalty-free, so you can post on Instagram, TikTok, Facebook and YouTube without copyright claims.' },
  { q: 'Do I need to label it as AI on Instagram?', a: 'Instagram asks for an AI label on AI-generated content. It is one toggle when you post, and I will show you where.' },
  { q: 'Are the reels on this page client work?', a: 'No. They are concept reels made for fictional brands, to show the style. Your reel is made for your place, with your dishes and prices.' },
  { q: 'Do you make ads for online or product brands?', a: 'Yes. I make short 9:16 AI UGC-style ads for online brands, built from your own product photos, with a voiceover and captions. The presenter is AI-generated, not a real customer. See the "Product ads" sample above: a concept ad for a fictional skincare brand.' },
  { q: 'Can you guarantee more orders?', a: 'Nobody can honestly guarantee that. I guarantee a polished, on-brand reel delivered on time.' },
  { q: 'How do I pay?', a: 'Order through Fiverr or Upwork, or pay directly via Payoneer: 50% upfront, 50% on delivery.' },
]
