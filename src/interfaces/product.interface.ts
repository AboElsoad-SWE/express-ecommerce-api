export interface IProduct {
  title: string;
  price: number;
  description: string;
}

export interface IProductDocument extends IProduct {
  _id: string;
}
