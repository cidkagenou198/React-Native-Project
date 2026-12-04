export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

// 10 campus products: 2 in each of categories 1–5 (category 6 "Coming Soon" stays empty).
export const products: Product[] = [
  {
    id: '1',
    categoryId: '1',
    name: 'Ruled Notebook A4',
    price: 60,
    quantity: '180 pages',
    image: 'https://picsum.photos/seed/notebook/300/300',
  },
  {
    id: '2',
    categoryId: '1',
    name: 'Gel Pens Pack',
    price: 90,
    quantity: 'Pack of 10',
    image: 'https://picsum.photos/seed/gelpens/300/300',
  },
  {
    id: '3',
    categoryId: '2',
    name: 'Roasted Peanut Chikki',
    price: 35,
    quantity: '100 g',
    image: 'https://picsum.photos/seed/chikki/300/300',
  },
  {
    id: '4',
    categoryId: '2',
    name: 'Oats & Honey Granola Bar',
    price: 120,
    quantity: 'Box of 6',
    image: 'https://picsum.photos/seed/granola/300/300',
  },
  {
    id: '5',
    categoryId: '3',
    name: 'Foldable Laptop Stand',
    price: 649,
    quantity: '1 piece',
    image: 'https://picsum.photos/seed/laptopstand/300/300',
  },
  {
    id: '6',
    categoryId: '3',
    name: 'Clip-on Study Lamp',
    price: 399,
    quantity: '1 piece',
    image: 'https://picsum.photos/seed/studylamp/300/300',
  },
  {
    id: '7',
    categoryId: '4',
    name: 'Steel Water Bottle',
    price: 299,
    quantity: '750 ml',
    image: 'https://picsum.photos/seed/steelbottle/300/300',
  },
  {
    id: '8',
    categoryId: '4',
    name: 'Insulated Flask',
    price: 549,
    quantity: '500 ml',
    image: 'https://picsum.photos/seed/flask/300/300',
  },
  {
    id: '9',
    categoryId: '5',
    name: 'Hostel Door Hooks',
    price: 149,
    quantity: 'Pack of 4',
    image: 'https://picsum.photos/seed/hooks/300/300',
  },
  {
    id: '10',
    categoryId: '5',
    name: 'Compact Extension Board',
    price: 449,
    quantity: '4 sockets',
    image: 'https://picsum.photos/seed/extension/300/300',
  },
];
