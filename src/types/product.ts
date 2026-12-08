// id and category_id are normalized to strings; price is normalized to a number.
export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string;
  quantity: string;
  price: number;
};
