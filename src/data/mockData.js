export const RESTAURANTS = [
  {
    id: 'franklin',
    name: "Franklin Barbecue",
    cuisine: 'BBQ',
    neighborhood: 'East Austin',
    address: '900 E 11th St, Austin, TX',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',
    menu: [
      { id: 'f1', name: 'Brisket (lb)', category: 'Mains' },
      { id: 'f2', name: 'Pulled Pork (lb)', category: 'Mains' },
      { id: 'f3', name: 'Spare Ribs (half rack)', category: 'Mains' },
      { id: 'f4', name: 'Jalapeño Cheddar Sausage', category: 'Mains' },
      { id: 'f5', name: 'Pinto Beans', category: 'Sides' },
      { id: 'f6', name: 'Coleslaw', category: 'Sides' },
      { id: 'f7', name: 'Banana Pudding', category: 'Desserts' },
    ],
  },
  {
    id: 'uchi',
    name: 'Uchi',
    cuisine: 'Japanese Fusion',
    neighborhood: 'South Lamar',
    address: '801 S Lamar Blvd, Austin, TX',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80',
    menu: [
      { id: 'u1', name: 'Machi Cure', category: 'Small Plates' },
      { id: 'u2', name: 'Shag Roll', category: 'Rolls' },
      { id: 'u3', name: 'Walu Walu', category: 'Small Plates' },
      { id: 'u4', name: 'Crispy Rice', category: 'Small Plates' },
      { id: 'u5', name: 'Hama Chili', category: 'Nigiri' },
      { id: 'u6', name: 'Miso Soup', category: 'Sides' },
      { id: 'u7', name: 'Yuzu Sorbet', category: 'Desserts' },
    ],
  },
  {
    id: 'launderette',
    name: 'Launderette',
    cuisine: 'New American',
    neighborhood: 'Holly',
    address: '2115 Holly St, Austin, TX',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    menu: [
      { id: 'l1', name: 'Burrata Toast', category: 'Starters' },
      { id: 'l2', name: 'Grilled Octopus', category: 'Starters' },
      { id: 'l3', name: 'Duck Confit', category: 'Mains' },
      { id: 'l4', name: 'Whole Roasted Chicken', category: 'Mains' },
      { id: 'l5', name: 'Charred Broccolini', category: 'Sides' },
      { id: 'l6', name: 'Brown Butter Tart', category: 'Desserts' },
    ],
  },
  {
    id: 'emmer',
    name: 'Emmer & Rye',
    cuisine: 'Farm-to-Table',
    neighborhood: 'Downtown',
    address: '51 Rainey St, Austin, TX',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    menu: [
      { id: 'e1', name: 'Grain Salad', category: 'Starters' },
      { id: 'e2', name: 'Wood-Fired Lamb Chop', category: 'Mains' },
      { id: 'e3', name: 'Heritage Pork Belly', category: 'Mains' },
      { id: 'e4', name: 'Smoked Carrots', category: 'Sides' },
      { id: 'e5', name: 'Sourdough & Cultured Butter', category: 'Starters' },
      { id: 'e6', name: 'Honey Cake', category: 'Desserts' },
    ],
  },
  {
    id: 'lenoir',
    name: 'Lenoir',
    cuisine: 'Southern Seasonal',
    neighborhood: 'South Congress',
    address: '1807 S 1st St, Austin, TX',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
    menu: [
      { id: 'ln1', name: 'Chilled Tomato Soup', category: 'Starters' },
      { id: 'ln2', name: 'Grilled Hill Country Quail', category: 'Mains' },
      { id: 'ln3', name: 'Cast Iron Cornbread', category: 'Sides' },
      { id: 'ln4', name: 'Peach Cobbler', category: 'Desserts' },
      { id: 'ln5', name: 'Smoked Beet Salad', category: 'Starters' },
    ],
  },
];

export const SEED_CREATORS = [
  {
    id: 'c1',
    name: 'Maya Chen',
    handle: '@mayaeats',
    followers: 42800,
    city: 'Austin',
    bio: 'Chasing the best bites across ATX. Farm-to-table obsessed.',
    avatar: 'MC',
  },
  {
    id: 'c2',
    name: 'Jordan Reyes',
    handle: '@jtastemaker',
    followers: 128000,
    city: 'Austin',
    bio: 'BBQ pilgrim & taco philosopher.',
    avatar: 'JR',
  },
  {
    id: 'c3',
    name: 'Priya Nair',
    handle: '@priyaplates',
    followers: 67500,
    city: 'Austin',
    bio: 'Plating is everything. Flavor first, aesthetics always.',
    avatar: 'PN',
  },
  {
    id: 'c4',
    name: 'Theo Williams',
    handle: '@theofork',
    followers: 19200,
    city: 'Austin',
    bio: 'Hidden gems, hole-in-the-walls, and everything in between.',
    avatar: 'TW',
  },
  {
    id: 'c5',
    name: 'Sofía Delgado',
    handle: '@sofias_spoon',
    followers: 88100,
    city: 'Austin',
    bio: 'Born in Mexico City, eating in Austin.',
    avatar: 'SD',
  },
];

export const SEED_REVIEWS = [
  { id: 'r1', creatorId: 'c1', restaurantId: 'uchi', dishId: 'u1', dishName: 'Machi Cure', vibe: 5, taste: 5, plating: 5, date: '2026-04-10' },
  { id: 'r2', creatorId: 'c1', restaurantId: 'uchi', dishId: 'u3', dishName: 'Walu Walu', vibe: 4, taste: 5, plating: 4, date: '2026-04-10' },
  { id: 'r3', creatorId: 'c1', restaurantId: 'franklin', dishId: 'f1', dishName: 'Brisket (lb)', vibe: 5, taste: 5, plating: 3, date: '2026-04-02' },
  { id: 'r4', creatorId: 'c2', restaurantId: 'franklin', dishId: 'f1', dishName: 'Brisket (lb)', vibe: 5, taste: 5, plating: 3, date: '2026-04-08' },
  { id: 'r5', creatorId: 'c2', restaurantId: 'franklin', dishId: 'f3', dishName: 'Spare Ribs (half rack)', vibe: 5, taste: 5, plating: 4, date: '2026-04-08' },
  { id: 'r6', creatorId: 'c2', restaurantId: 'launderette', dishId: 'l2', dishName: 'Grilled Octopus', vibe: 5, taste: 4, plating: 5, date: '2026-03-28' },
  { id: 'r7', creatorId: 'c3', restaurantId: 'launderette', dishId: 'l1', dishName: 'Burrata Toast', vibe: 5, taste: 4, plating: 5, date: '2026-04-15' },
  { id: 'r8', creatorId: 'c3', restaurantId: 'emmer', dishId: 'e2', dishName: 'Wood-Fired Lamb Chop', vibe: 4, taste: 5, plating: 5, date: '2026-04-18' },
  { id: 'r9', creatorId: 'c4', restaurantId: 'lenoir', dishId: 'ln2', dishName: 'Grilled Hill Country Quail', vibe: 4, taste: 4, plating: 4, date: '2026-04-20' },
  { id: 'r10', creatorId: 'c5', restaurantId: 'uchi', dishId: 'u4', dishName: 'Crispy Rice', vibe: 5, taste: 5, plating: 5, date: '2026-04-22' },
  { id: 'r11', creatorId: 'c5', restaurantId: 'emmer', dishId: 'e1', dishName: 'Grain Salad', vibe: 3, taste: 3, plating: 4, date: '2026-04-05' },
  { id: 'r12', creatorId: 'c5', restaurantId: 'franklin', dishId: 'f4', dishName: 'Jalapeño Cheddar Sausage', vibe: 4, taste: 5, plating: 3, date: '2026-03-30' },
];

export function getReviews() {
  const stored = localStorage.getItem('mm_reviews');
  const seed = SEED_REVIEWS;
  if (!stored) return seed;
  return [...seed, ...JSON.parse(stored)];
}

export function saveReview(review) {
  const stored = localStorage.getItem('mm_reviews');
  const existing = stored ? JSON.parse(stored) : [];
  existing.push(review);
  localStorage.setItem('mm_reviews', JSON.stringify(existing));
}

export function getCreator() {
  const stored = localStorage.getItem('mm_creator');
  return stored ? JSON.parse(stored) : null;
}

export function saveCreator(creator) {
  localStorage.setItem('mm_creator', JSON.stringify(creator));
}

export function calcCombined(vibe, taste, plating) {
  return ((vibe + taste + plating) / 15 * 100).toFixed(0);
}

export function calcPalateScore(reviews) {
  if (!reviews.length) return 0;
  const avg = reviews.reduce((acc, r) => acc + (r.vibe + r.taste + r.plating) / 3, 0) / reviews.length;
  return avg.toFixed(1);
}
