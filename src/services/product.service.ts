import { AppError } from '../utils/AppError';

export interface Product {
  id: number;
  categoryId: number;
  title: string;
  price: number;
}

export class ProductService {
  private products: Product[] = [
    { id: 1, categoryId: 1, title: 'Ноутбук Lenovo', price: 25000 },
    { id: 2, categoryId: 2, title: 'Смартфон Samsung', price: 15000 },
    { id: 3, categoryId: 1, title: 'Монітор LG', price: 9500 }
  ];

  getAll(): Product[] {
    return this.products;
  }

  getById(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new AppError('Товар не знайдено', 404);
    }
    return product;
  }

  create(data: { categoryId: number; title: string; price: number }): Product {
    const nextId =
      this.products.length > 0 ? Math.max(...this.products.map((p) => p.id)) + 1 : 1;
    const newProduct: Product = {
      id: nextId,
      categoryId: data.categoryId,
      title: data.title,
      price: data.price
    };
    this.products.push(newProduct);
    return newProduct;
  }
}
