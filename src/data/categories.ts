export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  { id: '1', name: 'Stationery', image: 'https://picsum.photos/seed/stationery/300/300' },
  { id: '2', name: 'Snacks', image: 'https://picsum.photos/seed/snacks/300/300' },
  { id: '3', name: 'Study Gear', image: 'https://picsum.photos/seed/studygear/300/300' },
  { id: '4', name: 'Bottles', image: 'https://picsum.photos/seed/bottles/300/300' },
  { id: '5', name: 'Room Essentials', image: 'https://picsum.photos/seed/roomessentials/300/300' },
  // Extra category intentionally has no products to exercise empty-category state.
  { id: '6', name: 'Coming Soon', image: 'https://picsum.photos/seed/comingsoon/300/300' },
];
