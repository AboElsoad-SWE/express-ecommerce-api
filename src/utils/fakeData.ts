import { faker } from "@faker-js/faker";
import type { IProduct } from "../interfaces/product.interface.js";

export const generateFakeProducts = (count: number = 10): IProduct[] => {
  return Array.from({ length: count }, () => {
    return {
      title: faker.commerce.productName(),
      price: +faker.commerce.price({ min: 100, max: 200 }),
      description: faker.commerce.productDescription(),
    };
  });
};
